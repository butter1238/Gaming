import { collection, doc, getDocs, writeBatch, Firestore } from 'firebase/firestore';

const headerLinks = [
    { href: '/in-play', label: 'IN-PLAY' },
    { href: '/cricket', label: 'CRICKET' },
    { href: '/football', label: 'FOOTBALL' },
    { href: '/tennis', label: 'TENNIS' },
    { href: '/casino', label: 'CASINO', new: true },
    { href: '/sports-book', label: 'SPORTS BOOK' },
    { href: '/horse-racing', label: 'HORSE RACING' },
    { href: '/greyhound-racing', label: 'GREYHOUND RACING' },
    { href: '/kabaddi', label: 'KABADDI' },
    { href: '/politics', label: 'POLITICS' },
    { href: '/binary', label: 'BINARY' },
    { href: '/mixed-martial-arts', label: 'MIXED MARTIAL ARTS' },
    { href: '/table-tennis', label: 'TABLE TENNIS' },
    { href: '/darts', label: 'DARTS' },
    { href: '/volleyball', label: 'VOLLEYBALL' },
    { href: '/basketball', label: 'BASKETBALL' },
    { href: '/baseball', label: 'BASEBALL' },
    { href: '/rugby', label: 'RUGBY UNION' },
    { href: '/futsal', label: 'FUTSAL' },
];

export const setupHeaderLinks = async (firestore: Firestore) => {
    const linksCollectionRef = collection(firestore, 'menus/header/links');
    const snapshot = await getDocs(linksCollectionRef);

    if (snapshot.empty) {
        const batch = writeBatch(firestore);
        headerLinks.forEach(link => {
            const docRef = doc(linksCollectionRef);
            batch.set(docRef, link);
        });
        await batch.commit();
    }
};

const sportsLinks = [
    { name: 'In-Play', href: '/in-play' },
    { name: 'Cricket', href: '/cricket' },
    { name: 'Football', href: '/football' },
    { name: 'Tennis', href: '/tennis' },
    { name: 'Casino', href: '/casino' },
    { name: 'Sports book', href: '/sports-book' },
    { name: 'Horse Racing', href: '/horse-racing' },
    { name: 'Greyhound Racing', href: '/greyhound-racing' },
    { name: 'Binary', href: '/binary' },
    { name: 'Kabaddi', href: '/kabaddi' },
    { name: 'Politics', href: '/politics' },
    { name: 'Basketball', href: '/basketball' },
    { name: 'Baseball', href: '/baseball' },
    { name: 'Ice Hockey', href: '/ice-hockey' },
    { name: 'Volleyball', href: '/volleyball' },
    { name: 'Mixed Martial Arts', href: '/mixed-martial-arts' },
    { name: 'Darts', href: '/darts' },
    { name: 'Table Tennis', href: '/table-tennis' },
    { name: 'Rugby', href: '/rugby' },
    { name: 'Futsal', href: '/futsal' },
];

export const setupSportsLinks = async (firestore: Firestore) => {
    const linksCollectionRef = collection(firestore, 'menus/sports/links');
    const snapshot = await getDocs(linksCollectionRef);

    if (snapshot.empty) {
        const batch = writeBatch(firestore);
        sportsLinks.forEach(link => {
            const docRef = doc(linksCollectionRef);
            batch.set(docRef, link);
        });
        await batch.commit();
    }
};