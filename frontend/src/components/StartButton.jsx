import "./button.css";
import Button from "@mui/material/Button"

function StartButton({ onClick, disabled }) {
  return (
    <Button sx={{backgroundColor:"#22C55E"}} variant="contained" onClick={onClick} disabled={disabled}>
      İşe Başla
    </Button>
  )
}

export default StartButton