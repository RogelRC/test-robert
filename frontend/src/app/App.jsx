import { useState } from 'react'
import '../App.css'
import Dashboard from '../features/dashboard/Dashboard'
import PropertyPage from '../features/property/PropertyPage'

function App() {
  const [view, setView] = useState('dashboard') // 'dashboard' or 'property'
  const [selectedProperty, setSelectedProperty] = useState(null)

  const handleSelectProperty = (propertyName) => {
    setSelectedProperty(propertyName)
    setView('property')
  }

  const handleBackToDashboard = () => {
    setView('dashboard')
    setSelectedProperty(null)
  }

  return (
    <div className="App">
      {view === 'dashboard' ? (
        <Dashboard onSelectProperty={handleSelectProperty} />
      ) : (
        <PropertyPage
          propertyName={selectedProperty}
          onBack={handleBackToDashboard}
        />
      )}
    </div>
  )
}

export default App

