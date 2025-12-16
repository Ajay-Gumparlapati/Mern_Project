
import express from 'express';
import Event from '../models/Event.js';
import RSVP from '../models/RSVP.js';
import auth from '../middleware/auth.js';
const router = express.Router();

router.post('/', auth, async (req,res)=>{
 const event = await Event.create({...req.body, createdBy:req.userId});
 res.json(event);
});

router.get('/', async (req,res)=>{
 res.json(await Event.find());
});

router.post('/:id/rsvp', auth, async (req,res)=>{
 const exists = await RSVP.findOne({user:req.userId,event:req.params.id});
 if(exists) return res.status(400).json({msg:'Already RSVP'});

 const event = await Event.findOneAndUpdate(
  {_id:req.params.id, attendeesCount:{$lt:'$capacity'}},
  {$inc:{attendeesCount:1}},
  {new:true}
 );
 if(!event) return res.status(400).json({msg:'Full'});
 await RSVP.create({user:req.userId,event:req.params.id});
 res.json({msg:'RSVP success'});
});

export default router;
