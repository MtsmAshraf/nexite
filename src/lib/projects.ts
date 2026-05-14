import { db } from './firebase'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'

export async function getProjects() {
  const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() as {
    title: string
    description: string
    tags: string[]
    imageUrl: string
    logoUrl: string
    siteUrl: string
    rating: number
    testimonial: string
    testimonialAr: string
  }}))
}