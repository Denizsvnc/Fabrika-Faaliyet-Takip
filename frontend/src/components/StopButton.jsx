import "./button.css";
import Button from "@mui/material/Button"

function StopButton({ onClick, disabled }) {
  return (
    <Button sx={{backgroundColor:"#EF4444"}} variant="contained" onClick={onClick} disabled={disabled}>
      Dur
    </Button>
  )
}

export default StopButton