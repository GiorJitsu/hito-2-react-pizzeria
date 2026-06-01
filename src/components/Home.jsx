import React from 'react'
//importar desde componentes
import Header from './Header.jsx'
import CardPizza from './CardPizza.jsx'
import Footer from './Footer.jsx'
//importar imagenes
import PizzaNapo from '../assets/img-pizzas/pizza-napolitana.jpg'
import PizzaEsp from '../assets/img-pizzas/pizza-española.jpg'
import PizzaPepp from '../assets/img-pizzas/pizza-pepperoni.jpg'


const Home = () => {
    return (
        <>
            <Header />
            <div className="d-flex justify-content-center">
              <CardPizza img={PizzaNapo}
                          title="Pizza Napolitana"
                          ingredients="Mozzarella, Tomate, Jamón, Oregano"
                          price="$5.950"
              />

              <CardPizza img={PizzaEsp}
                          title="Pizza Española"
                          ingredients="Mozzarella, Gorgonzolla, Parmesano; Provolone"
                          price="$6.950"
              />

              <CardPizza img={PizzaPepp}
                          title="Pizza Pepperoni"
                          ingredients="Mozzarella, Tomate, Pepperoni, Oregano"
                          price="$7.950"
              />
            </div>
            <Footer />
        </>
    )
}

export default Home
