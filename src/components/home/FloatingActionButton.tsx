'use client'

import {
  Phone as PhoneIcon,
  WhatsApp as WhatsAppIcon,
} from '@mui/icons-material'
import { Box, Fab, useScrollTrigger, Zoom } from '@mui/material'
import { contactInfo } from '../../data/constants'

export function FloatingActionButton() {
  const whatsappNumber = contactInfo.phone.replace(/\D/g, '')
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  })

  return (
    <Zoom in={trigger}>
      <Box
        role="presentation"
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        <Fab
          aria-label="WhatsApp’tan yaz"
          href={`https://wa.me/${whatsappNumber}`}
          size="large"
          sx={{
            bgcolor: '#147850',
            color: '#fff',
            '&:hover': { bgcolor: '#0d6240' },
          }}
        >
          <WhatsAppIcon />
        </Fab>
        <Fab
          color="primary"
          aria-label="call"
          href={`tel:${contactInfo.phone}`}
          data-umami-event="call_click"
          data-umami-event-location="floating_button"
          size="large"
        >
          <PhoneIcon />
        </Fab>
      </Box>
    </Zoom>
  )
}
