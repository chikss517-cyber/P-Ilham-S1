import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
import Upload from "../middleware/upload.js";


export const getALLEvent = async (req, res) => {
  try {
    const result = await prisma.event.findMany();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEventById = async (req, res) => {
  try {
    const result = await prisma.event.findUnique({
      where: {
        eventID: parseInt(req.params.id), 
      },
    });
    if (!result) return res.status(404).json({ message: "Event not found" });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addEvent = async (req, res) => {
  try {
    const { eventName, eventDate, venue, price } = req.body;
    console.log('eventDate:', eventDate);
    const dateObj = new Date(eventDate);
    if (isNaN(dateObj.getTime())) { // <-- perbaikan di sini
      return res.status(400).json({ message: "Invalid date format" });
    }

    const event = await prisma.event.create({
      data: {
        eventName,
        eventDate: dateObj,
        venue,
        price: parseFloat(price),
        image: req.file ? req.file.filename : null,
      },
    });

    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const editEvent = async (req, res) => {
  try {
    const { event_name, event_date, venue, price } = req.body;
    const parsedEventDate = new Date(event_date);
    if (isNaN(parsedEventDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    const updateData = {
      eventName: event_name,
      eventDate: parsedEventDate,
      venue: venue,
      price: parseFloat(price),
    };
    if (req.file) {
      updateData.image = req.file.filename;
    }

    const result = await prisma.event.update({
      where: {
        eventID: parseInt(req.params.id),
      },
      data: updateData,
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const result = await prisma.event.delete({
      where: {
        eventID: parseInt(req.params.id), 
      },
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
