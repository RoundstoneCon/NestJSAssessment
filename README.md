# Internal Task Service — Technical Review Exercise

## What this service does

This is a small internal REST API used by an operations team to manage work tasks.

A task has:
- `id`
- `title`
- `description`
- `status` (`open`, `in_progress`, `done`)
- `priority` (`low`, `medium`, `high`)
- `assigneeId`
- timestamps

The API supports:
- listing tasks
- viewing one task
- creating a task
- updating a task



## Running locally

Requirements:
- Node.js 20+
- npm

Install and run:

```bash
npm install
npm run start:dev
```

The API listens on:

`http://localhost:3000`

SQLite data is created automatically in `data/tasks.sqlite`.

## Authentication for local testing

For this exercise, authentication is intentionally simple.

Send:
- `x-user-id`: numeric user id
- `x-role`: `admin` or `manager`

Examples:

```bash
curl -H "x-user-id: 1" -H "x-role: manager" http://localhost:3000/tasks
```

Mutating endpoints require an appropriate role.

## Useful endpoints

```text
GET    /tasks
GET    /tasks/:id
POST   /tasks
PATCH  /tasks/:id
```

### List

```text
GET /tasks?status=open&limit=20
```

### Create

```json
{
  "title": "Prepare monthly report",
  "description": "Prepare and send the report",
  "priority": "high",
  "assigneeId": 2
}
```

### Update

```json
{
  "status": "done",
  "title": "Prepare final monthly report"
}
```


