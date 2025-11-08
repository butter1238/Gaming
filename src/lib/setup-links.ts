import { collection, doc, getDocs, writeBatch, Firestore, orderBy, query } from 'firebase/firestore';

const headerLinks = [
    { href: '/', label: 'Home', order: 1 },
    { href: '/in-play', label: 'In-Play', order: 2 },
    { href: '/cricket', label: 'Cricket', order: 3 },
    { href: '/football', label: 'Football', order: 4 },
    { href: '/tennis', label: 'Tennis', order: 5 },
    { href: '/casino', label: 'Casino', className: 'bg-yellow-500 text-black', order: 6 },
    { href: '/sports-book', label: 'Sports Book', new: true, className: 'bg-red-600 text-white', order: 7 },
    { href: '/horse-racing', label: 'Horse Racing', order: 8 },
    { href: '/greyhound-racing', label: 'Greyhound Racing', order: 9 },
    { href: '/binary', label: 'Binary', new: true, order: 10 },
    { href: '/kabaddi', label: 'Kabaddi', order: 11 },
    { href: '/politics', label: 'Politics', order: 12 },
    { href: '/basketball', label: 'Basketball', order: 13 },
    { href: '/baseball', label: 'Baseball', order: 14 },
    { href: '/table-tennis', label: 'Table Tennis', order: 15 },
    { href: '/volleyball', label: 'Volleyball', order: 16 },
    { href: '/ice-hockey', label: 'Ice Hockey', order: 17 },
    { href: '/rugby', label: 'Rugby', order: 18 },
    { href: '/mixed-martial-arts', label: 'Mixed Martial Arts', order: 19 },
    { href: '/darts', label: 'Darts', order: 20 },
    { href: '/futsal', label: 'Futsal', order: 21 },
];

export const setupHeaderLinks = async (firestore: Firestore) => {
    const linksCollectionRef = collection(firestore, 'menus/header/links');
    const snapshot = await getDocs(linksCollectionRef);

    // If the database is empty, populate it.
    // This logic could be extended to check for differences and update.
    if (snapshot.empty) {
        const batch = writeBatch(firestore);
        headerLinks.forEach(link => {
            const docRef = doc(linksCollectionRef, link.label.toLowerCase().replace(/ /g, '-'));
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
