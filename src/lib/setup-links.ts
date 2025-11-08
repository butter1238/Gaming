import { collection, doc, getDocs, writeBatch, Firestore, orderBy, query } from 'firebase/firestore';

const headerLinks = [
    { href: '/', label: 'Home' },
    { href: '/in-play', label: 'In-Play' },
    { href: '/cricket', label: 'Cricket' },
    { href: '/football', label: 'Football' },
    { href: '/tennis', label: 'Tennis' },
    { href: '/casino', label: 'Casino', className: 'bg-yellow-500 text-black' },
    { href: '/sports-book', label: 'Sports Book', new: true, className: 'bg-red-600 text-white' },
    { href: '/horse-racing', label: 'Horse Racing' },
    { href: '/greyhound-racing', label: 'Greyhound Racing' },
    { href: '/binary', label: 'Binary', new: true },
    { href: '/kabaddi', label: 'Kabaddi' },
    { href: '/politics', label: 'Politics' },
    { href: '/basketball', label: 'Basketball' },
    { href: '/baseball', label: 'Baseball' },
    { href: '/table-tennis', label: 'Table Tennis' },
    { href: '/volleyball', label: 'Volleyball' },
    { href: '/ice-hockey', label: 'Ice Hockey' },
    { href: '/rugby', label: 'Rugby' },
    { href: '/mixed-martial-arts', label: 'Mixed Martial Arts' },
    { href: '/darts', label: 'Darts' },
    { href: '/futsal', label: 'Futsal' },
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
