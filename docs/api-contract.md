# API Contract

This document tracks backend and frontend API agreement for Booking Ruangan UNSIL.

## Response Format

Success:

```json
{
  "success": true,
  "message": "Message",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Message",
  "errors": null
}
```

## Health

`GET /api/health`

Response:

```json
{
  "success": true,
  "message": "UNSIL Room Booking API is running",
  "data": {
    "app": "Aplikasi Booking Ruangan Universitas Siliwangi API",
    "status": "running",
    "timestamp": "2026-05-07T00:00:00.000Z"
  }
}
```

No business endpoint is defined during initial setup.
