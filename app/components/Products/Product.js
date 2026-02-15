import Jeans from "../../../public/jeans.png"
import Hoodie from "../../../public/hoodie.png"
import LeatherJacket from "../../../public/leather-jacket.png"
import Skirt from "../../../public/skirt.png"
import Tshirt from "../../../public/tshirt.png"
import Sleepsuit from "../../../public/sleepsuit.png"
import Shirt from "../../../public/shirt.png"
import Dress from "../../../public/dress.png"
import Skater from "../../../public/skater.png"
import Sweater from "../../../public/sweater.png"
import babyshirt from "../../../public/baby-shirt.png"
import ShirtDress from "../../../public/shirt-dress.png"

const products=[
    {
        id:1,
        name:"Sports TShirt",
        image:Tshirt,
        price:25.99,
        oldprice:35.99,
        onsale : true,
        newArrival: false,
        category : "Mens"

    },
    {
        id:2,
        name:"Slim Fit Jeans",
        image:Jeans,
        price:45.00,
        oldprice:null,
        onsale : false,
        newArrival: true,
        category : "Mens"

    },
    {
        id:3,
        name:"Leather Jacket",
        image:LeatherJacket,
        price:89.99,
        oldprice:129.99,
        onsale : true,
        newArrival: false,
        category : "Mens"

    },
    {
        id:4,
        name:"Skater Dress",
        image:Skater,
        price:39.99,
        oldprice:59.99,
        onsale : true,
        newArrival: false,
        category : "Womens"

    },
    {
        id:5,
        name:"Baby Sleeepsuit",
        image:Sleepsuit,
        price:29.99,
        oldprice:null,
        onsale : false,
        newArrival: false,
        category : "Kids"

    },
    {
        id:6,
        name:"Long Sleeve Shirt",
        image:Shirt,
        price:49.99,
        oldprice:null,
        onsale : false,
        newArrival: false,
        category : "Mens"

    },
     {
        id:7,
        name:"Floral Dress",
        image:Dress,
        price:120.00,
        oldprice:null,
        onsale : false,
        newArrival: true,
        category : "Kids"

    },
       {
        id:8,
        name:"Sweater Stripes",
        image:Sweater,
        price:65.00,
        oldprice:85.00,
        onsale : true,
        newArrival: false,
        category : "Kids"

    },
     {
        id:9,
        name:"Pink Skirt",
        image:Skirt,
        price:15.99,
        oldprice:20.99,
        onsale : false,
        newArrival: true,
        category : "Women"

    },
     {
        id:10,
        name:"Baby Shirt",
        image:babyshirt,
        price:22.00,
        oldprice:null,
        onsale : false,
        newArrival: true,
        category : "Kids"

    },
     {
        id:11,
        name:"Hoodie",
        image:Hoodie,
        price:35.00,
        oldprice:45.00,
        onsale : true,
        newArrival: false,
        category : "Mens"

    },
     {
        id:12,
        name:"Full Sleeve Shirt",
        image:ShirtDress,
        price:10.00,
        oldprice:18.00,
        onsale : true,
        newArrival: false,
        category : "Womens"

    },
]
export default products