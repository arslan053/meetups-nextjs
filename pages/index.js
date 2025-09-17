import MeetupList from "../components/meetups/MeetupList"

const DUMMY_MEETUPS = [
  {
    id: 'm1',
    title: 'A First meetup',
    image: 'https://images.pexels.com/photos/33434135/pexels-photo-33434135.jpeg?_gl=1*1gsm7b6*_ga*Mzg3ODkxMzg0LjE3NTc5MTEyNDE.*_ga_8JE65Q40S6*czE3NTc5MTEyNDAkbzEkZzEkdDE3NTc5MTEzMDUkajU5JGwwJGgw',
    addreess: 'some address',
    descriotion: 'This is first meetup'
  },
  {
    id: 'm2',
    title: 'A 2nd meetup',
    addreess: 'some address',
    descriotion: 'This is 2nd meetup'
  },
  {
    id: 'm3',
    title: 'A 3rd meetup',
    addreess: 'some address',
    image: 'https://en.wikipedia.org/wiki/Image#/media/File:Image_created_with_a_mobile_phone.png',
    descriotion: 'This is 3rd meetup'
  },

]

export default function HomePage(props){
  return <MeetupList meetups={props.meetups} />
}

export function getServerSideProps(context){
  const req = context.req;
  const res = context.res;

  return {
    props: {
      meetups: DUMMY_MEETUPS
    }
  }
}

// export function getStaticProps(){
//   // fetch data ifany
//     console.log('tan tna tna tan tan tan tna tan')

//   return {
//     props: {
//       meetups: DUMMY_MEETUPS
//     }
//   }
// }
