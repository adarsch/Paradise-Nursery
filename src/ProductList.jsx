import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import './App.css'; 
import snakePlantImg from './assets/snakeplant.jpg';

function ProductList() {
    const dispatch = useDispatch();

    const plantsArray = [
        {
            category: "Air Purifying Plants",
            plants: [
                {
                    name: "Snake Plant",
                    image: snakePlantImg,
                    description: "Produces oxygen at night and improves air quality.",
                    cost: "$15"
                },
                {
                    name: "Spider Plant",
                    image: "https://images.pexels.com/photos/4603333/pexels-photo-4603333.jpeg?auto=compress&cs=tinysrgb&w=400",
                    description: "Filters formaldehyde and xylene from the air.",
                    cost: "$12"
                }
            ]
        }
    ];

    return (
        <div className="main-container">
            <h1 className="title">Paradise Nursery</h1>
            
            {plantsArray.map((category, index) => (
                <div key={index} style={{ marginBottom: '60px' }}>
                    <h2 className="category-title">{category.category}</h2>
                    <div className="grid">
                        {category.plants.map((plant, pIndex) => (
                            <div key={pIndex} className="plant-card">
                                <img src={plant.image} alt={plant.name} className="plant-image" />
                                <div className="plant-content">
                                    <h3 className="plant-name">{plant.name}</h3>
                                    <p className="plant-desc">{plant.description}</p>
                                    <p className="price">{plant.cost}</p>
                                    <button 
                                        className="add-to-cart-btn"
                                        onClick={() => dispatch(addItem(plant))}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductList;