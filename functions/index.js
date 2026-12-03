const {onRequest}=require('firebase-functions/v2/https');
const logger=require('firebase-functions/logger');
const admin=require('firebase-admin');
const twilio=require('twilio');
admin.initializeApp();
// Configure TWILIO_AUTH_TOKEN as a server-side secret before deploying.
exports.incomingSms=onRequest({secrets:['TWILIO_AUTH_TOKEN']},async(req,res)=>{
  if(req.method!=='POST') return res.status(405).send('Method not allowed');
  const signature=req.get('X-Twilio-Signature');
  const url=`https://${req.get('host')}${req.originalUrl}`;
  const valid=twilio.validateRequest(process.env.TWILIO_AUTH_TOKEN,signature,url,req.body||{});
  if(!valid) return res.status(403).send('Invalid Twilio signature');
  try {
    const {From,To,Body,MessageSid}=req.body;
    await admin.firestore().collection('messages').add({from:From||'',to:To||'',body:Body||'',messageSid:MessageSid||'',receivedAt:admin.firestore.FieldValue.serverTimestamp()});
    res.type('text/xml').send('<Response></Response>');
  } catch(e) { logger.error(e); res.status(500).send('Server error'); }
});
