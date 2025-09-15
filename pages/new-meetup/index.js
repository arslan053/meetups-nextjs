import NewMeetupForm from "../../components/meetups/NewMeetupForm";

function handleAddMeetup(meetup){
  console.log(meetup)
}

export default function NewMeetup(){
  return <NewMeetupForm onAddMeetup = {handleAddMeetup}/>
}