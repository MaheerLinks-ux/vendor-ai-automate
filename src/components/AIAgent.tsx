import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from './ui/card';
import { Input } from './ui/input';
import { MessageSquare, X, Send } from 'lucide-react';

const AIAgent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Welcome! \ud83d\ude4f Kindly let us know how we can help you today. You can ask about our products, delivery, or anything else!",
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();

    if (msg.includes('stock') || msg.includes('available') || msg.includes('have') || msg.includes('product')) {
      return "Yes! All products listed in our catalog are currently in stock and ready to ship. Kindly place your order and we\u2019ll get it to you swiftly! \ud83d\udce6";
    }

    if (msg.includes('deliver') || msg.includes('ship') || msg.includes('how long') || msg.includes('when') || msg.includes('time')) {
      return "Great question! \ud83d\ude9a Orders within Lagos are delivered in 24\u201348 hours. For Abuja, Port Harcourt, and other states, delivery takes 3\u20135 business days. We\u2019ll send you tracking updates on WhatsApp!";
    }

    if (msg.includes('price') || msg.includes('cost') || msg.includes('how much') || msg.includes('fee')) {
      return "Kindly check our product catalog for prices \u2014 all amounts are displayed in Naira (\u20a6). Delivery fees are calculated automatically at checkout based on your location. \ud83d\udcb0";
    }

    if (msg.includes('custom') || msg.includes('special') || msg.includes('bulk') || msg.includes('wholesale') || msg.includes('modify') || msg.includes('change')) {
      return "That sounds special! I\u2019m passing this to the vendor on WhatsApp right away! They\u2019ll get back to you shortly. \ud83d\udcf2";
    }

    if (msg.includes('pay') || msg.includes('transfer') || msg.includes('bank')) {
      return "We accept bank transfers and cash on delivery for Lagos orders. Kindly confirm your order and our team will share payment details via WhatsApp. \ud83d\udcb3";
    }

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('good')) {
      return "Hello! Welcome to VendorCopilot! \ud83d\ude0a How can I assist you today? Feel free to ask about our products, delivery, or anything else.";
    }

    if (msg.includes('thank') || msg.includes('thanks')) {
      return "You\u2019re most welcome! \ud83d\ude4f We appreciate your patronage. Is there anything else I can help you with?";
    }

    return "Thank you for your question! For more detailed assistance, let me connect you with our vendor directly on WhatsApp. They\u2019ll be happy to help! \ud83d\udcf2";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    const aiResponse = getAIResponse(userMsg);

    const newMessages = [
      ...messages,
      { sender: 'user', text: userMsg },
    ];

    const needsEscalation = userMsg.toLowerCase().match(/custom|special|bulk|wholesale|modify|change/);

    if (needsEscalation) {
      newMessages.push(
        { sender: 'ai', text: aiResponse },
        { sender: 'ai', text: 'whatsapp_link' }
      );
    } else {
      newMessages.push({ sender: 'ai', text: aiResponse });
    }

    setMessages(newMessages);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const renderMessage = (msg: { sender: string; text: string }, index: number) => {
    if (msg.text === 'whatsapp_link') {
      return (
        <div key={index} className="flex justify-start">
          <div className="max-w-[85%] p-2 rounded-lg bg-muted text-sm">
            <a
              href="https://wa.me/2340000000000?text=Hello%2C%20I%20have%20a%20special%20request"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline"
            >
              {"\ud83d\udcac Chat with vendor on WhatsApp"}
            </a>
          </div>
        </div>
      );
    }

    return (
      <div
        key={index}
        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
      >
        <div
          className={`max-w-[85%] p-2 rounded-lg text-sm ${
            msg.sender === 'user'
              ? 'bg-secondary text-secondary-foreground'
              : 'bg-muted'
          }`}
        >
          {msg.text}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {isOpen ? (
        <Card className="w-[calc(100vw-2rem)] sm:w-80 h-[70vh] sm:h-96 flex flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground p-3 sm:p-4 rounded-t-lg">
            <CardTitle className="text-base sm:text-lg">VendorCopilot AI</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground h-8 w-8"
            >
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-grow overflow-y-auto p-3 sm:p-4 space-y-3">
            {messages.map((msg, index) => renderMessage(msg, index))}
            <div ref={messagesEndRef} />
          </CardContent>
          <CardFooter className="p-2 sm:p-3 border-t">
            <div className="flex w-full gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your question..."
                className="flex-grow text-sm"
              />
              <Button
                size="icon"
                onClick={handleSend}
                className="bg-primary text-primary-foreground flex-shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 sm:w-16 sm:h-16 bg-primary hover:bg-primary/90 shadow-2xl"
        >
          <MessageSquare className="h-7 w-7 sm:h-8 sm:w-8 text-primary-foreground" />
        </Button>
      )}
    </div>
  );
};

export default AIAgent;
