import './assets/App.css'
import 'primereact/resources/themes/lara-light-cyan/theme.css';

import Providers from './providers'
import { RootPage } from './pages'


function App() {
  return (
    <Providers>
      <RootPage />
    </Providers>
  )
}

export default App
