import img1 from "./assets/1.jpg"
import { products } from "./data"

const Home = () => {
  return (
    <>
      <div id="carouselExample" class="carousel slide">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="/images/2.jpg" class="d-block w-100" alt="..." style={{ height: "80vh" }} />
          </div>
          <div class="carousel-item">
            <img src="/images/3.jpg" class="d-block w-100" alt="..." style={{ height: "80vh" }} />
          </div>
          <div class="carousel-item">
            <img src="/images/4.jpg" class="d-block w-100" alt="..." style={{ height: "80vh" }} />
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>

      <div className="container mt-5">
        <div className="row gy-4">
          <h1 className="mt-4 mb-4 text-center">Products</h1>
          {
            products.map((product)=>(
            <div className="col-lg-4 col-sm-6 col-12 products">
            <img src={product.img} alt="" />
            <h1 className="mt-3">{product.heading}</h1>
            <p>{product.desc}</p>
            <button className="btn btn-secondary rounded-lg">Buy Now</button>
          </div>
            ))
          }
        </div>
      </div>
    </>
  )
}

export default Home