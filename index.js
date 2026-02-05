import express from 'express'
import userRoutes from './route/user.route.js'
import eventRoutes from './route/event.route.js'
import seatsRoutes from './route/seats.route.js'
import ticketRoutes from './route/ticket.route.js'

const app = express();
const port = 2008;

app.use(express.json());

app.use('/api/event', eventRoutes);
app.use('/api/seats', seatsRoutes);
app.use('/api/users', userRoutes);
app.use('/api/ticket', ticketRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

