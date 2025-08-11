import './App.css'
import Header from './components/Header'
import { Outlet } from 'react-router'
import { Provider } from 'react-redux'
import store from './app/store'

function App() {
  return (
    <> 
      <Header/>
    <Provider store={store}>
      <br /><br />
      <Outlet/>
      </Provider>
    </>
  )
}

export default App
