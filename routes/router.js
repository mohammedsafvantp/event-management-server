const  express = require("express");
const eventController=require('../controller/eventController')
const adminController=require('../controller/adminController');
const multerMiddleWare = require('../middilewares/multerMiddileware');
const jwtMiddileware = require('../middilewares/jwtMiddileware');
const bookingController=require('../controller/bookingController')
const ticketController=require('../controller/ticketController')

const router=express.Router()

router.post('/register',adminController.registerController)

router.post('/login',adminController.loginController)

router.post('/add-event',jwtMiddileware,multerMiddleWare.single("eventImg"),eventController.addEventController)

router.get('/get-event',eventController.getEventController)

router.delete('/delete-event/:pid',eventController.deleteEventController)

router.put('/edit-event/:pid',jwtMiddileware,multerMiddleWare.single("eventImg"),eventController.updateEventController)

router.get('/get-homeevent',eventController.viewHomeEventController)

router.post('/add-booking',bookingController.addBookingController)

router.get('/get-register',adminController.getRegisterController)

router.get('/get-booking',bookingController.getBookingDetailController)

router.post('/add-ticket',jwtMiddileware,ticketController.addTicketController)


module.exports=router;