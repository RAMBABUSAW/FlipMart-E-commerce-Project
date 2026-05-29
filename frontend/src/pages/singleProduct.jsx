import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import loadingVideo from "../assets/loading.mp4";
import "./singleProduct.css";
import { useCart } from "../context/CartContext";

// fake sellers
const sellersList = [
  "LAXMI IRRIGATION",
  "KRISHNA ENTERPRISES",
  "OM TRADERS",
  "SHREE BALAJI STORE",
  "AGRO MART INDIA",
  "GREEN FARM SUPPLIES",
];

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart, showMessage } = useCart();

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [loading, setLoading] = useState(true);

  const [seller, setSeller] = useState("");
  const [sellerRating, setSellerRating] = useState("");

  const [showMoreDesc, setShowMoreDesc] = useState(false);
  const [showMoreSpec, setShowMoreSpec] = useState(false);

  // 🔍 check product in cart
  const isInCart = cart.some((item) => item.id === product?.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);

        setProduct(res.data);
        setMainImage(res.data.thumbnail);

        const randomSeller =
          sellersList[Math.floor(Math.random() * sellersList.length)];

        setSeller(randomSeller);
        setSellerRating((Math.random() * 1.5 + 3).toFixed(1));

        setLoading(false);
      } catch {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="loader">
        <video src={loadingVideo} autoPlay loop muted width="200" />
      </div>
    );
  }

  return (
    <div className="single-page">
      {/* LEFT SIDE */}
      <div className="image-side">
        <div className="thumbs">
          {product.images.slice(0, 4).map((img, i) => (
            <div
              key={i}
              className={`thumb ${mainImage === img ? "active" : ""}`}
              onMouseEnter={() => setMainImage(img)}
            >
              <img src={img} alt="" />
            </div>
          ))}
        </div>

        <div className="image-column">
          <div className="main-img-box">
            <img src={mainImage} alt="" />
          </div>

          <div className="btn-group">
            {/* ADD TO CART */}
            <button className="cart" onClick={() => addToCart(product)}>
              ADD TO CART
            </button>

            <button
              className="buy"
              onClick={() => {
                const alreadyInCart = cart.some(
                  (item) => String(item.id) === String(product.id),
                );

                if (alreadyInCart) {
                  navigate("/cart");
                } else {
                  showMessage("⚠️ Please add product to cart first");
                }
              }}
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="details-side">
        <h1>{product.title}</h1>

        <div className="rating">
          ⭐ {product.rating} ({product.stock * 3} Ratings)
        </div>

        <div className="price">
          ₹{product.price}
          <span>{product.discountPercentage}% off</span>
        </div>

        <p>
          <b>Brand:</b> {product.brand}
        </p>
        <p>
          <b>Category:</b> {product.category}
        </p>

        {/* SELLER */}
        <div className="seller-section">
          <h3>Seller</h3>
          <p className="seller-name">
            {seller}
            <span className="seller-rating">{sellerRating} ★</span>
          </p>
          <p className="return-policy">✔ 7 Days Return Policy</p>
          <p className="other-seller">See other sellers</p>
        </div>

        {/* DESCRIPTION */}
        <div className="desc-section">
          <h3>Description</h3>
          <p>
            {showMoreDesc
              ? product.description
              : product.description.slice(0, 160) + "..."}
          </p>

          <span
            className="read-btn"
            onClick={() => setShowMoreDesc(!showMoreDesc)}
          >
            {showMoreDesc ? "Read Less" : "Read More"}
          </span>
        </div>

        {/* SPECIFICATIONS */}
        <div className="spec-box">
          <h2>Specifications</h2>

          <div className="spec-row">
            <span>Brand</span>
            <span>{product.brand}</span>
          </div>

          <div className="spec-row">
            <span>Category</span>
            <span>{product.category}</span>
          </div>

          {showMoreSpec && (
            <>
              <div className="spec-row">
                <span>Stock</span>
                <span>{product.stock}</span>
              </div>

              <div className="spec-row">
                <span>Rating</span>
                <span>{product.rating}</span>
              </div>
            </>
          )}

          <span
            className="read-btn"
            onClick={() => setShowMoreSpec(!showMoreSpec)}
          >
            {showMoreSpec ? "Read Less" : "Read More"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
