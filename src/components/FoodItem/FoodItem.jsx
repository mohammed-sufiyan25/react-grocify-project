import React, { useContext, useEffect, useState } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'

const FoodItem = ({id, name, price, description, image}) => {

    const count =+ 1;

    const {cartItems, addToCart, removeFromCart} = useContext(StoreContext);

    const {foods, setFoods} = useState([]);

    const getFoods = async (event) => {
        try {
            const response = await fetch("http://127.0.0.1:62643/users/getFoods");
            const data = await response.json();
        }catch (e) {
            console.log('e==>', e);
        }
    }

    useEffect(() => {
        getFoods();
    },[]);

    return (
    <div className='food-item'>
        <div className="food-item-img-container">
            <img className='food-item-image' src={image} alt='' />
            {!cartItems[id]
                ?<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt='' />
                :<div className='food-item-counter'>
                    <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt='' />
                    <p>{cartItems[id]}</p>
                    <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt='' />
                </div>
            }
        </div>
        <div className="food-item-info">
            <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt='' />
            </div>
            <p className="food-item-desc">{description}</p>
            <p className="food-item-prize">${price}</p>
        </div>
    </div>
    )
}

export default FoodItem