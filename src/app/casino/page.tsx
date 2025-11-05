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
  { id: 'dt-1', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-1.png?alt=media&token=c6c5b965-38e9-4e78-8d26-258055a4c5f5', imageHint: 'dragon tiger game' },
  { id: 'dt-2', title: 'DRAGON TIGER LION', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-lion.png?alt=media&token=242232bb-92d6-444f-8367-1725b77c5c2a', imageHint: 'dragon lion game' },
  { id: 'dt-3', title: '1 DAY DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/1-day-dragon-tiger.png?alt=media&token=681f251c-81b4-4b51-9e5c-0c1a84f378a9', imageHint: 'dragon tiger one day' },
  { id: 'dt-4', title: 'DRAGON TIGER 2', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-2.png?alt=media&token=246a4823-6447-494b-9a99-9602e1b1d0a5', imageHint: 'dragon tiger two' },
  { id: 'dt-5', title: 'VR 20-20 DTL', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/vr-20-20-dtl.png?alt=media&token=54e7d174-273c-411a-ac89-32d1844b245a', imageHint: 'virtual dtl' },
  { id: 'dt-6', title: 'VR DRAGON TIGER', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/vr-dragon-tiger.png?alt=media&token=a8698547-4343-4e4b-84a1-03299775084a', imageHint: 'virtual dragon tiger' },
  { id: 'dt-7', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-excite.png?alt=media&token=b7e2898c-8433-4f9e-8c34-7a911e3b5e4c', imageHint: 'dragon tiger excite' },
  { id: 'dt-8', title: 'DRAGON TIGER LION', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-lion-excite.png?alt=media&token=1e1b1d3d-0d19-4b68-8092-1279a01235b9', imageHint: 'dragon tiger lion excite' },
  { id: 'dt-9', title: 'DRAGON TIGER ONE DAY', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/1-day-dragon-tiger-excite.png?alt=media&token=e937d7a4-06d9-4b2e-9d29-0639912061de', imageHint: 'one day dragon tiger' },
  { id: 'dt-10', title: 'DRAGON TIGER 2', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-2-excite.png?alt=media&token=072b217a-2453-480c-a9f8-13d806a6c4b2', imageHint: 'dragon tiger 2 excite' },
  { id: 'dt-11', title: 'LIGHTNING DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/lightning-dragon-tiger.png?alt=media&token=c0cb8d23-2895-4b0d-b45e-04f7620e4881', imageHint: 'lightning dragon tiger' },
  { id: 'dt-12', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-live.png?alt=media&token=d55f9c5d-0056-4c4f-9477-941c42f0260c', imageHint: 'dragon tiger live' },
  { id: 'dt-13', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-text.png?alt=media&token=14f7d431-72f3-4d7a-85b3-3a6f1d93282a', imageHint: 'dragon tiger text' },
  { id: 'dt-14', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragon-tiger-asia.png?alt=media&token=42d1033c-35d1-4d37-880c-80a5857e3352', imageHint: 'dragon tiger asia' },
  { id: 'dt-15', title: 'DRAGONS', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/dragons-game.png?alt=media&token=6f562725-7096-419b-81d3-6e3e5585f67a', imageHint: 'dragons game' },
  { id: 'dt-16', title: 'IMPERIAL', category: 'DRAGON TIGER', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/app-prototyper.appspot.com/o/imperial-game.png?alt=media&token=a7226154-1596-43f1-9457-3a1e9447385a', imageHint: 'imperial game' },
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
  { id: 'andarbahar-3', title: 'Speed Andar Bahar', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://picsum.photos/seed/indiancard3/400/300', imageHint: 'speed cards' },
  { id: 'andarbahar-4', title: 'Virtual Andar Bahar', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://picsum.photos/seed/indiancard4/400/300', imageHint: 'virtual cards' },
  { id: 'andarbahar-5', title: 'Andar Bahar Pro', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard5/400/300', imageHint: 'pro cards' },
  { id: 'andarbahar-6', title: 'Ultimate Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard6/400/300', imageHint: 'ultimate cards' },
  { id: 'andarbahar-7', title: 'Andar Bahar Gold', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard7/400/300', imageHint: 'gold cards' },
  { id: 'andarbahar-8', title: 'Andar Bahar VIP', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard8/400/300', imageHint: 'vip cards' },
  { id: 'andarbahar-9', title: 'Classic Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://picsum.photos/seed/indiancard9/400/300', imageHint: 'classic cards' },
  { id: 'andarbahar-10', title: 'Mega Andar Bahar', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://picsum.photos/seed/indiancard10/400/300', imageHint: 'mega cards' },
  // Teenpatti
  { id: 'teenpatti-1', title: 'Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard1/400/300', imageHint: 'indian poker' },
  { id: 'teenpatti-2', title: 'Live Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard2/400/300', imageHint: 'live cards' },
  { id: 'teenpatti-3', title: 'One Day Teen Patti', category: 'TEENPATTI', virtual: true, imageUrl: 'https://picsum.photos/seed/patticard3/400/300', imageHint: 'day cards' },
  { id: 'teenpatti-4', title: '20-20 Teen Patti', category: 'TEENPATTI', virtual: true, imageUrl: 'https://picsum.photos/seed/patticard4/400/300', imageHint: '2020 cards' },
  { id: 'teenpatti-5', title: 'Bet on Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard5/400/300', imageHint: 'bet cards' },
  { id: 'teenpatti-6', title: 'Muflis Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard6/400/300', imageHint: 'muflis cards' },
  { id: 'teenpatti-7', title: 'AK47 Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard7/400/300', imageHint: 'ak47 cards' },
  { id: 'teenpatti-8', title: 'Teen Patti Pro', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard8/400/300', imageHint: 'pro cards' },
  { id: 'teenpatti-9', title: 'Royal Teen Patti', category: 'TEENPATTI', imageUrl: 'https://picsum.photos/seed/patticard9/400/300', imageHint: 'royal cards' },
  { id: 'teenpatti-10', title: 'Ultimate Teen Patti', category: 'TEENPATTI', virtual: true, imageUrl: 'https://picsum.photos/seed/patticard10/400/300', imageHint: 'ultimate cards' },
  // 32Cards
  { id: '32cards-1', title: '32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame1/400/300', imageHint: 'betting cards' },
  { id: '32cards-2', title: 'Live 32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame2/400/300', imageHint: 'live cards' },
  { id: '32cards-3', title: 'Virtual 32 Cards', category: '32CARDS', virtual: true, imageUrl: 'https://picsum.photos/seed/32cardgame3/400/300', imageHint: 'virtual cards' },
  { id: '32cards-4', title: '32 Cards Deluxe', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame4/400/300', imageHint: 'deluxe cards' },
  { id: '32cards-5', title: 'Speed 32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame5/400/300', imageHint: 'speed cards' },
  { id: '32cards-6', title: '32 Cards Pro', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame6/400/300', imageHint: 'pro cards' },
  { id: '32cards-7', title: 'Golden 32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame7/400/300', imageHint: 'golden cards' },
  { id: '32cards-8', title: 'Mega 32 Cards', category: '32CARDS', virtual: true, imageUrl: 'https://picsum.photos/seed/32cardgame8/400/300', imageHint: 'mega cards' },
  { id: '32cards-9', title: 'Ultimate 32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame9/400/300', imageHint: 'ultimate cards' },
  { id: '32cards-10', title: 'Classic 32 Cards', category: '32CARDS', imageUrl: 'https://picsum.photos/seed/32cardgame10/400/300', imageHint: 'classic cards' },
  // Others
  { id: 'others-1', title: 'Hi-Lo', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame1/400/300', imageHint: 'casino lights' },
  { id: 'others-2', title: 'Crazy Time', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame2/400/300', imageHint: 'game show' },
  { id: 'others-3', title: 'Monopoly Live', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame3/400/300', imageHint: 'board game' },
  { id: 'others-4', title: 'Deal or No Deal', category: 'OTHERS', virtual: true, imageUrl: 'https://picsum.photos/seed/othergame4/400/300', imageHint: 'show game' },
  { id: 'others-5', title: 'Dream Catcher', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame5/400/300', imageHint: 'wheel game' },
  { id: 'others-6', title: 'Football Studio', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame6/400/300', imageHint: 'football game' },
  { id: 'others-7', title: 'Gonzo\'s Treasure Hunt', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame7/400/300', imageHint: 'adventure game' },
  { id: 'others-8', title: 'Cash or Crash', category: 'OTHERS', virtual: true, imageUrl: 'https://picsum.photos/seed/othergame8/400/300', imageHint: 'crash game' },
  { id: 'others-9', title: 'Mega Ball', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame9/400/300', imageHint: 'ball game' },
  { id: 'others-10', title: 'Fan Tan', category: 'OTHERS', imageUrl: 'https://picsum.photos/seed/othergame10/400/300', imageHint: 'bead game' },
  // Lottery
  { id: 'lottery-1', title: 'Lottery', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame1/400/300', imageHint: 'lottery balls' },
  { id: 'lottery-2', title: 'Live Lottery', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame2/400/300', imageHint: 'live lottery' },
  { id: 'lottery-3', title: 'Virtual Lottery', category: 'LOTTERY', virtual: true, imageUrl: 'https://picsum.photos/seed/lotterygame3/400/300', imageHint: 'virtual lottery' },
  { id: 'lottery-4', title: 'Keno', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame4/400/300', imageHint: 'keno game' },
  { id: 'lottery-5', title: 'Bingo', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame5/400/300', imageHint: 'bingo game' },
  { id: 'lottery-6', title: 'Powerball', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame6/400/300', imageHint: 'powerball lottery' },
  { id: 'lottery-7', title: 'Mega Millions', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame7/400/300', imageHint: 'mega millions' },
  { id: 'lottery-8', title: 'Lottery Deluxe', category: 'LOTTERY', virtual: true, imageUrl: 'https://picsum.photos/seed/lotterygame8/400/300', imageHint: 'deluxe lottery' },
  { id: 'lottery-9', title: 'Speed Lottery', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame9/400/300', imageHint: 'speed lottery' },
  { id: 'lottery-10', title: 'Golden Lottery', category: 'LOTTERY', imageUrl: 'https://picsum.photos/seed/lotterygame10/400/300', imageHint: 'golden lottery' },
];

const CasinoPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );
  const [activeCategory, setActiveCategory] = useState('DRAGON TIGER');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredGames = casinoGames.filter(
    game => game.category === activeCategory
  );

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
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

        <div className="bg-slate-800 text-white p-2 text-sm font-bold">
          Int Casino
        </div>
        <div className="bg-slate-700 p-1 flex justify-between">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-8 h-8 bg-slate-800 border border-slate-600"></div>
          ))}
        </div>

        <div className="bg-card border rounded-md">
          <div className="flex items-center justify-between border-b p-1 bg-gray-800">
             <Button variant="ghost" size="icon" className="h-6 w-6 text-white" onClick={() => scroll('left')}>◀</Button>
            <div className="flex-grow overflow-hidden" ref={scrollContainerRef}>
                <div className="flex items-center justify-start gap-1 w-max">
                {casinoCategories.map(category => (
                    <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    className={`flex flex-col items-center justify-center p-2 rounded-md w-24 h-20 text-xs font-bold transition-colors flex-shrink-0 ${
                        activeCategory === category.name
                        ? 'bg-slate-600 text-white'
                        : 'bg-transparent text-gray-400 hover:bg-slate-700'
                    }`}
                    >
                    <div className="w-8 h-8 relative mb-1">
                      <Image src={category.icon} alt={category.name} fill className="object-contain" />
                    </div>
                    <span className="text-center">{category.name}</span>
                    </button>
                ))}
                </div>
            </div>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-white" onClick={() => scroll('right')}>▶</Button>
          </div>

          <div className="p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 bg-gray-900">
            {filteredGames.map(game => (
              <Card key={game.id} className="overflow-hidden border-gray-700 rounded-md group bg-transparent">
                <CardContent className="p-0 relative">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={game.imageUrl}
                      alt={game.title}
                      fill
                      className="object-cover"
                      data-ai-hint={game.imageHint}
                    />
                    {game.virtual && <span className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-sm font-bold">VIRTUAL</span>}
                  </div>
                  <div className="bg-slate-900/80 p-2 text-center">
                     <p className="text-sm font-bold text-white uppercase">{game.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CasinoPage;
