import { useState } from "react";
import bgImage from "../assets/images/Home-Backgroundimage.jpg";
import iphone17Air from "../assets/images/apple-iphone17-air.jpg";
import iphone14 from "../assets/images/iphone 14.jpg";
import iphone15pro from "../assets/images/iphone 15 pro.jpg";
import iphone15 from "../assets/images/iphone 15.jpg";
import iphone15promax from "../assets/images/iphone-15-pro-max.jpg";
import iphone16promax from "../assets/images/iphone-16-pro-max.jpg";
import iphone16pro from "../assets/images/iphone-16-pro.jpg";
import iphone16 from "../assets/images/iphone-16.jpg";
import iphone17 from "../assets/images/iphone-17.jpg";
import iphone14pro from "../assets/images/iphone14 pro.jpg";



  const products = [
    // 📱 Mobiles
    
    { id: 3, name: "iPhone 17 Air", category: "Mobile", brand: "iPhone", price: 1199,image: iphone17Air ,description:"The iPhone 17 Air (or iPhone Air) is a redesigned, ultra-thin smartphone, positioned between the standard and Pro models with a 6.5-inch display. It features a Grade 5 titanium frame, the A19 Pro chip, and a 48MP main camera with a new 18MP front camera, balancing a lightweight, Air design with high-end performance.",    keyFeatures: [
      "6.5-inch Super Retina Display",
      "A19 Pro Chip",
      "48MP Rear Camera, 18MP Front Camera",
      "Titanium Frame",
      "Lightweight Air Design"
    ] },
    { id: 4, name: "iPhone 17", category: "Mobile", brand: "iPhone", price: 1199,image:iphone17},
    { id: 5, name: "iPhone 16e", category: "Mobile", brand: "iPhone", price: 899,image:"https://t-mobile.scene7.com/is/image/Tmusprod/Apple-iPhone-16e-Black-frontimage" },
    { id: 6, name: "iPhone 16 Pro Max", category: "Mobile", brand: "iPhone", price: 1099,image:iphone16promax },
    { id: 7, name: "iPhone 16 Pro", category: "Mobile", brand: "iPhone", price: 999,image:iphone16pro  },
    { id: 8, name: "iPhone 16 Plus", category: "Mobile", brand: "iPhone", price: 999,image:"https://ss7.vzw.com/is/image/VerizonWireless/apple-iphone-16-plus-teal" },
    { id: 9, name: "iPhone 16", category: "Mobile", brand: "iPhone", price: 899,image:iphone16 },
    { id: 10, name: "iPhone 15 Pro Max", category: "Mobile", brand: "iPhone", price: 899,image:iphone15promax },
    { id: 11, name: "iPhone 15 Pro", category: "Mobile", brand: "iPhone", price: 799,image:iphone15pro },
    { id: 12, name: "iPhone 15 Plus", category: "Mobile", brand: "iPhone", price: 699,image:"https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/refurb-iphone-15-plus-pink-202412?wid=4000&hei=4000&fmt=jpeg&qlt=90&.v=1731695201540" },
    { id: 13, name: "iPhone 15", category: "Mobile", brand: "iPhone", price: 699,image:iphone15 },
    { id: 14, name: "iPhone 14 Pro Max", category: "Mobile", brand: "iPhone", price: 699 },
    { id: 15, name: "iPhone 14 Pro", category: "Mobile", brand: "iPhone", price: 599,image:iphone14pro},
    { id: 16, name: "iPhone 14 Plus", category: "Mobile", brand: "iPhone", price: 599 },
    { id: 17, name: "iPhone 14", category: "Mobile", brand: "iPhone", price: 499,image:iphone14 },
    { id: 18, name: "iPhone SE (2022)", category: "Mobile", brand: "iPhone", price: 399 },
    { id: 19, name: "iPhone 13 Pro Max", category: "Mobile", brand: "iPhone", price: 499 },
    { id: 20, name: "iPhone 13 Pro", category: "Mobile", brand: "iPhone", price: 449 },
    { id: 21, name: "iPhone 13", category: "Mobile", brand: "iPhone", price: 399 },
    { id: 22, name: "iPhone 13 mini", category: "Mobile", brand: "iPhone", price: 349 },

  // 📱 iPads
    { id: 23, name: "iPad Pro 13 (2025)", category: "Tablet", brand: "iPad", price: 1299 },
    { id: 24, name: "iPad Pro 11 (2025)", category: "Tablet", brand: "iPad", price: 1199 },
    { id: 25, name: "iPad Air 13 (2025)", category: "Tablet", brand: "iPad", price: 1099 },
    { id: 26, name: "iPad Air 11 (2025)", category: "Tablet", brand: "iPad", price: 999 },
    { id: 27, name: "iPad (2025)", category: "Tablet", brand: "iPad", price: 899 },
    { id: 28, name: "iPad mini (2024)", category: "Tablet", brand: "iPad", price: 599 },
    { id: 29, name: "iPad Pro 13 (2024)", category: "Tablet", brand: "iPad", price: 1199 },
    { id: 30, name: "iPad Pro 11 (2024)", category: "Tablet", brand: "iPad", price: 1099 },
    { id: 31, name: "iPad Air 13 (2024)", category: "Tablet", brand: "iPad", price: 999 },
    { id: 32, name: "iPad Air 11 (2024)", category: "Tablet", brand: "iPad", price: 899 },
    { id: 33, name: "iPad (2022)", category: "Tablet", brand: "iPad", price: 699 },
    { id: 34, name: "iPad Air (2022)", category: "Tablet", brand: "iPad", price: 699 },
    { id: 35, name: "iPad Pro 12.9 (2022)", category: "Tablet", brand: "iPad", price: 1299 },
    { id: 36, name: "iPad Pro 11 (2022)", category: "Tablet", brand: "iPad", price: 1199 },
    { id: 37, name: "iPad mini (2021)", category: "Tablet", brand: "iPad", price: 499 },

  // ⌚ Apple Watches
    { id: 38, name: "Watch Ultra 3", category: "Watch", brand: "Apple Watch", price: 899 },
    { id: 39, name: "Watch Series 11", category: "Watch", brand: "Apple Watch", price: 799 },
    { id: 40, name: "Watch Series 11 Aluminum", category: "Watch", brand: "Apple Watch", price: 799 },
    { id: 41, name: "Watch SE 3", category: "Watch", brand: "Apple Watch", price: 699 },
    { id: 42, name: "Watch Series 10", category: "Watch", brand: "Apple Watch", price: 699 },
    { id: 43, name: "Watch Series 10 Aluminum", category: "Watch", brand: "Apple Watch", price: 699 },
    { id: 44, name: "Watch Ultra 2", category: "Watch", brand: "Apple Watch", price: 799 },
    { id: 45, name: "Watch Series 9", category: "Watch", brand: "Apple Watch", price: 699 },
    { id: 46, name: "Watch Series 9 Aluminum", category: "Watch", brand: "Apple Watch", price: 699 },
    { id: 47, name: "Watch Ultra", category: "Watch", brand: "Apple Watch", price: 699 },
    { id: 48, name: "Watch Series 8", category: "Watch", brand: "Apple Watch", price: 599 },
    { id: 49, name: "Watch Series 8 Aluminum", category: "Watch", brand: "Apple Watch", price: 599 },
    { id: 50, name: "Watch SE 2", category: "Watch", brand: "Apple Watch", price: 499 },

    // Samsung Mobiles
    { id: 51, name: "Galaxy M16", category: "Mobile", brand: "Samsung", price: 199 },
    { id: 52, name: "Galaxy M06", category: "Mobile", brand: "Samsung", price: 149 },
    { id: 53, name: "Galaxy A06 5G", category: "Mobile", brand: "Samsung", price: 199 },
    { id: 54, name: "Galaxy F06 5G", category: "Mobile", brand: "Samsung", price: 199 },
    { id: 55, name: "Galaxy S25 Ultra", category: "Mobile", brand: "Samsung", price: 1099 },
    { id: 56, name: "Galaxy S25+", category: "Mobile", brand: "Samsung", price: 999 },
    { id: 57, name: "Galaxy S25", category: "Mobile", brand: "Samsung", price: 899 },
    { id: 58, name: "Galaxy Z Fold Special", category: "Mobile", brand: "Samsung", price: 1299 },
    { id: 59, name: "Galaxy A16", category: "Mobile", brand: "Samsung", price: 179 },
    { id: 60, name: "Galaxy A16 5G", category: "Mobile", brand: "Samsung", price: 199 },
    { id: 61, name: "Galaxy S24 FE", category: "Mobile", brand: "Samsung", price: 799 },
    { id: 62, name: "Galaxy M55s", category: "Mobile", brand: "Samsung", price: 299 },
    { id: 63, name: "Galaxy F05", category: "Mobile", brand: "Samsung", price: 149 },
    { id: 64, name: "Galaxy M05", category: "Mobile", brand: "Samsung", price: 129 },
    { id: 65, name: "Galaxy A06", category: "Mobile", brand: "Samsung", price: 159 },

// Samsung Tablets
    { id: 66, name: "Galaxy Tab S10 Ultra", category: "Tablet", brand: "Samsung", price: 1199 },
    { id: 67, name: "Galaxy Tab S10+", category: "Tablet", brand: "Samsung", price: 999 },

    // 📱 Google Mobiles
    { id: 68, name: "Pixel 10 Pro Fold", category: "Mobile", brand: "Google", price: 1099 },
    { id: 69, name: "Pixel 10 Pro XL 5G", category: "Mobile", brand: "Google", price: 999 },
    { id: 70, name: "Pixel 10 Pro 5G", category: "Mobile", brand: "Google", price: 899 },
    { id: 71, name: "Pixel 10 5G", category: "Mobile", brand: "Google", price: 799 },
    { id: 72, name: "Pixel 9a", category: "Mobile", brand: "Google", price: 499 },
    { id: 73, name: "Pixel 9 Pro XL", category: "Mobile", brand: "Google", price: 899 },
    { id: 74, name: "Pixel 9 Pro", category: "Mobile", brand: "Google", price: 849 },
    { id: 75, name: "Pixel 9", category: "Mobile", brand: "Google", price: 749 },
    { id: 76, name: "Pixel 9 Pro Fold", category: "Mobile", brand: "Google", price: 1099 },
    { id: 77, name: "Pixel 8a", category: "Mobile", brand: "Google", price: 449 },
    { id: 78, name: "Pixel 8 Pro", category: "Mobile", brand: "Google", price: 899 },
    { id: 79, name: "Pixel 8", category: "Mobile", brand: "Google", price: 799 },
    { id: 80, name: "Pixel Fold", category: "Mobile", brand: "Google", price: 1099 },
    { id: 81, name: "Pixel 7a", category: "Mobile", brand: "Google", price: 499 },
    { id: 82, name: "Pixel 7 Pro", category: "Mobile", brand: "Google", price: 799 },
    { id: 83, name: "Pixel 7", category: "Mobile", brand: "Google", price: 699 },
    { id: 84, name: "Pixel 6a", category: "Mobile", brand: "Google", price: 499 },
    { id: 85, name: "Pixel 6 Pro", category: "Mobile", brand: "Google", price: 899 },
    { id: 86, name: "Pixel 6", category: "Mobile", brand: "Google", price: 699 },
    { id: 87, name: "Pixel 5a 5G", category: "Mobile", brand: "Google", price: 499 },
    { id: 88, name: "Pixel 5", category: "Mobile", brand: "Google", price: 599 },
    { id: 89, name: "Pixel 4a 5G", category: "Mobile", brand: "Google", price: 499 },
    { id: 90, name: "Pixel 4a", category: "Mobile", brand: "Google", price: 449 },
    { id: 91, name: "Pixel 4 XL", category: "Mobile", brand: "Google", price: 699 },
    { id: 92, name: "Pixel 4", category: "Mobile", brand: "Google", price: 599 },
    { id: 93, name: "Pixel 3a XL", category: "Mobile", brand: "Google", price: 449 },
    { id: 94, name: "Pixel 3a", category: "Mobile", brand: "Google", price: 399 },
    { id: 95, name: "Pixel 3 XL", category: "Mobile", brand: "Google", price: 599 },
    { id: 96, name: "Pixel 3", category: "Mobile", brand: "Google", price: 499 },
    { id: 97, name: "Pixel 2", category: "Mobile", brand: "Google", price: 399 },
    { id: 98, name: "Pixel 2 XL", category: "Mobile", brand: "Google", price: 449 },
    { id: 99, name: "Pixel XL", category: "Mobile", brand: "Google", price: 499 },
    { id: 100, name: "Pixel", category: "Mobile", brand: "Google", price: 399 },

    // 📱 Google Tablets
    { id: 101, name: "Pixel Tablet", category: "Tablet", brand: "Google", price: 699 },
    { id: 102, name: "Pixel Tab C", category: "Tablet", brand: "Google", price: 499 },

    // ⌚ Google Watches
    { id: 103, name: "Pixel Watch 4", category: "Watch", brand: "Google", price: 399 },
    { id: 104, name: "Pixel Watch 3", category: "Watch", brand: "Google", price: 349 },
    { id: 105, name: "Pixel Watch 2", category: "Watch", brand: "Google", price: 299 },
    { id: 106, name: "Pixel Watch", category: "Watch", brand: "Google", price: 249 },
    // 📱 Infinix Mobiles
    { id: 107, name: "Note Edge 5G", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 108, name: "Hot 60i 5G", category: "Mobile", brand: "Infinix", price: 349 },
    { id: 109, name: "GT 30 5G", category: "Mobile", brand: "Infinix", price: 449 },
    { id: 110, name: "Hot 60", category: "Mobile", brand: "Infinix", price: 399 },
    { id: 111, name: "Hot 60 Pro+", category: "Mobile", brand: "Infinix", price: 449 },
    { id: 112, name: "Hot 60 Pro", category: "Mobile", brand: "Infinix", price: 429 },
    { id: 113, name: "Hot 60i 4G", category: "Mobile", brand: "Infinix", price: 329 },
    { id: 114, name: "Smart 10 HD", category: "Mobile", brand: "Infinix", price: 199 },
    { id: 115, name: "Smart 10 Plus", category: "Mobile", brand: "Infinix", price: 299 },
    { id: 116, name: "Smart 10", category: "Mobile", brand: "Infinix", price: 249 },
    { id: 117, name: "GT 30 Pro 5G", category: "Mobile", brand: "Infinix", price: 599 },
    { id: 118, name: "Note 50s 5G", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 119, name: "Note 50x", category: "Mobile", brand: "Infinix", price: 449 },
    { id: 120, name: "Note 50 Pro+", category: "Mobile", brand: "Infinix", price: 549 },
    { id: 121, name: "Note 50 Pro 4G", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 122, name: "Note 50 4G", category: "Mobile", brand: "Infinix", price: 449 },
    { id: 123, name: "Hot 50 Pro 4G", category: "Mobile", brand: "Infinix", price: 399 },
    { id: 124, name: "Hot 50 Pro+ 4G", category: "Mobile", brand: "Infinix", price: 429 },
    { id: 125, name: "Note 40S", category: "Mobile", brand: "Infinix", price: 399 },
    { id: 126, name: "Hot 50i", category: "Mobile", brand: "Infinix", price: 299 },
    { id: 127, name: "Smart 9", category: "Mobile", brand: "Infinix", price: 249 },
    { id: 128, name: "Hot 50 4G", category: "Mobile", brand: "Infinix", price: 349 },
    { id: 129, name: "Zero Flip", category: "Mobile", brand: "Infinix", price: 599 },
    { id: 130, name: "Hot 50", category: "Mobile", brand: "Infinix", price: 399 },
    { id: 131, name: "Zero 40", category: "Mobile", brand: "Infinix", price: 549 },
    { id: 132, name: "Zero 40 4G", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 133, name: "Note 40X 5G", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 134, name: "Note 40 5G", category: "Mobile", brand: "Infinix", price: 549 },
    { id: 135, name: "GT 20 Pro", category: "Mobile", brand: "Infinix", price: 549 },
    { id: 136, name: "Note 40 Pro+", category: "Mobile", brand: "Infinix", price: 599 },
    { id: 137, name: "Note 40 Pro", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 138, name: "Note 40 Pro 4G", category: "Mobile", brand: "Infinix", price: 549 },
    { id: 139, name: "Note 40", category: "Mobile", brand: "Infinix", price: 449 },
    { id: 140, name: "Smart 8 Plus", category: "Mobile", brand: "Infinix", price: 199 },
    { id: 141, name: "Smart 8 Pro", category: "Mobile", brand: "Infinix", price: 249 },
    { id: 142, name: "Smart 8 (India)", category: "Mobile", brand: "Infinix", price: 199 },
    { id: 143, name: "Smart 8 HD", category: "Mobile", brand: "Infinix", price: 199 },
    { id: 144, name: "Hot 40 Pro", category: "Mobile", brand: "Infinix", price: 399 },
    { id: 145, name: "Hot 40", category: "Mobile", brand: "Infinix", price: 349 },
    { id: 146, name: "Hot 40i", category: "Mobile", brand: "Infinix", price: 299 },
    { id: 147, name: "Smart 8", category: "Mobile", brand: "Infinix", price: 199 },
    { id: 148, name: "Zero 30 4G", category: "Mobile", brand: "Infinix", price: 499 },
    { id: 149, name: "Zero 30", category: "Mobile", brand: "Infinix", price: 549 },
    { id: 150, name: "GT 10 Pro", category: "Mobile", brand: "Infinix", price: 449 },
    {id: 151, name: "Hot 30 5G", category: "Mobile", brand: "Infinix", price: 399 },

    // 📱 Infinix Tablets
    { id: 152, name: "Xpad 20 Pro", category: "Tablet", brand: "Infinix", price: 499 },
    { id: 153, name: "Xpad 20", category: "Tablet", brand: "Infinix", price: 449 },
    { id: 154, name: "Xpad GT", category: "Tablet", brand: "Infinix", price: 599 },
    { id: 155, name: "Xpad", category: "Tablet", brand: "Infinix", price: 399 },

    // 📱 Lenovo Mobiles
    { id: 200, name: "Legion Y70", category: "Mobile", brand: "Lenovo", price: 649 },
    { id: 201, name: "Legion Y90", category: "Mobile", brand: "Lenovo", price: 899 },
    { id: 202, name: "K14 Plus", category: "Mobile", brand: "Lenovo", price: 299 },
    { id: 203, name: "K13 Pro", category: "Mobile", brand: "Lenovo", price: 249 },
    { id: 204, name: "K13", category: "Mobile", brand: "Lenovo", price: 199 },
    { id: 205, name: "K13 Note", category: "Mobile", brand: "Lenovo", price: 219 },
    { id: 206, name: "Legion 2 Pro", category: "Mobile", brand: "Lenovo", price: 749 },
    { id: 207, name: "Legion Duel 2", category: "Mobile", brand: "Lenovo", price: 699 },
    { id: 208, name: "K12 Pro", category: "Mobile", brand: "Lenovo", price: 229 },
    {id: 209, name: "K12 (China)", category: "Mobile", brand: "Lenovo", price: 199 },
    { id: 210, name: "A8 2020", category: "Mobile", brand: "Lenovo", price: 179 },

    // 💻 Lenovo Tablets
    { id: 211, name: "Idea Tab Plus 5G", category: "Tablet", brand: "Lenovo", price: 549 },
    { id: 212, name: "Idea Tab 5G", category: "Tablet", brand: "Lenovo", price: 499 },
    { id: 213, name: "Yoga Tab", category: "Tablet", brand: "Lenovo", price: 699 },
    { id: 214, name: "Tab", category: "Tablet", brand: "Lenovo", price: 199 },
    { id: 215, name: "Tab One", category: "Tablet", brand: "Lenovo", price: 179 },
    { id: 216, name: "Legion Y700 (Gen 4)", category: "Tablet", brand: "Lenovo", price: 899 },
    { id: 217, name: "Idea Tab Pro", category: "Tablet", brand: "Lenovo", price: 749 },
    { id: 218, name: "Yoga Tab Plus", category: "Tablet", brand: "Lenovo", price: 899 },
    { id: 219, name: "Legion Y700 (2025)", category: "Tablet", brand: "Lenovo", price: 699 },
    { id: 220, name: "Legion Tab", category: "Tablet", brand: "Lenovo", price: 599 },
    { id: 221, name: "Tab K11 Plus", category: "Tablet", brand: "Lenovo", price: 449 },
    { id: 222, name: "Tab Plus", category: "Tablet", brand: "Lenovo", price: 399 },
    { id: 223, name: "Tab M11", category: "Tablet", brand: "Lenovo", price: 299 },
    { id: 224, name: "Legion Y700 (2023)", category: "Tablet", brand: "Lenovo", price: 649 },
    { id: 225, name: "Tab P12", category: "Tablet", brand: "Lenovo", price: 499 },
    { id: 226, name: "Tab M10", category: "Tablet", brand: "Lenovo", price: 349 },
    { id: 227, name: "Tab Extreme", category: "Tablet", brand: "Lenovo", price: 899 },
    { id: 228, name: "Tab M9", category: "Tablet", brand: "Lenovo", price: 199 },
    { id: 229, name: "Tab M8 (4th Gen)", category: "Tablet", brand: "Lenovo", price: 179 },
    { id: 230, name: "Tab P11 Gen 2", category: "Tablet", brand: "Lenovo", price: 399 },
    { id: 231, name: "Tab P11 Pro Gen 2", category: "Tablet", brand: "Lenovo", price: 549 },
    { id: 232, name: "Tab M10 Gen 3", category: "Tablet", brand: "Lenovo", price: 199 },
    { id: 233, name: "Pad Pro 2022", category: "Tablet", brand: "Lenovo", price: 399 },
    { id: 234, name: "Tab M10 Plus (3rd Gen)", category: "Tablet", brand: "Lenovo", price: 249 },
    { id: 235, name: "Legion Y700", category: "Tablet", brand: "Lenovo", price: 499 },
    { id: 236, name: "Tab K10", category: "Tablet", brand: "Lenovo", price: 199 },
    { id: 237, name: "Tab P12 Pro", category: "Tablet", brand: "Lenovo", price: 549 },
    { id: 238, name: "Tab P11 5G", category: "Tablet", brand: "Lenovo", price: 449 },
    { id: 239, name: "Tab P11 Plus", category: "Tablet", brand: "Lenovo", price: 349 },
    { id: 240, name: "Tab M8 (3rd Gen)", category: "Tablet", brand: "Lenovo", price: 149 },
    { id: 241, name: "Tab M7 (3rd Gen)", category: "Tablet", brand: "Lenovo", price: 129 },
    { id: 242, name: "Yoga Tab 11", category: "Tablet", brand: "Lenovo", price: 399 },
    { id: 243, name: "Yoga Tab 13", category: "Tablet", brand: "Lenovo", price: 449 },
    { id: 244, name: "Pad Pro", category: "Tablet", brand: "Lenovo", price: 349 },
    { id: 245, name: "Pad Plus", category: "Tablet", brand: "Lenovo", price: 299 },
    { id: 246, name: "Pad", category: "Tablet", brand: "Lenovo", price: 249 },
    { id: 247, name: "Tab P11 Pro", category: "Tablet", brand: "Lenovo", price: 399 },
    { id: 248, name: "Tab P11", category: "Tablet", brand: "Lenovo", price: 299 },
    { id: 249, name: "Tab M10 HD Gen 2", category: "Tablet", brand: "Lenovo", price: 179 },


    // 📱 Asus Mobiles
    { id: 300, name: "Zenfone 12 Ultra", category: "Mobile", brand: "Asus", price: 1099 },
    { id: 301, name: "ROG Phone 9 Pro", category: "Mobile", brand: "Asus", price: 1499 },
    { id: 302, name: "ROG Phone 9 FE", category: "Mobile", brand: "Asus", price: 1199 },
    { id: 303, name: "ROG Phone 9", category: "Mobile", brand: "Asus", price: 1299 },
    { id: 304, name: "Zenfone 11 Ultra", category: "Mobile", brand: "Asus", price: 999 },
    { id: 305, name: "ROG Phone 8 Pro", category: "Mobile", brand: "Asus", price: 1399 },
    { id: 306, name: "ROG Phone 8", category: "Mobile", brand: "Asus", price: 1199 },
    { id: 307, name: "Zenfone 10", category: "Mobile", brand: "Asus", price: 899 },
    { id: 308, name: "ROG Phone 7 Ultimate", category: "Mobile", brand: "Asus", price: 1199 },
    { id: 309, name: "ROG Phone 7", category: "Mobile", brand: "Asus", price: 1099 },
    { id: 310, name: "ROG Phone 6D Ultimate", category: "Mobile", brand: "Asus", price: 999 },
    { id: 311, name: "ROG Phone 6D", category: "Mobile", brand: "Asus", price: 899 },
    { id: 312, name: "ROG Phone 6 Diablo Immortal Edition", category: "Mobile", brand: "Asus", price: 1099 },
    { id: 313, name: "ROG Phone 6 Batman Edition", category: "Mobile", brand: "Asus", price: 999 },
    { id: 314, name: "Zenfone 9", category: "Mobile", brand: "Asus", price: 799 },
    { id: 315, name: "ROG Phone 6 Pro", category: "Mobile", brand: "Asus", price: 1099 },
    { id: 316, name: "ROG Phone 6", category: "Mobile", brand: "Asus", price: 999 },
    { id: 317, name: "ROG Phone 5s Pro", category: "Mobile", brand: "Asus", price: 899 },
    { id: 318, name: "ROG Phone 5s", category: "Mobile", brand: "Asus", price: 849 },
    { id: 319, name: "Smartphone for Snapdragon Insiders", category: "Mobile", brand: "Asus", price: 1199 },
    { id: 320, name: "Zenfone 8 Flip", category: "Mobile", brand: "Asus", price: 699 },
    { id: 321, name: "Zenfone 8", category: "Mobile", brand: "Asus", price: 699 },
    { id: 322, name: "ROG Phone 5 Ultimate", category: "Mobile", brand: "Asus", price: 899 },
    { id: 323, name: "ROG Phone 5 Pro", category: "Mobile", brand: "Asus", price: 849 },
    { id: 324, name: "ROG Phone 5", category: "Mobile", brand: "Asus", price: 799 },
    { id: 325, name: "Zenfone 7 Pro", category: "Mobile", brand: "Asus", price: 699 },
    { id: 326, name: "Zenfone 7", category: "Mobile", brand: "Asus", price: 649 },
    { id: 327, name: "ROG Phone 3", category: "Mobile", brand: "Asus", price: 699 },
    { id: 328, name: "ROG Phone 3 Strix", category: "Mobile", brand: "Asus", price: 649 },
    { id: 329, name: "ROG Phone II ZS660KL", category: "Mobile", brand: "Asus", price: 699 },
    { id: 330, name: "Zenfone 6 ZS630KL", category: "Mobile", brand: "Asus", price: 599 },
    { id: 331, name: "ZenFone Live (L2)", category: "Mobile", brand: "Asus", price: 149 },
    { id: 332, name: "Zenfone Max Plus (M2) ZB634KL", category: "Mobile", brand: "Asus", price: 199 },
    { id: 333, name: "Zenfone Max Shot ZB634KL", category: "Mobile", brand: "Asus", price: 199 },
    { id: 334, name: "Zenfone Max Pro (M2) ZB631KL", category: "Mobile", brand: "Asus", price: 249 },
    { id: 335, name: "Zenfone Max (M2) ZB633KL", category: "Mobile", brand: "Asus", price: 199 },
    { id: 336, name: "Zenfone Max (M1) ZB556KL", category: "Mobile", brand: "Asus", price: 179 },
    { id: 337, name: "ZenFone Lite (L1) ZA551KL", category: "Mobile", brand: "Asus", price: 149 },
    { id: 338, name: "ROG Phone ZS600KL", category: "Mobile", brand: "Asus", price: 699 },
    { id: 339, name: "ZenFone Live (L1) ZA550KL", category: "Mobile", brand: "Asus", price: 149 },
    { id: 340, name: "Zenfone Max Pro (M1) ZB601KL/ZB602K", category: "Mobile", brand: "Asus", price: 199 },
    { id: 341, name: "Zenfone 5z ZS620KL", category: "Mobile", brand: "Asus", price: 299 },
    { id: 342, name: "Zenfone 5 ZE620KL", category: "Mobile", brand: "Asus", price: 249 },
    { id: 343, name: "Zenfone 5 Lite ZC600KL", category: "Mobile", brand: "Asus", price: 199 },
    { id: 344, name: "Zenfone Max (M1) ZB555KL", category: "Mobile", brand: "Asus", price: 179 },
    { id: 345, name: "Zenfone Max Plus (M1) ZB570TL", category: "Mobile", brand: "Asus", price: 199 },
    { id: 346, name: "Zenfone V V520KL", category: "Mobile", brand: "Asus", price: 199 },
    { id: 347, name: "Zenfone 4 Pro ZS551KL", category: "Mobile", brand: "Asus", price: 299 },
    { id: 348, name: "Zenfone 4 ZE554KL", category: "Mobile", brand: "Asus", price: 249 },
    { id: 349, name: "Zenfone 4 Selfie Lite ZB553KL", category: "Mobile", brand: "Asus", price: 149 },
    // 🍎 Apple Laptops
    { id: 400, name: "MacBook Pro 14 2025 (M5/16GB/1TB)", category: "Laptop", brand: "Apple", price: 1599 },
    { id: 401, name: "MacBook Air 13 2025 (M4/24GB/512GB)", category: "Laptop", brand: "Apple", price: 1418 },
    { id: 402, name: "MacBook Pro 16 2024 (M4 Pro/24GB/512GB)", category: "Laptop", brand: "Apple", price: 2649 },
    { id: 403, name: "MacBook Pro 14 2025 (M5/24GB/1TB)", category: "Laptop", brand: "Apple", price: 1869 },
    { id: 404, name: "MacBook Air 13 2025 (M4/24GB/1TB)", category: "Laptop", brand: "Apple", price: 1599.95 },
    { id: 405, name: "MacBook Air 15 2025 (M4/16GB/256GB)", category: "Laptop", brand: "Apple", price: 1049.99 },
    { id: 406, name: "MacBook Pro 16 2024 (M4 Pro/24GB/512GB)", category: "Laptop", brand: "Apple", price: 2239 },
    { id: 407, name: "MacBook Air 13 2022 (M2/8GB/256GB)", category: "Laptop", brand: "Apple", price: 1098.95 },
    { id: 408, name: "MacBook Pro 14 2025 (M5/24GB/512GB)", category: "Laptop", brand: "Apple", price: 1784 },
    { id: 409, name: "MacBook Pro 14 2025 (M5/32GB/1TB)", category: "Laptop", brand: "Apple", price: 2176 },
    { id: 410, name: "MacBook Air 15 2025 (M4/24GB/1TB)", category: "Laptop", brand: "Apple", price: 1784 },
    { id: 411, name: "MacBook Air 15 2025 (M4/16GB/1TB)", category: "Laptop", brand: "Apple", price: 1588 },
    { id: 412, name: "MacBook Air 15 2025 (M4/16GB/2TB)", category: "Laptop", brand: "Apple", price: 1999 },
    { id: 413, name: "MacBook Air 15 2025 (M4/24GB/1TB)", category: "Laptop", brand: "Apple", price: 1735 },
    { id: 414, name: "MacBook Pro 14 2025 (M5/16GB/512GB)", category: "Laptop", brand: "Apple", price: 1449 },
    { id: 415, name: "MacBook Pro 14 2023 (M3 Pro/18GB/1TB)", category: "Laptop", brand: "Apple", price: 2399 },
    { id: 416, name: "MacBook Pro 14 2023 (M3 Pro/36GB/1TB)", category: "Laptop", brand: "Apple", price: 2499.99 },
    { id: 417, name: "MacBook Air 13 2025 (M4/32GB/1TB)", category: "Laptop", brand: "Apple", price: 1799 },
    { id: 418, name: "MacBook Air 13 2025 (M4/16GB/2TB)", category: "Laptop", brand: "Apple", price: 1799 },
    { id: 419, name: "MacBook Air 15 2025 (M4/24GB/256GB)", category: "Laptop", brand: "Apple", price: 1380 },
    // 💻 Asus Laptops
    { id: 500, name: "Vivobook 14 X1404VAP-V14.C58256 (Intel Core i5/8GB/256GB)", category: "Laptop", brand: "Asus", price: 329.99 },
    { id: 501, name: "Chromebook C523NA-DB44F (Intel Celeron N3350/4GB/64GB)", category: "Laptop", brand: "Asus", price: 307.99 },
    { id: 502, name: "Zenbook 14 UX3402VA-IS94T OLED (Core i9/16GB/1TB)", category: "Laptop", brand: "Asus", price: 1469 },
    { id: 503, name: "ROG Strix G16 G614FR-DS96 (Ryzen 9/32GB/1TB/RTX 5070 Ti)", category: "Laptop", brand: "Asus", price: 2499 },
    { id: 504, name: "Vivobook 14 X1404VA-I38128 (Core i3/8GB/128GB)", category: "Laptop", brand: "Asus", price: 299.99 },
    { id: 505, name: "Vivobook 14 X1404VA-I712512 (Core i7/12GB/512GB)", category: "Laptop", brand: "Asus", price: 499.99 },
    { id: 506, name: "Vivobook Go E1504GA-WB31 (Core i3-N305/8GB/128GB)", category: "Laptop", brand: "Asus", price: 299 },
    { id: 507, name: "VivoBook 15 F1504ZA-WH52 (Core i5/8GB/256GB)", category: "Laptop", brand: "Asus", price: 408.89 },
    { id: 508, name: "VivoBook 16 F1605VA-AB74 (Core i7/16GB/1TB)", category: "Laptop", brand: "Asus", price: 524.99 },
    { id: 509, name: "ROG Strix G16 G615LM-DS96 (Core Ultra 9/32GB/1TB/RTX 5060)", category: "Laptop", brand: "Asus", price: 1999 },
    { id: 510, name: "TUF Gaming A15 FA506NC-ES51 (Ryzen 5/8GB/512GB/RTX 3050)", category: "Laptop", brand: "Asus", price: 739.99 },
    { id: 511, name: "TUF Gaming A15 FA507NUR-AS73 (Ryzen 7/16GB/512GB/RTX 4050)", category: "Laptop", brand: "Asus", price: 844 },
    { id: 512, name: "ROG Strix G16 G614JU-NS73 (Core i7/16GB/512GB/RTX 4050)", category: "Laptop", brand: "Asus", price: 1549.99 },
    { id: 513, name: "Vivobook 14 X1407QA-BS56 (Snapdragon X1-26-100/16GB/512GB)", category: "Laptop", brand: "Asus", price: 749.99 },
    { id: 514, name: "VivoBook 16 OLED M1605YA-ES74 (Ryzen 7/8GB/1TB)", category: "Laptop", brand: "Asus", price: 499.99 },
    { id: 515, name: "VivoBook Go 15 E1504FA-WH56 (Ryzen 5/16GB/512GB)", category: "Laptop", brand: "Asus", price: 439 },
    { id: 516, name: "VivoBook 16 M1605YA-RB71 (Ryzen 7/16GB/512GB)", category: "Laptop", brand: "Asus", price: 649.99 },
    { id: 517, name: "VivoBook 15 F1504VA-MS73T Touchscreen (Core i7/16GB/1TB)", category: "Laptop", brand: "Asus", price: 679.99 },
    { id: 518, name: "TUF Gaming A14 FA401WV-WB94 (Ryzen AI 9 HX/16GB/1TB/RTX 4060)", category: "Laptop", brand: "Asus", price: 1349 },
    { id: 519, name: "TUF Gaming A16 FA607NUG-WH73 (Ryzen 5/16GB/512GB/RTX 4050)", category: "Laptop", brand: "Asus", price: 798.96 },
    // 💻 Lenovo Laptops
    { id: 600, name: "Legion Pro Rollable (Core Ultra 3/32GB/1TB/RTX 5090)", category: "Laptop", brand: "Lenovo", price: 299999 },
    { id: 601, name: "ThinkPad P16s Gen 3 (Core Ultra 7 155H/16GB/512GB/RTX 500)", category: "Laptop", brand: "Lenovo", price: 1841.68 },
    { id: 602, name: "IdeaPad Slim 3i 82XB00C2US (Core i3-N305/8GB/128GB)", category: "Laptop", brand: "Lenovo", price: 299 },
    { id: 603, name: "LOQ-E 83S00000US (Ryzen 7 7735HS/16GB/512GB/RTX 4050)", category: "Laptop", brand: "Lenovo", price: 729.99 },
    { id: 604, name: "Yoga 7 2-in-1 83JR0003US (Ryzen AI 5 340/16GB/1TB)", category: "Laptop", brand: "Lenovo", price: 799.99 },
    { id: 605, name: "Legion 7i 83KY0003US (Core Ultra 9 275HX/32GB/1TB/RTX 5070)", category: "Laptop", brand: "Lenovo", price: 2399.99 },
    { id: 606, name: "Legion 5 15IAX10 83F0001QUS (Core Ultra 7 255HX/16GB/1TB/RTX 5060)", category: "Laptop", brand: "Lenovo", price: 1790.01 },
    { id: 607, name: "IdeaPad 5i 2-in-1 83KR0047US (Core 5 225U/8GB/512GB)", category: "Laptop", brand: "Lenovo", price: 399 },
    { id: 608, name: "IdeaPad Slim 3i 82X700HUUS (Core i7 1355U/16GB/1TB)", category: "Laptop", brand: "Lenovo", price: 591.99 },
    { id: 609, name: "V15 G4 IRU 83A100PBUS (Core i3 1315U/16GB/512GB)", category: "Laptop", brand: "Lenovo", price: 399.99 },
    { id: 610, name: "Legion Pro 7i 83F50015US (Core Ultra 9 275HX/64GB/1TB/RTX 5080)", category: "Laptop", brand: "Lenovo", price: 2579.99 },
    { id: 611, name: "Legion 5 15AHP10 83M00001US (Ryzen 7 260/16GB/512GB/RTX 5060)", category: "Laptop", brand: "Lenovo", price: 1199 },
    { id: 612, name: "V14 G4 IRU 83A000PCUS (Core i7 13620H/16GB/512GB)", category: "Laptop", brand: "Lenovo", price: 519.99 },
    { id: 613, name: "ThinkPad E16 Gen 2 21M5001EUS (Ryzen 7 7735U/16GB/1TB)", category: "Laptop", brand: "Lenovo", price: 929.99 },
    { id: 614, name: "ThinkPad P1 Gen 8 21Q8001FUS (Core Ultra 7 265H/64GB/2TB/RTX PRO 2000)", category: "Laptop", brand: "Lenovo", price: 4998.92 },
    { id: 615, name: "ThinkPad P16 Gen 3 21RQ001KUS (Core Ultra 7 265HX/32GB/1TB/RTX PRO 4000)", category: "Laptop", brand: "Lenovo", price: 5701.08 },
    { id: 616, name: "ThinkPad T1g Gen 8 21TD000RUS (Core Ultra 7 265H/32GB/1TB/RTX 5060)", category: "Laptop", brand: "Lenovo", price: 3799.95 },
    { id: 617, name: "ThinkPad X9-15 Gen 1 Aura 21Q6006RUS (Core Ultra 7 258V/32GB/512GB/Intel Arc 140V)", category: "Laptop", brand: "Lenovo", price: 1757.1 },
    { id: 618, name: "IdeaPad Slim 5 83HY001HUS (Ryzen AI 7 350/16GB/512GB)", category: "Laptop", brand: "Lenovo", price: 909 },
    { id: 619, name: "Legion 7i 83KY0007US (Core Ultra 7 255HX/32GB/1TB/RTX 5060)", category: "Laptop", brand: "Lenovo", price: 1899.99 },



  ];

  function Products({ cart, setCart }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filter products by category and brand
  const filteredProducts = products.filter(
    (product) =>
      (!selectedCategory || product.category === selectedCategory) &&
      (!selectedBrand || product.brand === selectedBrand)
  );

  // Add product to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#f6f7f8",
          marginBottom: "30px",
        }}
      >
        Products
      </h1>

      {/* Category Filter */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        {["All", "Mobile", "Laptop", "Tablet", "Desktop"].map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setSelectedCategory(cat === "All" ? null : cat)
            }
            style={{
              margin: "0 5px",
              padding: "8px 15px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: selectedCategory === cat ? "#3498db" : "#ecf0f1",
              color: selectedCategory === cat ? "#fff" : "#2c3e50",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Brand Filter */}
      <div style={{ marginBottom: "30px", textAlign: "center" }}>
        {[
          "All Brands",
          "iPhone",
          "Lenovo",
          "Asus",
          "Samsung",
          "OnePlus",
          "Dell",
          "HP",
        ].map((brand) => (
          <button
            key={brand}
            onClick={() =>
              setSelectedBrand(brand === "All Brands" ? null : brand)
            }
            style={{
              margin: "0 5px",
              padding: "8px 15px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: selectedBrand === brand ? "#e67e22" : "#ecf0f1",
              color: selectedBrand === brand ? "#fff" : "#2c3e50",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => {
              setSelectedProduct(product);
              setShowModal(true);
            }}
            style={{
              backgroundColor: "#fff",
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                borderRadius: "10px",
                marginBottom: "15px",
                backgroundColor: "#f0f0f0",
              }}
            />
            <h3 style={{ color: "rgb(230, 67, 34)" }}>{product.name}</h3>
            <p>
              <strong>Category:</strong>{" "}
              <span style={{ color: "#3498db" }}>{product.category}</span>
            </p>
            <p>
              <strong>Brand:</strong>{" "}
              <span style={{ color: "#9b59b6" }}>{product.brand}</span>
            </p>
            <p style={{ color: "#27ae60", fontWeight: "bold" }}>
              ${product.price.toFixed(2)}
            </p>
            <p style={{ marginTop: "10px", color: "#555", fontSize: "14px" }}>
              {product.description}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              style={{
                marginTop: "10px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#3498db",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#2980b9")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#3498db")}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && selectedProduct && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              padding: "20px",
              width: "90%",
              maxWidth: "600px",
              maxHeight: "90%",
              overflowY: "auto",
            }}
          >
            <h2>{selectedProduct.name}</h2>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              style={{
                width: "100%",
                height: "300px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "15px",
              }}
            />
            <p>
              <strong>Category:</strong> {selectedProduct.category}
            </p>
            <p>
              <strong>Brand:</strong> {selectedProduct.brand}
            </p>
            <p style={{ color: "#27ae60", fontWeight: "bold" }}>
              ${selectedProduct.price.toFixed(2)}
            </p>
            <p style={{ marginTop: "10px", color: "#555" }}>
              {selectedProduct.description}
            </p>

            {/* Key Features */}
            {selectedProduct.keyFeatures && (
              <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
                {selectedProduct.keyFeatures.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            )}

            <button
              onClick={() => addToCart(selectedProduct)}
              style={{
                marginTop: "15px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#3498db",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>

            <button
              onClick={() => setShowModal(false)}
              style={{
                marginTop: "10px",
                marginLeft: "10px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#e74c3c",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default Products;