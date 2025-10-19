import { createTheme, responsiveFontSizes } from '@mui/material/styles'

let theme = createTheme({
  palette: {
    primary: { main: '#b91c1c' },
    secondary: { main: '#2563eb' },
    background: { default: '#fafafa' },
    text: { primary: '#111827', secondary: '#4b5563' }
  },
  typography: {
    fontFamily: ['Poppins', 'Helvetica', 'Arial', 'sans-serif'].join(','),
    h1: { fontSize: '2.5rem', fontWeight: 700 },
    h2: { fontSize: '2rem', fontWeight: 600 },
    h3: { fontSize: '1.5rem', fontWeight: 600 },
    body1: { fontSize: '1rem' }
  }
})

theme = responsiveFontSizes(theme)
export default theme