import { useState } from 'react'
import Home from './pages/Home'
import BookingModal from './components/BookingModal'

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [preselectedService, setPreselectedService] = useState("")

  const openBooking = (serviceName = "") => {
    setPreselectedService(serviceName)
    setBookingOpen(true)
  }

  return (
    <>
      <Home openBooking={openBooking} />
      {bookingOpen && (
        <BookingModal
          onClose={() => setBookingOpen(false)}
          preselectedService={preselectedService}
        />
      )}
    </>
  )
}

export default App