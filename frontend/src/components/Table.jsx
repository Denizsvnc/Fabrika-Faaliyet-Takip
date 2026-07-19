import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
function DataTable({ rows = [] }) {
  const normalizedRows = rows.map((row) => ({
    ...row,
    neden: row.neden ?? row.durusNedeni ?? '-',
    toplam_sure: row.toplam_sure ?? row.toplamSure ?? '-',
  }))

  return (
    <>
        <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Kayıt No</TableCell>
            <TableCell align="right">Başlangıç</TableCell>
            <TableCell align="right">Bitiş</TableCell>
            <TableCell align="right">Toplam Süre</TableCell>
            <TableCell align="right">Statü</TableCell>
            <TableCell align="right">Duruş Nedeni</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {normalizedRows.map((row, index) => (
            <TableRow
              key={`${row.kayitNo}-${index}`}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.kayitNo}
              </TableCell>
              <TableCell align="right">{row.baslangic ? new Date(row.baslangic).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }) : '-'}</TableCell>
              <TableCell align="right">{row.bitis ? new Date(row.bitis).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }) : '-'}</TableCell>
              <TableCell align="right">{row.toplam_sure}</TableCell>
              <TableCell align="right">{row.statu}</TableCell>
              <TableCell align="right">{row.neden}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </>
  )
}

export default DataTable