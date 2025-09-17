import MeetupDetail from "../../components/meetups/MeetupDetail";

export default function MeetupDetailPage(props){
  return <MeetupDetail
    image = {props.meetup.image}
    title = {props.meetup.title}
    address = {props.meetup.address}
    description = {props.meetup.description}
  />
}

export function getStaticPaths(){
  return{
    fallback: true,
    paths: [
      {
        params:{
          meetupId: 'm1',
        },
      },
      {
        params:{
          meetupId: '52',
        },
      }
    ]
  }
}

export function getStaticProps(){

  return {
    props: {
      meetup: {
        image: 'https://images.pexels.com/photos/33434135/pexels-photo-33434135.jpeg?_gl=1*1gsm7b6*_ga*Mzg3ODkxMzg0LjE3NTc5MTEyNDE.*_ga_8JE65Q40S6*czE3NTc5MTEyNDAkbzEkZzEkdDE3NTc5MTEzMDUkajU5JGwwJGgw',
        title: 'First Meetup',
        address:  'address',
        description: 'First  Meetup DEscription'
      }
    }
  }
}
