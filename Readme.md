# Aragon Kanban Assignment

A full-stack Kanban board application built with **React + Tailwind** on the frontend, **Node.js + Express + Prisma + PostgreSQL** on the backend.  

Users can create boards, add tasks, update statuses, delete boards/tasks, and drag & drop tasks between columns.

---

## Tech Stack

- **Frontend:** React, Tailwind CSS, React Hooks, React Router  
- **Backend:** Node.js, Express, Prisma ORM  
- **Database:** PostgreSQL  
- **Other Tools:** Docker, dotenv, morgan, cors  

---

## Features Covered

### Frontend
- Create, read, update, and delete boards and tasks  
- Drag & drop tasks to change status  
- Modal forms with validation for adding tasks and boards  
- Hover states and responsive layout for all screen sizes  
- Sidebar for boards, Navbar for tasks  
- Visuals built entirely with React + Tailwind (no external component libraries)  

### Backend
- RESTful API endpoints for boards and tasks (CRUD)  
- PostgreSQL database using Prisma ORM  
- Error handling and validation on all endpoints  
- Logging of requests using Morgan  
- Safe deletion of boards with foreign key constraints  

---

## Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/Shanugoyanka/aragon-kanban-assignment.git
cd aragon-kanban-assignment
```

### 2. Start PostgreSQL using Docker

```bash
docker-compose up -d
```

**docker-compose.yml** should define PostgreSQL service on port 5432.

### 3. Setup Backend

```bash
cd server
npm install
```

- Copy `.env.example` to `.env` and update database URL:

```
DATABASE_URL="postgresql://postgres:pass@localhost:5432/monitor"
PORT=4000
```

- Run Prisma migrations:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

- Start the backend server:

```bash
npm run dev
# or
npx nodemon src/index.js
```

### 4. Setup Frontend

```bash
cd client
npm install
npm start
```

- Open [http://localhost:3000](http://localhost:3000) in your browser

### 5. Docker Compose for Full Stack (Optional)

You can also run **both backend and DB** together with a single `docker-compose up` command. Example structure:

```yaml
version: '3.9'
services:
  db:
    image: postgres:16
    container_name: spotlight_pg
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: monitor
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  server:
    build: ./server
    container_name: kanban_backend
    restart: unless-stopped
    environment:
      DATABASE_URL: "postgresql://postgres:pass@db:5432/monitor"
    ports:
      - "4000:4000"
    depends_on:
      - db

volumes:
  pgdata:
```

- Make sure to adjust `server/Dockerfile` if using Docker for backend.

---

## Future Enhancements

- User authentication and multi-user support  
- Adding dynamic status columns  
- Reordering tasks within a column  
- Drag & drop support across multiple boards  

---

## Notes

- Ensure **PostgreSQL** is running on port 5432 or update the `.env` accordingly.  
- Backend runs on port 4000 and frontend on 3000.  
- CORS is enabled for local development.  
- Drag & drop updates the task status in backend immediately.  
- Deleting boards/tasks refreshes frontend state automatically.  
- New boards are initialized with an empty tasks array to avoid frontend errors.