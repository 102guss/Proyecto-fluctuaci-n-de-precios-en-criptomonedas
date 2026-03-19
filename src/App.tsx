
import CoinsContainer from './components/CoinsContainer'
import Header from './components/Header'


function App() {


  return (
    <>
      <Header />
      <main className="container mx-auto py-8">
        <div className="coin-list">
          <CoinsContainer />
        </div>
      </main>
    </>

  )
}

export default App
