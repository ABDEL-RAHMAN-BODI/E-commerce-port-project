const products = [
    {
        id: 1,
        name: "Smart Watch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1099&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 999.99,
        description: "A sleek smart watch with advanced features."
    },
    {
        id: 2,
        name: "Wireless Headphones",
        image: "https://images.unsplash.com/photo-1585298723682-7115561c51b7?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 749.99,
        description: "High-quality wireless headphones for immersive audio."
    },
    {
        id: 3,
        name: "Laptop Stand",
        image: "https://plus.unsplash.com/premium_photo-1683736986821-e4662912a70d?q=80&w=1029&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 239.99,
        description: "A sturdy laptop stand for improved ergonomics."
    },

        {
        id: 4,
        name: "Usb-c Hub",
        image: "https://plus.unsplash.com/premium_photo-1764113096548-11270b5febed?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 599.99,
        description: "A versatile USB-C hub for expanded connectivity."
    },
    {
        id: 5,
        name: "Mechanical Keyboard",
        image: "https://plus.unsplash.com/premium_photo-1664194583917-b0ba07c4ce2a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 379.99,
        description: "A mechanical keyboard with customizable RGB lighting."
        },
        {
        id: 6,
        name: "Wireless Mouse",
        image: "https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 199.99,
        description: "A sleek wireless mouse for precise control."
        
        },
            {
        id: 7,
        name: "Monitor Stand",
        image: "https://plus.unsplash.com/premium_photo-1664699099341-b7c4229a8d97?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 189.99,
        description: "A sturdy monitor stand for improved ergonomics."
        },
            {
        id: 8,
        name: "Webcam HD",
        image: "https://images.unsplash.com/photo-1626581795188-8efb9a00eeec?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 999.99,
        description: "A high-definition webcam for clear video calls and streaming."
        },
]

export default function getProducts() {
    return products;
}