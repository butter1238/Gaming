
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
    { name: 'CRICKETWAR', icon: '/icons/cricketwar.svg' },
    { name: 'HI LOW', icon: '/icons/hilow.svg' },
    { name: 'SLOTS', icon: '/icons/slots.svg' },
    { name: 'AVIATOR', icon: '/icons/aviator.svg' },
    { name: 'COLOR PREDICTION', icon: '/icons/color-prediction.svg' },
    { name: 'CHICKEN GAMES', icon: '/icons/chicken-games.svg' },
    { name: 'FUN GAMES', icon: '/icons/fun-games.svg' },
    { name: 'CRASH', icon: '/icons/crash.svg' },
    { name: 'MINES', icon: '/icons/mines.svg' },
    { name: 'LIVE GAME SHOW', icon: '/icons/live-game-show.svg' },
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
  { id: 'dt-1', title: 'Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/mac88/dt_mac88.webp', imageHint: 'dragon tiger card game' },
  { id: 'dt-2', title: 'Dragon Tiger Lion', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/mac88/dtl_20_20.webp', imageHint: 'dragon tiger lion game' },
  { id: 'dt-3', title: 'Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/mac88/dt_1day.webp', imageHint: '1day dragon tiger' },
  { id: 'dt-4', title: 'Dragon Tiger 2', category: 'DRAGON TIGER', imageUrl: 'https://tezcdn.io/casino/mac88-500*299/blue/dt2.webp', imageHint: 'dragon tiger 2 game' },
  { id: 'dt-5', title: '20-20 DTL', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_2020_dtl.webp', imageHint: 'virtual dtl game' },
  { id: 'dt-6', title: 'Dragon Tiger', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_dragontiger.webp', imageHint: 'virtual dragon tiger' },
  { id: 'dt-7', title: 'Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/dt.webp', imageHint: 'dragon tiger excite' },
  { id: 'dt-8', title: 'Dragon Tiger Lion', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/dtl.webp', imageHint: 'dragon tiger lion excite' },
  { id: 'dt-9', title: 'Dragon Tiger One Day', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/dt1d.webp', imageHint: 'betting game' },
  { id: 'dt-10', title: 'Dragon Tiger 2', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/dt2.webp', imageHint: 'poker game' },
  { id: 'dt-11', title: 'Lightning Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/dc/lightning_dragon_tiger.webp', imageHint: 'electric casino' },
  { id: 'dt-12', title: 'Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamcasino.live/evo_dragontiger.webp', imageHint: 'live casino' },
  { id: 'dt-13', title: 'First Person Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamcasino.live/evo_firstpersondragontiger.webp', imageHint: 'neon casino' },
  { id: 'dt-14', title: 'Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamcasino.live/ezugi/ezg_dragontiger.webp', imageHint: 'asian betting' },
  { id: 'dt-15', title: 'Dragon Tiger Da Sorte', category: 'DRAGON TIGER', imageUrl: 'https://cdn.dreamdelhi.com/ezugi/dt_da_sorte.webp', imageHint: 'fantasy casino' },
  { id: 'dt-16', title: 'Dragon Tiger', category: 'DRAGON TIGER', imageUrl: 'https://tezcdn.io/thumbs/vivo_281.png', imageHint: 'royal flush' },
  // Baccarat
  { id: 'baccarat-1', title: 'Baccarat', category: 'BACCARAT', imageUrl: 'https://cdn.dreamdelhi.com/mac88/baccarat_mac88.webp', imageHint: 'baccarat casino' },
  { id: 'baccarat-2', title: 'Baccarat 2', category: 'BACCARAT', imageUrl: 'https://cdn.dreamdelhi.com/mac88/29b.webp', imageHint: 'baccarat table' },
  { id: 'baccarat-3', title: 'Live Baccarat', category: 'BACCARAT', imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_29b.webp', imageHint: 'baccarat live' },
  { id: 'baccarat-4', title: 'Speed Baccarat', category: 'BACCARAT', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/baccarat.webp', imageHint: 'baccarat speed' },
  { id: 'baccarat-5', title: 'No Commission Baccarat', category: 'BACCARAT', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/macexcite/29b.webp', imageHint: 'baccarat game' },
  { id: 'baccarat-6', title: 'Baccarat Squeeze', category: 'BACCARAT', imageUrl: 'https://cdn.dreamdelhi.com/dc/hindi_speed_baccarat.webp', imageHint: 'baccarat squeeze' },
  { id: 'baccarat-7', title: 'VIP Baccarat', category: 'BACCARAT', imageUrl: 'https://cdn.dreamdelhi.com/dc/evo_hindi_speed_baccarat_b.webp', imageHint: 'baccarat vip' },
  { id: 'baccarat-8', title: 'Mini Baccarat', category: 'BACCARAT', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/evolution/always8baccarat.png', imageHint: 'baccarat mini' },
  { id: 'baccarat-9', title: 'Baccarat Deluxe', category: 'BACCARAT', imageUrl: 'https://cdn.dreamcasino.live/evo_prosperity_tree_baccarat/thumb.webp', imageHint: 'baccarat deluxe' },
  { id: 'baccarat-10', title: 'Golden Baccarat', category: 'BACCARAT', imageUrl: 'https://cdn.dreamcasino.live/evo_xxxtreme_lightning_baccarat/thumb.webp', imageHint: 'baccarat gold' },
  // Sicbo
  { id: 'sicbo-1', title: 'Sic-Bo', category: 'SICBO', imageUrl: 'https://cdn.dreamdelhi.com/mac88/sicbo_mac88.webp', imageHint: 'dice craps' },
  { id: 'sicbo-2', title: 'Super Sic Bo', category: 'SICBO', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/sb.webp', imageHint: 'dice game' },
  { id: 'sicbo-3', title: 'Live Sic Bo', category: 'SICBO', imageUrl: 'https://cdn.dreamcasino.live/ezugi/sicbo-thumbnail.webp', imageHint: 'live dice' },
  { id: 'sicbo-4', title: 'Virtual Sic Bo', category: 'SICBO', virtual: true, imageUrl: 'https://cdn.dreamcasino.live/jili/Jili_Dice.webp', imageHint: 'virtual dice' },
  { id: 'sicbo-5', title: 'Sic Bo Deluxe', category: 'SICBO', imageUrl: 'https://cdn.dreamcasino.live/kingmaker/sicbo.webp', imageHint: 'deluxe dice' },
  { id: 'sicbo-6', title: 'Ultimate Sic Bo', category: 'SICBO', imageUrl: 'https://cdn.dreamdelhi.com/awc/extra_sicbo.webp', imageHint: 'ultimate dice' },
  { id: 'sicbo-7', title: 'Sic Bo Dragons', category: 'SICBO', imageUrl: 'https://cdn.dreamdelhi.com/dream/crd_sicboaaurum.png', imageHint: 'dragon dice' },
  { id: 'sicbo-8', title: 'Classic Sic Bo', category: 'SICBO', imageUrl: 'https://cdn.dreamdelhi.com/dream/crd_sicboaaurum.png', imageHint: 'classic dice' },
  { id: 'sicbo-9', title: 'Mega Sic Bo', category: 'SICBO', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/sicbo_mac88.webp', imageHint: 'mega dice' },
  { id: 'sicbo-10', title: 'Speed Sic Bo', category: 'SICBO', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/sb.webp', imageHint: 'speed dice' },
  // Roulette
  { id: 'roulette-1', title: 'Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/mac88/roulette_mac88.webp', imageHint: 'roulette wheel' },
  { id: 'roulette-2', title: 'American Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/mac88/turbo_roulette.webp', imageHint: 'american roulette' },
  { id: 'roulette-3', title: 'European Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/mac88/auto_roulette.webp', imageHint: 'european roulette' },
  { id: 'roulette-4', title: 'French Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_roulette.webp', imageHint: 'french roulette' },
  { id: 'roulette-5', title: 'Live Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/creed/swift_roulette.webp', imageHint: 'live roulette' },
  { id: 'roulette-6', title: 'Speed Roulette', category: 'ROULETTE', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/macexcite/roulette.webp', imageHint: 'speed roulette' },
  { id: 'roulette-7', title: 'Lightning Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/speed_auto_roulette.webp', imageHint: 'lightning roulette' },
  { id: 'roulette-8', title: 'VIP Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamdelhi.com/dc/lightning_roulette_thumbnail.webp', imageHint: 'vip roulette' },
  { id: 'roulette-9', title: 'Double Ball Roulette', category: 'ROULETTE', imageUrl: 'https://cdn.dreamcasino.live/evo_liveroulette.webp', imageHint: 'double ball' },
  { id: 'roulette-10', title: 'Immersive Roulette', category: 'ROULETTE', virtual: true, imageUrl: 'https://cdn.dreamcasino.live/evo_liveimmersiveroulette.webp', imageHint: 'immersive roulette' },  
  // Poker
  { id: 'poker-1', title: '20-20 Poker', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/mac88/20_20_poker.webp', imageHint: 'poker chips' },
  { id: 'poker-2', title: 'Poker 1 Day', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/mac88/poker_1_day.webp', imageHint: 'texas holdem' },
  { id: 'poker-3', title: '6 Player Poker', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/mac88/6pp.webp', imageHint: 'playing cards' },
  { id: 'poker-4', title: 'Virtual Poker', category: 'POKER', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_poker.webp', imageHint: 'caribbean poker' },
  { id: 'poker-5', title: '20-20 Poker Excite', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/2020poker.webp', imageHint: 'video poker' },
  { id: 'poker-6', title: '1 Day Poker Excite', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/1dpoker.webp', imageHint: 'pai gow' },
  { id: 'poker-7', title: '6 Player Poker Excite', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/6pp.webp', imageHint: 'live poker' },
  { id: 'poker-8', title: 'Casino Hold\'em', category: 'POKER', imageUrl: 'https://cdn.dreamcasino.live/ezugi/ezg_casinoholdem.webp', imageHint: 'omaha poker' },
  { id: 'poker-9', title: 'Joker Poker', category: 'POKER', virtual: true, imageUrl: 'https://cdn.dreamcasino.live/jili/Jili_Poker_King.webp', imageHint: 'joker poker' },
  { id: 'poker-10', title: 'Russian Poker', category: 'POKER', imageUrl: 'https://cdn.dreamdelhi.com/dream/crd_russianpokera.png', imageHint: 'ultimate poker' },
  // Lucky7
  { id: 'lucky7-1', title: 'Lucky 7', category: 'LUCKY7', imageUrl: 'https://cdn.dreamdelhi.com/mac88/lucky_7.webp', imageHint: 'slot machine' },
  { id: 'lucky7-2', title: 'Lucky 5', category: 'LUCKY7', imageUrl: 'https://cdn.dreamdelhi.com/mac88/lucky5.webp', imageHint: 'live lucky' },
  { id: 'lucky7-3', title: 'Virtual Lucky 7', category: 'LUCKY7', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_lucky7.webp', imageHint: 'super lucky' },
  { id: 'lucky7-4', title: 'Virtual Lucky 5', category: 'LUCKY7', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vlucky5.webp', imageHint: 'virtual lucky' },
  { id: 'lucky7-5', title: 'Lucky 15', category: 'LUCKY7', imageUrl: 'https://cdn.mac88.com/mac88/lucky15.webp', imageHint: 'lucky jackpot' },
  { id: 'lucky7-6', title: 'Lucky 7 Excite', category: 'LUCKY7', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/l7.webp', imageHint: 'lucky numbers' },
  { id: 'lucky7-7', title: 'Lucky 5 Excite', category: 'LUCKY7', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/lucky5.webp', imageHint: 'golden lucky' },
  { id: 'lucky7-8', title: 'Lucky 7 Live', category: 'LUCKY7', virtual: true, imageUrl: 'https://cdn.dreamcasino.live/lucky7_228001.webp', imageHint: 'deluxe lucky' },
  { id: 'lucky7-9', title: 'Crazy 777', category: 'LUCKY7', imageUrl: 'https://cdn.dreamcasino.live/jili/Jili_Crazy_777.webp', imageHint: 'speed lucky' },
  { id: 'lucky7-10', title: '7 Up 7 Down', category: 'LUCKY7', imageUrl: 'https://cdn.dreamcasino.live/kingmaker/7up7down.webp', imageHint: 'mega lucky' },
  // Andarbahar
  { id: 'andarbahar-1', title: 'Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/ab_mac88.webp', imageHint: 'indian cards' },
  { id: 'andarbahar-2', title: 'Andar Bahar 50', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/50ab.webp', imageHint: 'live cards' },
  { id: 'andarbahar-3', title: 'Virtual Andar Bahar', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_ab.webp', imageHint: 'virtual cards' },
  { id: 'andarbahar-4', title: 'Andar Bahar Excite', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/ab.webp', imageHint: 'no commission cards' },
  { id: 'andarbahar-5', title: 'Andar Bahar 50 Excite', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/50ab.webp', imageHint: 'pro cards' },
  { id: 'andarbahar-6', title: 'Andar Bahar Live', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamcasino.live/ezugi/ezg_andarbahar.webp', imageHint: 'classic cards' },
  { id: 'andarbahar-7', title: 'OTT Andar Bahar', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamdelhi.com/awc/ott_ab.webp', imageHint: 'vip cards' },
  { id: 'andarbahar-8', title: 'OTT Andar Bahar Gold', category: 'ANDARBAHAR', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/awc/ott_ab_gold.webp', imageHint: 'gold cards' },
  { id: 'andarbahar-9', title: 'Andar Bahar Supreme', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamcasino.live/jili/Jili_iRich_Bingo.webp', imageHint: 'supreme cards' },
  { id: 'andarbahar-10', title: 'Andar Bahar Deluxe', category: 'ANDARBAHAR', imageUrl: 'https://cdn.dreamcasino.live/kingmaker/andarbahar.webp', imageHint: 'deluxe cards' },
  // Teenpatti
  { id: 'teenpatti-1', title: 'Teen Patti 1 Day', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/tp1d.webp', imageHint: 'teen patti' },
  { id: 'teenpatti-2', title: 'Teen Patti Test', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/teenpatti_test.webp', imageHint: 'live teen' },
  { id: 'teenpatti-3', title: '2 Cards Teen Patti', category: 'TEENPATTI', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/2_cards_teenpatti.webp', imageHint: '20 20 teen' },
  { id: 'teenpatti-4', title: 'Muflis Teen Patti', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/muflis_teenpati.webp', imageHint: 'pro teen' },
  { id: 'teenpatti-5', title: '20-20 Teen Patti', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/20_20_teenpatti.webp', imageHint: 'one day' },
  { id: 'teenpatti-6', title: '2 Card Teen Patti', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/2_card_tp.webp', imageHint: 'bet on' },
  { id: 'teenpatti-7', title: 'Open Teen Patti', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/open_teen_patti.webp', imageHint: 'face off' },
  { id: 'teenpatti-8', title: 'Instant Teen Patti', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/mtp.webp', imageHint: 'open teen' },
  { id: 'teenpatti-9', title: 'Muflis Teen Patti', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/mtp.webp', imageHint: 'saloon teen' },
  { id: 'teenpatti-10', title: 'Instant Teen Patti 2', category: 'TEENPATTI', imageUrl: 'https://cdn.dreamdelhi.com/mac88/itp.webp', imageHint: 'deluxe teen' },
  // 32Cards
  { id: '32cards-1', title: '32 Cards', category: '32CARDS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/32_cards.webp', imageHint: 'cards game' },
  { id: '32cards-2', title: 'Live 32 Cards', category: '32CARDS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_32cards.webp', imageHint: 'live cards' },
  { id: '32cards-3', title: 'Virtual 32 Cards', category: '32CARDS', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/macexcite/32c.webp', imageHint: 'virtual cards' },
  { id: '32cards-4', title: '32 Cards Pro', category: '32CARDS', imageUrl: 'https://cdn.dreamcasino.live/kingmaker/32cards.webp', imageHint: 'pro cards' },
  { id: '32cards-5', title: '32 Cards Supreme', category: '32CARDS', imageUrl: 'https://speedcdn.io/assets/thumbs/tri_32cardsa.webp', imageHint: 'supreme cards' },
  // OTHERS
  { id: 'others-1', title: 'Amar Akbar Anthony', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/amar_akbar_anthony.webp', imageHint: 'card game' },
  { id: 'others-2', title: '3 Card Judgement', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/3cj.webp', imageHint: 'card game' },
  { id: 'others-3', title: 'Queen', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/queen.webp', imageHint: 'card game' },
  { id: 'others-4', title: 'Race 20-20', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/race_20.webp', imageHint: 'racing game' },
  { id: 'others-5', title: 'Casino War', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/casino_war.webp', imageHint: 'card game' },
  { id: 'others-6', title: 'Worli Matka', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/worli_matka.webp', imageHint: 'number game' },
  { id: 'others-7', title: 'Trio', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/trio.webp', imageHint: 'card game' },
  { id: 'others-8', title: 'Bollywood Casino', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/bollywood_casino.webp', imageHint: 'casino game' },
  { id: 'others-9', title: '10 Ka Dum', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/10kadum.webp', imageHint: 'number game' },
  { id: 'others-10', title: '1 Card 20-20', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/1_card_20_20.webp', imageHint: 'card game' },
  { id: 'others-11', title: '1 Card 1 Day', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/1c1d.webp', imageHint: 'card game' },
  { id: 'others-12', title: 'Race 17', category: 'OTHERS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/race_17.webp', imageHint: 'racing game' },
  // Lottery
  { id: 'lottery-1', title: 'Lottery', category: 'LOTTERY', imageUrl: 'https://cdn.dreamdelhi.com/mac88/lottery.webp', imageHint: 'lottery balls' },
  { id: 'lottery-2', title: 'Live Lottery', category: 'LOTTERY', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/lottery.webp', imageHint: 'live lottery' },
  { id: 'lottery-3', title: 'Jhandi Munda', category: 'LOTTERY', virtual: true, imageUrl: 'https://cdn.dreamcasino.live/kingmaker/jhandimunda.webp', imageHint: 'speed lottery' },
  { id: 'lottery-4', title: 'Coin Toss', category: 'LOTTERY', imageUrl: 'https://cdn.dreamcasino.live/kingmaker/cointoss.webp', imageHint: 'keno game' },
  { id: 'lottery-5', title: 'Bingo', category: 'LOTTERY', imageUrl: 'https://cdn.dreamdelhi.com/eeai/109_zaTa9P.webp', imageHint: 'bingo game' },
  // CRICKETWAR
  { id: 'cricketwar-1', title: 'Super Over', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/super_over.webp', imageHint: 'cricket cards' },
  { id: 'cricketwar-2', title: '5 Five Cricket', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/5_five_cricket.webp', imageHint: 'cricket match' },
  { id: 'cricketwar-3', title: 'Cricket 20-20', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/cricket2020.webp', imageHint: 'cricket game' },
  { id: 'cricketwar-4', title: '10-10 Cricket', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/10_10_cricket.webp', imageHint: 't10 cricket' },
  { id: 'cricketwar-5', title: 'Super Over', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/so.webp', imageHint: 'cricket superover' },
  { id: 'cricketwar-6', title: 'Super Over Excite', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/so.webp', imageHint: 'cricket excite' },
  { id: 'cricketwar-7', title: '5c Excite', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/5c.webp', imageHint: 'cricket cards' },
  { id: 'cricketwar-8', title: 'Cricket Match Excite', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/cm.webp', imageHint: 'cricket match' },
  { id: 'cricketwar-9', title: '10c Excite', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/10c.webp', imageHint: 't10 cricket' },
  { id: 'cricketwar-10', title: 'Instant Super Over', category: 'CRICKETWAR', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/iso.webp', imageHint: 'instant cricket' },
  // HI LOW
  { id: 'hilow-1', title: 'High Low', category: 'HI LOW', imageUrl: 'https://cdn.dreamdelhi.com/mac88/high_low.webp', imageHint: 'high low cards' },
  { id: 'hilow-2', title: 'Virtual HiLo', category: 'HI LOW', virtual: true, imageUrl: 'https://cdn.dreamdelhi.com/mac88/vr_hilo.webp', imageHint: 'virtual high low' },
  { id: 'hilow-3', title: 'Monk88 HiLo', category: 'HI LOW', imageUrl: 'https://cdn.dreamdelhi.com/monk88/hilo.webp', imageHint: 'hilo game' },
  { id: 'hilow-4', title: 'HiLo Excite', category: 'HI LOW', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/hl.webp', imageHint: 'excite hilo' },
  { id: 'hilow-5', title: 'Thai Hi-Lo', category: 'HI LOW', imageUrl: 'https://cdn.dreamdelhi.com/awc/thl.webp', imageHint: 'thai hilo' },
  // SLOTS
  { id: 'slots-1', title: 'Packs', category: 'SLOTS', imageUrl: 'https://cdn.mac88.com/mac88/packs.webp', imageHint: 'slot machine' },
  { id: 'slots-2', title: 'Snakes', category: 'SLOTS', imageUrl: 'https://cdn.mac88.com/mac88/snakes.webp', imageHint: 'slot machine' },
  { id: 'slots-3', title: 'Dragon Tower', category: 'SLOTS', imageUrl: 'https://cdn.mac88.com/mac88/dragontower.webp', imageHint: 'slot machine' },
  { id: 'slots-4', title: 'Diamonds', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/monk88/diamonds.webp', imageHint: 'slot machine' },
  { id: 'slots-5', title: 'Dice', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/monk88/dice.webp', imageHint: 'slot machine' },
  { id: 'slots-6', title: 'Limbo', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/monk88/limbo.webp', imageHint: 'slot machine' },
  { id: 'slots-7', title: 'Plinko', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/monk88/plinko.webp', imageHint: 'slot machine' },
  { id: 'slots-8', title: 'Roulette', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/monk88/roulette.webp', imageHint: 'slot machine' },
  { id: 'slots-9', title: 'Twistx', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/twistx.webp', imageHint: 'slot machine' },
  { id: 'slots-10', title: 'RPS', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/rps.webp', imageHint: 'slot machine' },
  { id: 'slots-11', title: 'Catanza', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/turbo/catanza.webp', imageHint: 'slot machine' },
  { id: 'slots-12', title: 'Panda Bao', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/turbo/pandabao.webp', imageHint: 'slot machine' },
  { id: 'slots-13', title: 'RPS', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/mac88/rps.webp', imageHint: 'slot machine' },
  { id: 'slots-14', title: 'Catanza', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/turbo/catanza.webp', imageHint: 'slot machine' },
  { id: 'slots-15', title: 'Bayraktar', category: 'SLOTS', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_bayraktar.jpg', imageHint: 'slot machine' },
  // AVIATOR
  { id: 'aviator-1', title: 'Naughty Button', category: 'AVIATOR', imageUrl: 'https://cdn.mac88.com/mac88/naughtybutton.webp', imageHint: 'plane game' },
  { id: 'aviator-2', title: 'Crashman', category: 'AVIATOR', imageUrl: 'https://cdn.mac88.com/mac88/crashman.webp', imageHint: 'plane game' },
  { id: 'aviator-3', title: 'Plane Crash', category: 'AVIATOR', imageUrl: 'https://cdn.mac88.com/mac88/planecrash.webp', imageHint: 'plane game' },
  { id: 'aviator-4', title: 'Aviator X2', category: 'AVIATOR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/aviatorx2.webp', imageHint: 'plane game' },
  { id: 'aviator-5', title: 'JetX', category: 'AVIATOR', imageUrl: 'https://cdn.dreamdelhi.com/mac88/jetxt.webp', imageHint: 'plane game' },
  { id: 'aviator-6', title: 'Skyfall', category: 'AVIATOR', imageUrl: 'https://cdn.mac88.com/mac88/skyfall.webp', imageHint: 'plane game' },
  { id: 'aviator-7', title: 'SBE Aviator', category: 'AVIATOR', imageUrl: 'https://cdn.hub88.io/spribe/sbe_aviator1.jpg', imageHint: 'plane game' },
  { id: 'aviator-8', title: 'Crash X Football', category: 'AVIATOR', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_crashxfootballeditionpng.png', imageHint: 'plane game' },
  { id: 'aviator-9', title: 'Aero', category: 'AVIATOR', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_aero.jpg', imageHint: 'plane game' },
  { id: 'aviator-10', title: 'Monk88 Aviator', category: 'AVIATOR', imageUrl: 'https://cdn.dreamdelhi.com/monk88/aviator.webp', imageHint: 'plane game' },
  { id: 'aviator-11', title: 'Aviabet', category: 'AVIATOR', imageUrl: 'https://cdn.dreamdelhi.com/pascal/pascal_aviabet.webp', imageHint: 'plane game' },
  { id: 'aviator-12', title: 'Pilot Cup', category: 'AVIATOR', imageUrl: 'https://cdn.hub88.io/gamzix/gmx_pilotcup.jpg', imageHint: 'plane game' },
  { id: 'aviator-13', title: 'Pilot', category: 'AVIATOR', imageUrl: 'https://cdn.hub88.io/gamzix/gmx_pilot.jpg', imageHint: 'plane game' },
  // COLOR PREDICTION
  { id: 'color-prediction-1', title: 'Color Game', category: 'COLOR PREDICTION', imageUrl: 'https://cdn.dreamdelhi.com/color_game.webp', imageHint: 'color wheel' },
  { id: 'color-prediction-2', title: 'SD Lotto', category: 'COLOR PREDICTION', imageUrl: 'https://cdn.dreamdelhi.com/monk88/sd_lotto.webp', imageHint: 'lotto game' },
  { id: 'color-prediction-3', title: '3K Lotre', category: 'COLOR PREDICTION', imageUrl: 'https://cdn.dreamdelhi.com/monk88/3k_lotre.webp', imageHint: 'lottery game' },
  { id: 'color-prediction-4', title: 'Color Game Mac88', category: 'COLOR PREDICTION', imageUrl: 'https://cdn.dreamdelhi.com/mac88/colorgame.webp', imageHint: 'color game' },
  { id: 'color-prediction-5', title: 'Pick 3', category: 'COLOR PREDICTION', imageUrl: 'https://cdn.mac88.com/mac88/pick3.webp', imageHint: 'number game' },
  { id: 'color-prediction-6', title: 'Jalwa Color Game', category: 'COLOR PREDICTION', imageUrl: 'https://cdn.mac88.com/mac88/jalwacolorgame.webp', imageHint: 'color game' },
  // CHICKEN GAMES
  { id: 'chicken-games-1', title: 'Chicken Road Cross 2', category: 'CHICKEN GAMES', imageUrl: 'https://cdn.mac88.com/mac88/chicken_road_cross2.webp', imageHint: 'farm game' },
  { id: 'chicken-games-2', title: 'Chicky Road Cross', category: 'CHICKEN GAMES', imageUrl: 'https://cdn.mac88.com/mac88/chickyroadcross.webp', imageHint: 'farm game' },
  { id: 'chicken-games-3', title: 'Chicken X', category: 'CHICKEN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/dc2/mig_chicken_x.webp', imageHint: 'farm game' },
  { id: 'chicken-games-4', title: 'Uncrossable Rush', category: 'CHICKEN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/dc2/evp_uncrossablerush.webp', imageHint: 'farm game' },
  { id: 'chicken-games-5', title: 'SV388 Cockfight', category: 'CHICKEN GAMES', imageUrl: 'https://cdn.dreamcasino.live/awc_aesexy/sv388_cockfight.webp', imageHint: 'farm game' },
  { id: 'chicken-games-6', title: 'Chicken Route', category: 'CHICKEN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/turbo/tbg_chickenroute.webp', imageHint: 'farm game' },
  // FUN GAMES
  { id: 'fun-games-1', title: 'Amar Akbar Anthony', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/amar_akbar_anthony.webp', imageHint: 'card game' },
  { id: 'fun-games-2', title: '3 Card Judgement', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/3cj.webp', imageHint: 'card game' },
  { id: 'fun-games-3', title: 'Queen', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/queen.webp', imageHint: 'card game' },
  { id: 'fun-games-4', title: 'Race 20-20', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/race_20.webp', imageHint: 'racing game' },
  { id: 'fun-games-5', title: 'Casino War', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/casino_war.webp', imageHint: 'card game' },
  { id: 'fun-games-6', title: 'Worli Matka', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/worli_matka.webp', imageHint: 'number game' },
  { id: 'fun-games-7', title: 'Trio', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/trio.webp', imageHint: 'card game' },
  { id: 'fun-games-8', title: 'Bollywood Casino', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/bollywood_casino.webp', imageHint: 'casino game' },
  { id: 'fun-games-9', title: '10 Ka Dum', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/10kadum.webp', imageHint: 'number game' },
  { id: 'fun-games-10', title: '1 Card 20-20', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/1_card_20_20.webp', imageHint: 'card game' },
  { id: 'fun-games-11', title: '1 Card 1 Day', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/1c1d.webp', imageHint: 'card game' },
  { id: 'fun-games-12', title: 'Race 17', category: 'FUN GAMES', imageUrl: 'https://cdn.dreamdelhi.com/mac88/race_17.webp', imageHint: 'racing game' },
  // CRASH
  { id: 'crash-1', title: 'Monk88 Crash', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/monk88/crash.webp', imageHint: 'crash game' },
  { id: 'crash-2', title: 'Pushpa', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/mac88/pushpa.webp', imageHint: 'crash game' },
  { id: 'crash-3', title: 'Kitex', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/mac88/kitex.webp', imageHint: 'crash game' },
  { id: 'crash-4', title: 'Hunter X', category: 'CRASH', imageUrl: 'https://cdn.dreamcasino.live/sms_hunter_x/thumb.webp', imageHint: 'crash game' },
  { id: 'crash-5', title: 'Helicopter X', category: 'CRASH', imageUrl: 'https://cdn.dreamcasino.live/sms_helicopter_x/thumb.webp', imageHint: 'crash game' },
  { id: 'crash-6', title: 'PumpedX', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dream/tbg_pumpedx.jpg', imageHint: 'crash game' },
  { id: 'crash-7', title: 'Cricket Boom', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/turbo/cricketboom.webp', imageHint: 'crash game' },
  { id: 'crash-8', title: 'CricketX', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/sms_cricketx.webp', imageHint: 'crash game' },
  { id: 'crash-9', title: 'FootballX', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/sms_footballx.webp', imageHint: 'crash game' },
  { id: 'crash-10', title: 'JetX', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/sms_jetx.webp', imageHint: 'crash game' },
  { id: 'crash-11', title: 'Crash', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_crash.jpg', imageHint: 'crash game' },
  { id: 'crash-12', title: 'Hamsta', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_hamsta.jpg', imageHint: 'crash game' },
  { id: 'crash-13', title: 'Towers', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_towers.jpg', imageHint: 'crash game' },
  { id: 'crash-14', title: 'Fury Stairs', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_furystairs.jpg', imageHint: 'crash game' },
  { id: 'crash-15', title: 'Crash X Football Edition', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_crashxfootballeditionpng.png', imageHint: 'crash game' },
  { id: 'crash-16', title: 'Turbo Plinko', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_turboplinko.jpg', imageHint: 'crash game' },
  { id: 'crash-17', title: 'Fruit Towers', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_fruittowerspng.png', imageHint: 'crash game' },
  { id: 'crash-18', title: 'Double Roll', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_doubleroll.jpg', imageHint: 'crash game' },
  { id: 'crash-19', title: 'Take My Plinko', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_takemyplinko.jpg', imageHint: 'crash game' },
  { id: 'crash-20', title: 'Trading Dice', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_tradingdice.jpg', imageHint: 'crash game' },
  { id: 'crash-21', title: 'Donny King', category: 'CRASH', imageUrl: 'https://cdn.dreamdelhi.com/dream/tbg_donnyking.jpg', imageHint: 'crash game' },
  // MINES
  { id: 'mines-1', title: 'Monk88 Mines', category: 'MINES', imageUrl: 'https://cdn.dreamdelhi.com/monk88/mines.webp', imageHint: 'bomb game' },
  { id: 'mines-2', title: 'Turbo Mines', category: 'MINES', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_turbomines.jpg', imageHint: 'bomb game' },
  { id: 'mines-3', title: 'BTY Mines', category: 'MINES', imageUrl: 'https://cdn.dreamdelhi.com/dc/bty_Mines.jpg', imageHint: 'bomb game' },
  { id: 'mines-4', title: '1 Tap Mines', category: 'MINES', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_1tapmines.jpg', imageHint: 'bomb game' },
  { id: 'mines-5', title: 'Book of Mines', category: 'MINES', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_bookofmines.jpg', imageHint: 'bomb game' },
  { id: 'mines-6', title: 'Multiplayer Mines', category: 'MINES', imageUrl: 'https://cdn.dreamdelhi.com/dc/tbg_multiplayermines.jpg', imageHint: 'bomb game' },
  { id: 'mines-7', title: 'SBE Mines', category: 'MINES', imageUrl: 'https://cdn.dreamcasino.live/sbe_mines.webp', imageHint: 'bomb game' },
  { id: 'mines-8', title: 'Minesweeper', category: 'MINES', imageUrl: 'https://cdn.dreamcasino.live/kingmaker/minesweeper.webp', imageHint: 'bomb game' },
  // LIVE GAME SHOW
  { id: 'live-game-show-1', title: 'Dream Wheel', category: 'LIVE GAME SHOW', imageUrl: 'https://cdn.dreamdelhi.com/mac88/dw.webp', imageHint: 'game show wheel' },
  { id: 'live-game-show-2', title: 'Dream Wheel Excite', category: 'LIVE GAME SHOW', imageUrl: 'https://cdn.dreamdelhi.com/macexcite/dw.webp', imageHint: 'game show excite' },
  { id: 'live-game-show-3', title: 'Live Monopoly', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1599409333940-2f3b9a0a1f9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxsaXZlJTIwbW9ub3BvbHl8ZW58MHx8fHwxNzYxOTA2NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'live monopoly' },
  { id: 'live-game-show-4', title: 'Crazy Time', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1598501479173-19a9a3528b1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjcmF6eSUyMHRpbWV8ZW58MHx8fHwxNzYxOTA2NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'crazy time' },
  { id: 'live-game-show-5', title: 'Deal or No Deal Live', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1610465225102-af5788c03730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxkZWFsJTIwb3IlMjBubyUyMGRlYWx8ZW58MHx8fHwxNzYxOTA2NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'deal no deal' },
  { id: 'live-game-show-6', title: 'Gonzo\'s Treasure Hunt', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1612036782180-6f0b6b4b4b0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxnb256byUyMHRyZWFzdXJlfGVufDB8fHx8MTc2MTkwNjQzNHww&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'gonzo treasure' },
  { id: 'live-game-show-7', title: 'Mega Ball', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1601138899813-6b356d435e1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtZWdhJTIwYmFsbHxlbnwwfHx8fDE3NjE5MDY0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'mega ball' },
  { id: 'live-game-show-8', title: 'Football Studio', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHN0dWRpb3xlbnwwfHx8fDE3NjE5MDY0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'football studio' },
  { id: 'live-game-show-9', title: 'Cash or Crash', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1543286386-2e6593068625?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXNoJTIwY3Jhc2h8ZW58MHx8fHwxNzYxOTA2NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'cash crash' },
  { id: 'live-game-show-10', title: 'Sweet Bonanza Candyland', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1582056230554-080b533664d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYW5keSUyMGdhbWV8ZW58MHx8fHwxNzYxOTA2NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'sweet bonanza' },
  { id: 'live-game-show-11', title: 'Adventures Beyond Wonderland', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1524317325513-3315059e0a24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3b25kZXJsYW5kJTIwYWR2ZW50dXJlfGVufDB8fHx8MTc2MTkwNjQzNXww&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'wonderland adventure' },
  { id: 'live-game-show-12', title: 'Spin a Win', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1559163499-413811443ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwcml6ZSUyMHdoZWVsfGVufDB8fHx8MTc2MTkwNjQzNXww&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'spin win' },
  { id: 'live-game-show-13', title: 'The Money Drop Live', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1521997881072-01a613344687?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtb25leSUyMGRyb3B8ZW58MHx8fHwxNzYxOTA2NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'money drop' },
  { id: 'live-game-show-14', title: 'Boom City', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1519638399535-1b036603ac77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxib29tJTIwY2l0eXxlbnwwfHx8fDE3NjE5MDY0MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'boom city' },
  { id: 'live-game-show-15', title: 'Mega Wheel', category: 'LIVE GAME SHOW', imageUrl: 'https://images.unsplash.com/photo-1607503144884-29337a6c9448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtZWdhJTIwd2hlZWx8ZW58MHx8fHwxNzYxOTA2NDM2fDA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'mega wheel' },
];

const CasinoPage = () => {
  const [activeCategory, setActiveCategory] = useState('CRICKETWAR');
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
                    className={`flex flex-col items-center justify-center gap-2 p-2 h-auto hover:bg-slate-700 ${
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

          <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-4">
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
