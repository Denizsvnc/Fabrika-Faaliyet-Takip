import { useEffect, useState } from 'react'
import StartButton from './StartButton'
import StopButton from './StopButton'
import Box from "@mui/material/Box"
import Table from "./Table"
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import { useTracker } from '../hooks/useTracker'
import { exportToExcel } from '../services/excelService'

function formatToLocalISO(date) {
  const pad = (num) => num.toString().padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

function checkIsBreak(stopDate, breaks) {
  if (!breaks || breaks.length === 0) return false
  const currentTime = `${stopDate.getHours().toString().padStart(2, '0')}:${stopDate.getMinutes().toString().padStart(2, '0')}:${stopDate.getSeconds().toString().padStart(2, '0')}`
  
  for (let b of breaks) {
    if (currentTime >= b.baslangic && currentTime <= b.bitis) {
      return b.durusNedeni || 'Mola'
    }
  }
  return false
}

function Content() {
  const [rows, setRows] = useState([])
  const [breaks, setBreaks] = useState([])
  const { fetchData, saveUretim, loading } = useTracker()
  
  const [currentMode, setCurrentMode] = useState('IDLE') // 'IDLE', 'URETIM', 'DURUS'
  const [blockStartTime, setBlockStartTime] = useState(null)
  const [durusReason, setDurusReason] = useState('')
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [pendingStopTime, setPendingStopTime] = useState(null)
  
  const [currentTime, setCurrentTime] = useState(new Date())
  const [filterStart, setFilterStart] = useState('')
  const [filterEnd, setFilterEnd] = useState('')

  const loadData = async () => {
    const response = await fetchData()
    setRows(response?.tablo3Sonuclar ?? [])
    setBreaks(response?.tablo2Duruslar ?? [])
  }

  useEffect(() => {
    loadData()
  }, [fetchData])

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const submitRecord = async (start, stop, statu, durusNedeni) => {
    await saveUretim({
      baslangic: formatToLocalISO(start),
      bitis: formatToLocalISO(stop),
      statu: statu,
      durusNedeni: durusNedeni || null
    })
    loadData()
  }

  const handleStart = async () => {
    const now = new Date()
    if (currentMode === 'DURUS' && blockStartTime) {
      await submitRecord(blockStartTime, now, 'DURUS', durusReason)
    }
    
    setCurrentMode('URETIM')
    setBlockStartTime(now)
    setDurusReason('')
  }

  const handleStop = async () => {
    const now = new Date()
    const autoReason = checkIsBreak(now, breaks)
    
    if (autoReason) {
      if (currentMode === 'URETIM' && blockStartTime) {
        await submitRecord(blockStartTime, now, 'URETIM', null)
      }
      setCurrentMode('DURUS')
      setBlockStartTime(now)
      setDurusReason(autoReason)
    } else {
      setPendingStopTime(now)
      setReason('')
      setIsModalOpen(true)
    }
  }

  const handleModalSubmit = async () => {
    if (currentMode === 'URETIM' && blockStartTime) {
      await submitRecord(blockStartTime, pendingStopTime, 'URETIM', null)
    }
    
    setCurrentMode('DURUS')
    setBlockStartTime(pendingStopTime)
    setDurusReason(reason)
    setIsModalOpen(false)
  }

  let currentStatusText = 'BEKLEMEDE'
  let currentStatusColor = 'default'
  if (currentMode === 'URETIM') {
    if (checkIsBreak(currentTime, breaks)) {
      currentStatusText = 'MOLA (Otomatik Kesinti)'
      currentStatusColor = 'warning'
    } else {
      currentStatusText = 'ÇALIŞIYOR'
      currentStatusColor = 'success'
    }
  } else if (currentMode === 'DURUS') {
    currentStatusText = `DURUŞTA (${durusReason})`
    currentStatusColor = 'error'
  }

  const filteredRows = rows.filter(row => {
    if (!row.baslangic) return true;
    const rowDate = new Date(row.baslangic).setHours(0,0,0,0);
    const sDate = filterStart ? new Date(filterStart).setHours(0,0,0,0) : null;
    const eDate = filterEnd ? new Date(filterEnd).setHours(0,0,0,0) : null;
    
    if (sDate && rowDate < sDate) return false;
    if (eDate && rowDate > eDate) return false;
    return true;
  });

  return (
    <>  
    <div style={{backgroundColor:"#E3DAC9", width:"100%", minHeight:"100vh", paddingBottom: "20px"}}>
        <Box sx={{display: "flex",justifyContent: "space-between",alignItems: "center",width: "100%", padding: "20px", boxSizing: "border-box"}}>
          <Box sx={{display: "flex", gap: "20px", alignItems: "center"}}>
            <Box sx={{display: "flex", gap: "10px"}}>
              <StartButton onClick={handleStart} disabled={currentMode === 'URETIM'} />
              <StopButton onClick={handleStop} disabled={currentMode !== 'URETIM'} />
            </Box>
            <Chip 
              label={`Durum: ${currentStatusText}`} 
              color={currentStatusColor} 
              sx={{ fontWeight: 'bold', fontSize: '1rem', padding: '20px 10px' }} 
            />
          </Box>
          <Button variant="contained" color="success" onClick={() => exportToExcel(filteredRows)} sx={{fontWeight: "bold"}}>
            Excel Çıktısı Al
          </Button>
        </Box>
        
        <Box sx={{ padding: "0 20px", marginBottom: "20px", display: "flex", gap: "20px", alignItems: "flex-end" }}>
          <Typography variant="h6" sx={{ marginBottom: "5px" }}>Tarih Aralığı Filtrele:</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <Typography variant="caption" sx={{ fontWeight: "bold" }}>Başlangıç</Typography>
            <TextField 
              type="date" 
              size="small"
              value={filterStart} 
              onChange={(e) => setFilterStart(e.target.value)} 
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <Typography variant="caption" sx={{ fontWeight: "bold" }}>Bitiş</Typography>
            <TextField 
              type="date" 
              size="small"
              value={filterEnd} 
              onChange={(e) => setFilterEnd(e.target.value)} 
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />
          </Box>
          <Button variant="outlined" color="primary" sx={{backgroundColor: "white", height: "40px"}} onClick={() => {setFilterStart(''); setFilterEnd('');}}>Temizle</Button>
        </Box>

        <Box sx={{ padding: "0 20px" }}>
          {loading ? <div>Yükleniyor...</div> : <Table rows={
            [...filteredRows,
              ...(currentMode !== 'IDLE' && blockStartTime ? [{
                kayitNo: 'Devam Ediyor...',
                baslangic: formatToLocalISO(blockStartTime),
                bitis: null,
                statu: currentMode,
                neden: currentMode === 'DURUS' ? durusReason : '-'
              }] : [])
            ]
          } />}
        </Box>
    </div>

    <Dialog open={isModalOpen} onClose={() => {setIsModalOpen(false); setPendingStopTime(null);}}>
      <DialogTitle>Kayıt Nedeni</DialogTitle>
      <DialogContent>
        <p>Bu kaydı ne olarak işlemek istersiniz? Lütfen duruş nedenini giriniz.</p>
        <TextField
          autoFocus
          margin="dense"
          label="Duruş/Arıza Nedeni (örn: Arıza, Malzeme Bekleme)"
          fullWidth
          variant="outlined"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => {setIsModalOpen(false); setPendingStopTime(null);}}>İptal</Button>
        <Button onClick={handleModalSubmit} variant="contained" color="primary" disabled={!reason.trim()}>Kaydet</Button>
      </DialogActions>
    </Dialog>
    </>
  )
}

export default Content