import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { PackageCheck, Bot, MapPin } from 'lucide-react';
import CheckoutForm from './CheckoutForm';

const products = [
  {
    id: 1,
    name: 'Ankara Fabric Dress',
    price: 25000,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/88549f9c-f4ef-42b5-835e-e9cbc6287192/ankora-fabric-dress-0efd2d78-1782770246436.webp',
  },
  {
    id: 2,
    name: 'Modern Tech Gadgets',
    price: 150000,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/88549f9c-f4ef-42b5-835e-e9cbc6287192/tech-gadgets-6aa0bf4b-1782770245687.webp',
  },
  {
    id: 3,
    name: 'Handcrafted Leather Bag',
    price: 45000,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/88549f9c-f4ef-42b5-835e-e9cbc6287192/handcrafted-leather-bag-2a08c501-1782770245981.webp',
  },
  {
    id: 4,
    name: 'Aso-oke Hat',
    price: 15000,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/88549f9c-f4ef-42b5-835e-e9cbc6287192/aso-oke-hat-a124a1c5-1782770246345.webp',
  },
];

const FeatureCard = ({ icon, title, children }) => (
  <Card className="text-center">
    <CardHeader>
      <div className="mx-auto bg-secondary p-3 rounded-full">{icon}</div>
      <CardTitle className="mt-4">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">{children}</p>
    </CardContent>
  </Card>
);

const Storefront = ({setView}) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const catalogRef = useRef<HTMLDivElement>(null);

  if (selectedProduct) {
    return <CheckoutForm product={selectedProduct} setSelectedProduct={setSelectedProduct} />;
  }

  return (
    <div className="space-y-8 md:space-y-12">
      <section className="text-center bg-card p-6 sm:p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-primary leading-tight">
          Stop losing social media customers.
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mt-3 md:mt-4 max-w-2xl mx-auto">
          Automate your orders and manage deliveries 24/7.
        </p>
        <Button size="lg" className="mt-4 md:mt-6 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' })}>
          Browse Products
        </Button>
      </section>

      <section className="grid md:grid-cols-3 gap-6 text-primary">
        <FeatureCard
          icon={<PackageCheck className="h-8 w-8 text-primary" />}
          title="Instant Order Tracking"
        >
          Give your customers real-time updates from checkout to their doorstep.
        </FeatureCard>
        <FeatureCard
          icon={<Bot className="h-8 w-8 text-primary" />}
          title="Automatic AI Customer Support"
        >
          Our AI handles routine questions, freeing you up to grow your business.
        </FeatureCard>
        <FeatureCard
          icon={<MapPin className="h-8 w-8 text-primary" />}
          title="Location-Based Delivery Calculation"
        >
          Automatically calculate and add the correct delivery fee for major Nigerian cities.
        </FeatureCard>
      </section>

      <section ref={catalogRef}>
        <h2 className="text-3xl font-bold text-center text-primary">Product Catalog</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <CardHeader className="p-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
              </CardHeader>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-primary font-semibold text-xl mt-2">
                  ₦{product.price.toLocaleString()}
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => setSelectedProduct(product)}
                >
                  Buy & Track Order
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Storefront;
