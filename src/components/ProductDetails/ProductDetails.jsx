import React, {use, useEffect,useState, useRef} from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';
// import axios from 'axios';

const ProductDetails = () => {
    const {_id: product_id} = useLoaderData();
    const [ bids, setBids] = useState([])
    const bidModalRef = useRef(null);
    const { user } = use(AuthContext);

    //useEffect(() => {
    //     axios.get(`http://localhost:3000/products/bids/${product_id}`)
    //     .then(data => {
    //         console.log('after axios get', data)
    //         setBids(data.data);
    //     })
    // },[product_id])

    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${product_id}`,{
            headers: {
                authorization: `Bearer ${user.accessToken}`
            }
        })
        .then(res => res.json())
        .then(data =>{
            console.log('bids for this product', data)
            setBids(data);
        })
    },[product_id])

    // useEffect(() => {
    //     fetch(`http://localhost:3000/products/bids/${product_id}`,{
    //         headers: {
    //             authorization: `Bearer ${user.accessToken}`
    //         }
    //     })
    //     .then(res => res.json())
    //     .then(data =>{
    //         console.log('bids for this product', data)
    //         setBids(data);
    //     })
    // },[product_id, user])

    const handleBidModalOpen = ()=>{
        bidModalRef.current.showModal();
    }

    const handleBidSubmit = (e) =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(product_id, name, email, bid)
        const newBid = {
            product: product_id,
            buyer_name: name,
            buyer_email: email,
            buyer_image: user?.photoURL,
            bid_price: bid,
            status: 'pending',
        }

        fetch('http://localhost:3000/bids', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
        .then(res =>res.json())
        .then(data =>{
            if(data.insertedId){
                bidModalRef.current.close();
                Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Your bid has been placed",
                showConfirmButton: false,
                timer: 1500
                });
                // add the new bid to the state
                newBid._id = data.insertedId;
                const newBids = [...bids, newBid];
                newBids.sort((a,b) => b.bid_price - a.bid_price);
                setBids(newBids);
            }
        })
    }
    return (
        <div>
            {/* Product Info */}
            <div>
                <div></div>
                <div>
                    <button
                        onClick={handleBidModalOpen}
                     className="btn btn-primary">I wants to buy this product</button>
                    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg">Give the best offer!</h3>
                        <p className="py-4">Offer something seller can not resist. <br /> Press ESC key or click the button below to close</p>
                        <form onSubmit={handleBidSubmit}>
                            <fieldset className="fieldset">
                            <label className="label">Name</label>
                            <input type="text" name='name' className="input" readOnly defaultValue={user?.displayName} />
                            {/* Email */}
                            <label className="label">Email</label>
                            <input type="email" name='email' className="input" readOnly defaultValue={user?.email} />
                            {/* Bid Amount */}
                            <label className="label">Bid</label>
                            <input type="text" name='bid' className="input" placeholder='Your Bid' />
                            <button className="btn btn-neutral mt-4">Place your bid</button>
                            </fieldset>
                        </form>
                        <div className="modal-action">
                        <form method="dialog">
                            {/* if there is a button in form, it will close the modal */}
                            <button className="btn">Cancel</button>
                        </form>
                        </div>
                    </div>
                    </dialog>
                </div>
            </div>
            {/* Bids for the product */}
            <div>
                <h3 className="text-3xl">Bids for this Product: <span className='text-primary'>{bids.length}</span></h3>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>
                                    SL No.
                                </th>
                                <th>Buyer Name</th>
                                <th>Buyer Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {
                                bids.map((bid, index) =><tr>
                                <th>{index + 1} </th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={bid.buyer_image || "https://img.daisyui.com/images/profile/demo/2@94.webp"}
                                                    alt="Avatar" />

                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{bid.buyer_name}</div>
                                            <div className="text-sm opacity-50">United States</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {bid.buyer_email}
                                </td>
                                <td>{bid.bid_price}</td>
                                <th>
                                    <button className="btn btn-ghost btn-xs">details</button>
                                </th>
                            </tr>)
                            }
                        </tbody>
                       
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;