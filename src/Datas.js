let xAxisData = [
    {
        "id": 1,
        "name": "Jan",
        "sale": 100
    },
    {
        "id": 2,
        "name": "Feb",
        "sale": 200
    },
    {
        "id": 3,
        "name": "Mar",
        "sale": 1100
    },
    {
        "id": 4,
        "name": "Apr",
        "sale": 400
    },
    {
        "id": 5,
        "name": "May",
        "sale": 500
    },
    {
        "id": 6,
        "name": "Jun",
        "sale": 250
    },
    {
        "id": 7,
        "name": "Jul",
        "sale": 700
    },
    {
        "id": 8,
        "name": "Aug",
        "sale": 450
    },
    {
        "id": 9,
        "name": "Sep",
        "sale": 900
    },
    {
        "id": 10,
        "name": "Oct",
        "sale": 1000
    },
    {
        "id": 11,
        "name": "Nov",
        "sale": 180
    },
    {
        "id": 12,
        "name": "Dec",
        "sale": 1200
    }
]


let newMembers = [
  {
        id: 1,
        username: 'Hamid Javadi',
        title: 'Web Developer',
        img:'Images/profile.jpg'
    },
    {
        id: 2,
        username: 'Sasas Moq',
        title: 'Seo Eng',
        img:'Images/profile-2.jpeg'
    },
    {
        id: 3,
        username: 'Zahra Agayi',
        title: 'Weblog',
        img:'Images/profile-3.jpeg'
    },
    {
        id: 4,
        username: 'Qadir Yolme',
        title: 'Hacker',
        img:'Images/profile-4.jpeg'
    },
]
const transactions = [
        {
        id: 1,
        customer: 'hamid javadi',
        date: '12 Jun 2022',
        amount: 123,
        status: 'Approved',
        img: 'Images/profile.jpg'
    },
    {
        id: 2,
        customer: 'Amin keramati',
        date: '23 Jul 2022',
        amount: 123,
        status: 'Declined',
        img: 'Images/profile-2.jpeg'
    },
    {
        id: 3,
        customer: 'Mohammad Qoool',
        date: '28 May 2022',
        amount: 123,
        status: 'Pending',
        img: 'Images/profile-3.jpeg'
    },
    {
        id: 4,
        customer: 'Sasan Moooq',
        date: '1 Feb 2022',
        amount: 123,
        status: 'Approved',
        img: 'Images/profile-4.jpeg'
    },
]
const userRows = [
      {
        id: 1,
        username: 'hamid javadi',
        avatar: 'Images/profile.jpg',
        status: 'active',
        transaction: '$129.52',
        email: 'hamid@gmail.com'
    },
    {
        id: 2,
        username: 'Amin rad',
        avatar: 'Images/profile-2.jpeg',
        status: 'non-active',
        transaction: '$110',
        email: 'amin@gmail.com'
    },
    {
        id: 3,
        username: 'Sasan Moooq',
        avatar: 'Images/profile-3.jpeg',
        status: 'active',
        transaction: '$98',
        email: 'saeed@gmail.com'
    },
    {
        id: 4,
        username: 'hoseein Agayi',
        avatar: 'Images/profile-4.jpeg',
        status: 'active',
        transaction: '$0',
        email: 'hossein@gmail.com'
    },
]

const products = [
   {
        id: 1,
        title: 'Asus',
        avatar: 'Images/asus.jpg',
        price: 1450
    },
    {
        id: 2,
        title: 'Acer',
        avatar: 'Images/acer.jpeg',
        price: 999
    },
    {
        id: 3,
        title: 'HP',
        avatar: 'Images/hp.jpeg',
        price: 890
    },
    {
        id: 4,
        title: 'Dell',
        avatar: 'Images/dell.jpeg',
        price: 1200
    },
]
const productsData = [
      {
        name: 'Jan',
        sales: 4000,
    },
    {
        name: 'Feb',
        sales: 3000,
    },
    {
        name: 'Mar',
        sales: 5000,
    },
]

export {xAxisData,newMembers,transactions,userRows,products,productsData};