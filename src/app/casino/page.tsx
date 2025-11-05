'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const casinoCategories = [
  { name: 'DRAGON TIGER', icon: '/icons/dragon-tiger.svg' },
  { name: 'BACCARAT', icon: '/icons/baccarat.svg' },
  { name: 'SICBO', icon: '/icons/sicbo.svg' },
  { name: 'ROULETTE', icon: '/icons/roulette.svg' },
  { name: 'POKER', icon: '/icons/poker.svg' },
  { name: 'LUCKY7', icon: '/icons/lucky7.svg' },
  { name: 'ANDARBAHAR', icon: '/icons/andarbahar.svg' },
  { name: 'TEENPATTI', icon: '/icons/teenpatti.svg' },
  { name: '32CARDS', icon: '/icons/32cards.svg' },
  { name: 'OTHERS', icon: '/icons/others.svg' },
  { name: 'LOTTERY', icon: '/icons/lottery.svg' },
];

const casinoGames = [
  // Dragon Tiger
  { id: 'dt-1', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-1.png?alt=media&token=8e9bf25e-3363-4811-965a-c9d300f2951b', imageHint: 'dragon tiger game' },
  { id: 'dt-2', title: 'DRAGON TIGER LION', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-2.png?alt=media&token=d11c7b13-9e44-4860-911e-128c70170a4a', imageHint: 'dragon lion game' },
  { id: 'dt-3', title: 'DRAGON TIGER ONE DAY', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-3.png?alt=media&token=48f3b0f7-33a3-4899-84d5-8324e934a36f', imageHint: 'dragon tiger one day' },
  { id: 'dt-4', title: 'DRAGON TIGER 2', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-4.png?alt=media&token=0f7b1968-356a-49ca-9f5b-c25e839e5579', imageHint: 'dragon tiger two' },
  { id: 'dt-5', title: 'VR 20-20 DTL', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-5.png?alt=media&token=547c17b5-2415-4677-8c31-419b053272e8', imageHint: 'virtual dtl' },
  { id: 'dt-6', title: 'VR DRAGON TIGER', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-6.png?alt=media&token=7753e8e1-b4f0-4c4f-a496-e633d7feb3a5', imageHint: 'virtual dragon tiger' },
  { id: 'dt-7', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-7.png?alt=media&token=6a3b27b0-8c88-4603-911d-341604a11221', imageHint: 'dragon tiger excite' },
  { id: 'dt-8', title: 'DRAGON TIGER LION', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-8.png?alt=media&token=2b55a909-847c-4869-9c5c-74a6147492c1', imageHint: 'dragon tiger lion excite' },
  { id: 'dt-9', title: 'DRAGON TIGER ONE DAY', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-9.png?alt=media&token=624c9103-5755-4c6e-9311-53460f7e44a4', imageHint: 'one day dragon tiger' },
  { id: 'dt-10', title: 'DRAGON TIGER 2', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-10.png?alt=media&token=38515c0e-4903-4927-994c-81c033878b20', imageHint: 'dragon tiger 2 excite' },
  { id: 'dt-11', title: 'LIGHTNING DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-11.png?alt=media&token=73738b55-a24a-442a-952b-789073e51249', imageHint: 'lightning dragon tiger' },
  { id: 'dt-12', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-12.png?alt=media&token=1d3a5a78-831e-4ce5-8669-7c8734914a51', imageHint: 'dragon tiger live' },
  { id: 'dt-13', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-13.png?alt=media&token=d1f87933-4632-4e4b-91d3-3520540d9b62', imageHint: 'dragon tiger text' },
  { id: 'dt-14', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-14.png?alt=media&token=82f3b9a5-7313-4318-97a4-8451f221e7d3', imageHint: 'dragon tiger asia' },
  { id: 'dt-15', title: 'DRAGONS', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-15.png?alt=media&token=3229b35b-1175-4f36-8488-6934c98a3c8e', imageHint: 'dragons game' },
  { id: 'dt-16', title: 'IMPERIAL', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dt-16.png?alt=media&token=86799342-6346-4f40-9a2c-9a4d8721c56a', imageHint: 'imperial game' },
  // Baccarat
  { id: 'baccarat-1', title: 'Baccarat', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat1/400/300', imageHint: 'baccarat casino' },
  { id: 'baccarat-2', title: 'Baccarat 2', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat2/400/300', imageHint: 'baccarat table' },
  { id: 'baccarat-3', title: 'Live Baccarat', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat3/400/300', imageHint: 'baccarat live' },
  { id: 'baccarat-4', title: 'Speed Baccarat', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat4/400/300', imageHint: 'baccarat speed' },
  { id: 'baccarat-5', title: 'No Commission Baccarat', category: 'BACCARAT', virtual: true, imageUrl: 'https://picsum.photos/seed/baccarat5/400/300', imageHint: 'baccarat game' },
  { id: 'baccarat-6', title: 'Baccarat Squeeze', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat6/400/300', imageHint: 'baccarat squeeze' },
  { id: 'baccarat-7', title: 'VIP Baccarat', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat7/400/300', imageHint: 'baccarat vip' },
  { id: 'baccarat-8', title: 'Mini Baccarat', category: 'BACCARAT', virtual: true, imageUrl: 'https://picsum.photos/seed/baccarat8/400/300', imageHint: 'baccarat mini' },
  { id: 'baccarat-9', title: 'Baccarat Deluxe', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat9/400/300', imageHint: 'baccarat deluxe' },
  { id: 'baccarat-10', title: 'Golden Baccarat', category: 'BACCARAT', imageUrl: 'https://picsum.photos/seed/baccarat10/400/300', imageHint: 'baccarat gold' },
  // Sicbo
  { id: 'sicbo-1', title: 'Sic-Bo', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice1/400/300', imageHint: 'dice craps' },
  { id: 'sicbo-2', title: 'Super Sic Bo', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice2/400/300', imageHint: 'dice game' },
  { id: 'sicbo-3', title: 'Live Sic Bo', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice3/400/300', imageHint: 'live dice' },
  { id: 'sicbo-4', title: 'Virtual Sic Bo', category: 'SICBO', virtual: true, imageUrl: 'https://picsum.photos/seed/dice4/400/300', imageHint: 'virtual dice' },
  { id: 'sicbo-5', title: 'Sic Bo Deluxe', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice5/400/300', imageHint: 'deluxe dice' },
  { id: 'sicbo-6', title: 'Ultimate Sic Bo', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice6/400/300', imageHint: 'ultimate dice' },
  { id: 'sicbo-7', title: 'Sic Bo Dragons', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice7/400/300', imageHint: 'dragon dice' },
  { id: 'sicbo-8', title: 'Classic Sic Bo', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice8/400/300', imageHint: 'classic dice' },
  { id: 'sicbo-9', title: 'Mega Sic Bo', category: 'SICBO', virtual: true, imageUrl: 'https://picsum.photos/seed/dice9/400/300', imageHint: 'mega dice' },
  { id: 'sicbo-10', title: 'Speed Sic Bo', category: 'SICBO', imageUrl: 'https://picsum.photos/seed/dice10/400/300', imageHint: 'speed dice' },
  // Roulette
  { id: 'roulette-1', title: 'Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette1/400/300', imageHint: 'roulette wheel' },
  { id: 'roulette-2', title: 'American Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette2/400/300', imageHint: 'american roulette' },
  { id: 'roulette-3', title: 'European Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette3/400/300', imageHint: 'european roulette' },
  { id: 'roulette-4', title: 'French Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette4/400/300', imageHint: 'french roulette' },
  { id: 'roulette-5', title: 'Live Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette5/400/300', imageHint: 'live roulette' },
  { id: 'roulette-6', title: 'Speed Roulette', category: 'ROULETTE', virtual: true, imageUrl: 'https://picsum.photos/seed/roulette6/400/300', imageHint: 'speed roulette' },
  { id: 'roulette-7', title: 'Lightning Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette7/400/300', imageHint: 'lightning roulette' },
  { id: 'roulette-8', title: 'VIP Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette8/400/300', imageHint: 'vip roulette' },
  { id: 'roulette-9', title: 'Double Ball Roulette', category: 'ROULETTE', imageUrl: 'https://picsum.photos/seed/roulette9/400/300', imageHint: 'double ball' },
  { id: 'roulette-10', title: 'Immersive Roulette', category: 'ROULETTE', virtual: true, imageUrl: 'https://picsum.photos/seed/roulette10/400/300', imageHint: 'immersive roulette' },
  // Poker
  { id: 'poker-1', title: 'Casino Hold\'em', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker1/400/300', imageHint: 'poker chips' },
  { id: 'poker-2', title: 'Texas Hold\'em', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker2/400/300', imageHint: 'texas holdem' },
  { id: 'poker-3', title: 'Three Card Poker', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker3/400/300', imageHint: 'playing cards' },
  { id: 'poker-4', title: 'Caribbean Stud', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker4/400/300', imageHint: 'caribbean poker' },
  { id: 'poker-5', title: 'Video Poker', category: 'POKER', virtual: true, imageUrl: 'https://picsum.photos/seed/poker5/400/300', imageHint: 'video poker' },
  { id: 'poker-6', title: 'Pai Gow Poker', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker6/400/300', imageHint: 'pai gow' },
  { id: 'poker-7', title: 'Live Poker', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker7/400/300', imageHint: 'live poker' },
  { id: 'poker-8', title: 'Omaha Poker', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker8/400/300', imageHint: 'omaha poker' },
  { id: 'poker-9', title: 'Joker Poker', category: 'POKER', virtual: true, imageUrl: 'https://picsum.photos/seed/poker9/400/300', imageHint: 'joker poker' },
  { id: 'poker-10', title: 'Ultimate Texas Hold\'em', category: 'POKER', imageUrl: 'https://picsum.photos/seed/poker10/400/300', imageHint: 'ultimate poker' },
  // Lucky7
  { id: 'lucky7-1', title: 'Lucky 7', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven1/400/300', imageHint: 'slot machine' },
  { id: 'lucky7-2', title: 'Lucky 7 Live', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven2/400/300', imageHint: 'live lucky' },
  { id: 'lucky7-3', title: 'Super Lucky 7', category: 'LUCKY7', virtual: true, imageUrl: 'https://picsum.photos/seed/luckyseven3/400/300', imageHint: 'super lucky' },
  { id: 'lucky7-4', title: 'Virtual Lucky 7', category: 'LUCKY7', virtual: true, imageUrl: 'https://picsum.photos/seed/luckyseven4/400/300', imageHint: 'virtual lucky' },
  { id: 'lucky7-5', title: 'Lucky 7 Jackpot', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven5/400/300', imageHint: 'lucky jackpot' },
  { id: 'lucky7-6', title: 'Lucky 7s', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven6/400/300', imageHint: 'lucky numbers' },
  { id: 'lucky7-7', title: 'Golden Lucky 7', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven7/400/300', imageHint: 'golden lucky' },
  { id: 'lucky7-8', title: 'Lucky 7 Deluxe', category: 'LUCKY7', virtual: true, imageUrl: 'https://picsum.photos/seed/luckyseven8/400/300', imageHint: 'deluxe lucky' },
  { id: 'lucky7-9', title: 'Speed Lucky 7', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven9/400/300', imageHint: 'speed lucky' },
  { id: 'lucky7-10', title: 'Mega Lucky 7', category: 'LUCKY7', imageUrl: 'https://picsum.photos/seed/luckyseven10/400/300', imageHint: 'mega lucky' },
  // Andarbahar
  { id: 'andarbahar-1', title: 'Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard1/400/300', imageHint: 'indian cards' },
  { id: 'andarbahar-2', title: 'Live Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard2/400/300', imageHint: 'live cards' },
  { id: 'andarbahar-3', title: 'Speed Andar Bahar', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://picsum.photos/seed/indiancard3/400/300', imageHint: 'virtual cards' },
  { id: 'andarbahar-4', title: 'No Commission Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard4/400/300', imageHint: 'no commission cards' },
  { id: 'andarbahar-5', title: 'Andar Bahar Pro', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard5/400/300', imageHint: 'pro cards' },
  { id: 'andarbahar-6', title: 'Andar Bahar Classic', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard6/400/300', imageHint: 'classic cards' },
  { id: 'andarbahar-7', title: 'VIP Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard7/400/300', imageHint: 'vip cards' },
  { id: 'andarbahar-8', title: 'Andar Bahar Gold', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://picsum.photos/seed/indiancard8/400/300', imageHint: 'gold cards' },
  { id: 'andarbahar-9', title: 'Andar Bahar Supreme', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard9/400/300', imageHint: 'supreme cards' },
  { id: 'andarbahar-10', title: 'Andar Bahar Deluxe', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard10/400/300', imageHint: 'deluxe cards' },
  // Teenpatti
  { id: 'teenpatti-1', title: 'Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti1/400/300', imageHint: 'teen patti' },
  { id: 'teenpatti-2', title: 'Live Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti2/400/300', imageHint: 'live teen' },
  { id: 'teenpatti-3', title: '20-20 Teen Patti', category: 'TEENPATTI', virtual: true, imageUrl: 'https://picsum.photos/seed/teenpatti3/400/300', imageHint: '20 20 teen' },
  { id: 'teenpatti-4', title: 'Teen Patti Pro', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti4/400/300', imageHint: 'pro teen' },
  { id: 'teenpatti-5', title: 'One Day Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti5/400/300', imageHint: 'one day' },
  { id: 'teenpatti-6', title: 'Bet on Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti6/400/300', imageHint: 'bet on' },
  { id: 'teenpatti-7', title: 'Teen Patti Face Off', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti7/400/300', imageHint: 'face off' },
  { id: 'teenpatti-8', title: 'Open Teen Patti', category: 'TEENPATTI', virtual: true, imageUrl: 'https://picsum.photos/seed/teenpatti8/400/300', imageHint: 'open teen' },
  { id: 'teenpatti-9', title: 'Teen Patti Saloon', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti9/400/300', imageHint: 'saloon teen' },
  { id: 'teenpatti-10', title: 'Teen Patti Deluxe', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/teenpatti10/400/300', imageHint: 'deluxe teen' },
  // 32Cards
  { id: '32cards-1', title: '32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cards1/400/300', imageHint: 'cards game' },
  { id: '32cards-2', title: 'Live 32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cards2/400/300', imageHint: 'live cards' },
  { id: '32cards-3', title: 'Virtual 32 Cards', category: '32CARDS', virtual: true, imageUrl: 'https://picsum.photos/seed/32cards3/400/300', imageHint: 'virtual cards' },
  { id: '32cards-4', title: '32 Cards Pro', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cards4/400/300', imageHint: 'pro cards' },
  { id: '32cards-5', title: '32 Cards Supreme', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cards5/400/300', imageHint: 'supreme cards' },
  // Others
  { id: 'others-1', title: 'Hi-Lo', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/others1/400/300', imageHint: 'high low' },
  { id: 'others-2', title: 'Dream Catcher', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/others2/400/300', imageHint: 'dream catcher' },
  { id: 'others-3', title: 'Monopoly Live', category: 'OTHERS', virtual: true, imageUrl: 'https://picsum.photos/seed/others3/400/300', imageHint: 'monopoly live' },
  { id: 'others-4', title: 'Crazy Time', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/others4/400/300', imageHint: 'crazy time' },
  { id: 'others-5', title: 'Deal or No Deal', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/others5/400/300', imageHint: 'deal nodeal' },
  // Lottery
  { id: 'lottery-1', title: 'Lottery', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lottery1/400/300', imageHint: 'lottery balls' },
  { id: 'lottery-2', title: 'Live Lottery', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lottery2/400/300', imageHint: 'live lottery' },
  { id: 'lottery-3', title: 'Speed Lottery', category: 'LOTTERY', virtual: true, imageUrl: 'https://picsum.photos/seed/lottery3/400/300', imageHint: 'speed lottery' },
  { id: 'lottery-4', title: 'Keno', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lottery4/400/300', imageHint: 'keno game' },
  { id: 'lottery-5', title: 'Bingo', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lottery5/400/300', imageHint: 'bingo game' },
];

const CasinoPage = () => {
  const [activeCategory, setActiveCategory] = useState('DRAGON TIGER');
  const [activeFilter, setActiveFilter] = useState('ALL'); // ALL, LIVE, VIRTUAL
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const filteredGames = casinoGames
    .filter(game => game.category === activeCategory)
    .filter(game => {
      if (activeFilter === 'LIVE') return !game.virtual;
      if (activeFilter === 'VIRTUAL') return game.virtual;
      return true;
    });

  const scroll = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };


  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <div className="space-y-4">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {carouselImages.map(image => (
              <CarouselItem key={image.id}>
                <div className="relative aspect-[5/2] w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover rounded-md"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-black/50 text-white border-none hover:bg-black/70" />
          <CarouselNext className="right-2 bg-black/50 text-white border-none hover:bg-black/70" />
        </Carousel>

        <div className="bg-card border rounded-md">
          <div className="relative p-2 border-b flex items-center bg-slate-800">
             <Button
              variant="ghost"
              size="icon"
              className="absolute left-0 z-10 h-full rounded-none bg-slate-800 hover:bg-slate-700"
              onClick={() => scroll('left')}
            >
              {'<'}
            </Button>
            <div ref={categoryScrollRef} className="flex-grow overflow-x-auto hide-scrollbar px-10">
                <div className="flex items-center gap-4 whitespace-nowrap">
                {casinoCategories.map(category => (
                  <Button
                    key={category.name}
                    variant="ghost"
                    className={`flex items-center gap-2 p-2 h-auto hover:bg-slate-700 ${
                      activeCategory === category.name ? 'border-b-2 border-red-500 rounded-none' : ''
                    }`}
                    onClick={() => setActiveCategory(category.name)}
                  >
                    <Image src={category.icon} alt={category.name} width={24} height={24} className="filter invert" />
                    <span className="text-white text-xs font-bold">{category.name}</span>
                  </Button>
                ))}
              </div>
            </div>
             <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 z-10 h-full rounded-none bg-slate-800 hover:bg-slate-700"
              onClick={() => scroll('right')}
            >
              {'>'}
            </Button>
          </div>
          <div className="p-2 border-b flex justify-end items-center gap-2 bg-slate-800 text-white">
            <Button
              variant={activeFilter === 'ALL' ? 'destructive' : 'outline'}
              size="sm"
              className="h-6 px-3 text-xs"
              onClick={() => setActiveFilter('ALL')}
            >
              All
            </Button>
            <Button
              variant={activeFilter === 'LIVE' ? 'destructive' : 'outline'}
              size="sm"
              className="h-6 px-3 text-xs"
              onClick={() => setActiveFilter('LIVE')}
            >
              Live
            </Button>
            <Button
              variant={activeFilter === 'VIRTUAL' ? 'destructive' : 'outline'}
              size="sm"
              className="h-6 px-3 text-xs"
              onClick={() => setActiveFilter('VIRTUAL')}
            >
              Virtual
            </Button>
          </div>

          <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredGames.map(game => (
              <Card key={game.id} className="overflow-hidden border-none rounded-md group bg-card shadow-lg">
                 <CardContent className="p-0">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={game.imageUrl}
                      alt={game.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={game.imageHint}
                    />
                    {game.virtual && (
                      <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                        VIRTUAL
                      </div>
                    )}
                  </div>
                  <div className="p-2 text-center bg-slate-900">
                    <p className="text-sm font-semibold text-white truncate">{game.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredGames.length === 0 && (
                <div className="col-span-full text-center py-10">
                    <p className="text-muted-foreground">No games available in this category.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CasinoPage;
