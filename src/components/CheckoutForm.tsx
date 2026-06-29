import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const deliveryLocations = {
  'Lagos - Island': 3500,
  'Lagos - Mainland': 2500,
  'Abuja': 5000,
  'Port Harcourt': 5000,
  'Other State': 7500, // Assuming a default for other states
};

const CheckoutForm = ({ product, setSelectedProduct }) => {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState(null);
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [totalAmount, setTotalAmount] = useState(product.price);

  useEffect(() => {
    const fee = location ? deliveryLocations[location] : 0;
    setDeliveryFee(fee);
    setTotalAmount(product.price + fee);
  }, [location, product.price]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !whatsapp || !address || !location) {
      alert('Please fill all fields.');
      return;
    }

    const order = {
      id: new Date().getTime(),
      customer: name,
      whatsapp,
      address,
      location,
      productName: product.name,
      totalAmount,
      status: 'Pending',
    };

    const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
    localStorage.setItem('orders', JSON.stringify([...existingOrders, order]));

    alert('Order Confirmed! You will be redirected to the storefront.');
    setSelectedProduct(null);
  };

  return (
    <Card className="max-w-2xl mx-auto my-4">
      <CardHeader>
        <CardTitle className="text-xl">Complete Your Order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <img src={product.image} alt={product.name} className="w-16 h-16 sm:w-24 sm:h-24 rounded-lg object-cover flex-shrink-0" />
          <div>
            <h3 className="font-bold text-base sm:text-lg">{product.name}</h3>
            <p className="text-primary font-semibold text-lg sm:text-xl">₦{product.price.toLocaleString()}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Customer Name</Label>
              <Input id="name" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">WhatsApp Number</Label>
              <Input id="whatsapp" type="tel" placeholder="+234..." value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Delivery Address</Label>
            <Input id="address" placeholder="123, Main Street, Ikeja" value={address} onChange={(e) => setAddress(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Select onValueChange={setLocation} value={location}>
                <SelectTrigger>
                    <SelectValue placeholder="Select delivery location" />
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(deliveryLocations).map((loc) => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 pt-4">
            <div className="flex justify-between font-medium">
              <span>Product Price:</span>
              <span>₦{product.price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Delivery Fee:</span>
              <span>₦{deliveryFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-xl text-primary">
              <span>Total Amount:</span>
              <span>₦{totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-4">
              <Button variant="outline" className="w-full sm:w-auto" onClick={() => setSelectedProduct(null)}>Cancel</Button>
              <Button type="submit" className="w-full sm:w-auto bg-primary text-primary-foreground">Confirm Order</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CheckoutForm;
