import React from 'react'

function Location() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <iframe
        title="location-map"
        src="https://www.google.com/maps?q=24.8607,67.0011&z=6&output=embed"
        style={{ width: "80%", height: "400px", border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}

export default Location
