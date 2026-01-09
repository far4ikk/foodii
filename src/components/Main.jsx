import React from 'react'
import "./main.css"
function Main() {
  return (
    <div>
      <main className='container'>
        <section className='food'>
        <div className="box1">
        <div className="card1">
          <h1>Dive into Delights <br /> Of Delectable <span>Food</span></h1>
          <p>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
          <div className="bu">
            <div className="but">
              <button>Order Now</button>
            </div>
              <div className="buu">
              <button>Watch Video</button>
            </div>
          </div>
        </div>

        <div className="card2">
          <img src="./img2.png" alt="" />
        </div>
      </div>
        </section>

        <section className='categories'>
          <p className='p'>Customer Favorites</p>
          <h1 className='h1'>Popular Categories</h1>
          <div className="box2">
            <div className="card3">
              <img src="./img3.png" alt="" />
              <h2>Main Dish</h2>
              <p> (86 dishes) </p>

            </div>

                        <div className="card3">
              <img src="./img3.png" alt="" />
              <h2>Main Dish</h2>
              <p> (86 dishes) </p>

            </div>

                        <div className="card3">
              <img src="./img3.png" alt="" />
              <h2>Main Dish</h2>
              <p> (86 dishes) </p>

            </div>

                        <div className="card3">
              <img src="./img3.png" alt="" />
              <h2>Main Dish</h2>
              <p> (86 dishes) </p>

            </div>
          </div>
        </section>

        <section className='dishes'>
          <p className='pp'>Special Dishes</p>
          <h1 className='h11'>Standout Dishes <br /> From Our Menu</h1>
          <div className="box3">
            <div className="card4">
              <img src="./img4.png" alt="" />
              <h2 className='h22'>Fattoush salad</h2>
              <p>Description of the item</p>
              <div className="mini">
                <div className="price">
                  <h2>$24.00</h2>
                </div>
                <div className="star">
                  <h2> ⭐ 4.9</h2>
                </div>
              </div>

            </div>

                        <div className="card4">
              <img src="./img4.png" alt="" />
              <h2 className='h22'>Fattoush salad</h2>
              <p>Description of the item</p>
              <div className="mini">
                <div className="price">
                  <h2>$24.00</h2>
                </div>
                <div className="star">
                  <h2> ⭐ 4.9</h2>
                </div>
              </div>

            </div>

                        <div className="card4">
              <img src="./img4.png" alt="" />
              <h2 className='h22'>Fattoush salad</h2>
              <p>Description of the item</p>
              <div className="mini">
                <div className="price">
                  <h2>$24.00</h2>
                </div>
                <div className="star">
                  <h2> ⭐ 4.9</h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='customers'>
          <div className="box4">
            <div className="card5">
              <img src="./img5.png" alt="" />
            </div>

            <div className="card6">
              <p className='ppp'>Testimonials</p>
              <h1 className='h111'>What Our Customers <br /> Say About Us</h1>
              <p className='pppp'>“I had the pleasure of dining at Foodi last night, and <br /> I'm still raving about the experience! The attention to <br /> detail in presentation and service was impeccable”</p>

            </div>
          </div>

        </section>

      </main>

  

    </div>
  )
}

export default Main
