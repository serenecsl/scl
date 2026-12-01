import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BarChart3, CalendarDays, ChartColumnIncreasing, ChefHat,
  Check, ChevronDown, ChevronRight, Clock3, Flame, House, Info, Leaf, MapPin,
  MessageSquare, Star, Utensils, Vote,
} from 'lucide-react'
import { ballot, camps, dishes, feedbackTags, meals, menus, sampleStats } from './data'
import './styles.css'

const pages = [
  ['home', 'Home', House], ['menu', 'Today’s Menu', Utensils], ['vote', 'Meal Voting', Vote],
  ['rate', 'Rate & Comment', Star], ['dashboard', 'Dashboard', BarChart3],
]
const shortcuts = [
  ['menu', 'Today’s Menu', 'Browse meals and nutrition', Utensils],
  ['vote', 'Meal Voting', 'Pick an upcoming dish', ChartColumnIncreasing],
  ['rate', 'Rate & Comment', 'Share how your meal was', MessageSquare],
  ['nutrition', 'Nutrition & Diet', 'Understand meal labels', Leaf],
]
const compactLabels = { home: 'Home', menu: 'Menu', vote: 'Vote', rate: 'Rate', dashboard: 'Dashboard' }
const pageTitle = { ...Object.fromEntries(pages.map(([id, label]) => [id, label])), nutrition: 'Nutrition & Diet' }
const storageKey = 'cookhouse-connect:v1'
const emptyState = { camp: camps[0], votes: {}, feedback: [] }

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!saved || typeof saved !== 'object') return emptyState
    return {
      camp: camps.includes(saved.camp) ? saved.camp : camps[0],
      votes: saved.votes && typeof saved.votes === 'object' ? saved.votes : {},
      feedback: Array.isArray(saved.feedback) ? saved.feedback : [],
    }
  } catch {
    return emptyState
  }
}

function getPage() {
  const route = window.location.hash.slice(1)
  return Object.hasOwn(pageTitle, route) ? route : 'home'
}

function FoodImage({ dish, className = '' }) {
  return <img className={className} src={`${import.meta.env.BASE_URL}food/${dish.id}.webp`} alt="" />
}

function MenuCard({ dish }) {
  return <article className="meal-card">
    <FoodImage dish={dish} />
    <div className="meal-body">
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <div className="nutrition-values">
        <span><Flame size={15} /> {dish.nutrition[0]} kcal</span>
        <span>P {dish.nutrition[1]}g</span><span>C {dish.nutrition[2]}g</span><span>F {dish.nutrition[3]}g</span>
      </div>
      <div className="tags">{dish.tags.map(tag => <span key={tag}><Leaf size={12} />{tag}</span>)}</div>
    </div>
  </article>
}

function MealTabs({ meal, setMeal }) {
  return <div className="meal-tabs" role="group" aria-label="Meal period">
    {meals.map(item => <button key={item} type="button" aria-pressed={item === meal} onClick={() => setMeal(item)}>{item}</button>)}
  </div>
}

function FeedbackForm({ camp, onSubmit }) {
  const options = [...new Set([...menus[camp][1], ...menus[camp].flat()])]
  const [dish, setDish] = useState(options[0])
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [tags, setTags] = useState([])
  const [message, setMessage] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!rating) {
      setMessage('Choose a star rating before submitting.')
      return
    }
    const saved = onSubmit({ camp, dish, rating, comment: comment.trim(), tags, date: new Date().toISOString() })
    setRating(0)
    setComment('')
    setTags([])
    setMessage(saved ? 'Thanks! Your meal feedback was saved.' : 'Thanks! Your feedback was recorded for this session.')
  }

  return <form className="panel form-panel" onSubmit={submit}>
    <div className="feedback-meal">
      <FoodImage dish={dishes[dish]} />
      <label>Meal<select value={dish} onChange={event => { setDish(event.target.value); setMessage('') }}>
        {options.map(id => <option key={id} value={id}>{dishes[id].name}</option>)}
      </select></label>
    </div>
    <fieldset className="form-field">
      <legend>Your rating</legend>
      <div className="stars">{[1, 2, 3, 4, 5].map(value => <label key={value} className={value <= rating ? 'filled' : ''}>
        <input type="radio" name="stars" value={value} checked={rating === value} onChange={() => { setRating(value); setMessage('') }} aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`} />
        <Star size={32} />
      </label>)}</div>
    </fieldset>
    <label className="form-field">Your comments <span className="muted">(optional)</span>
      <textarea maxLength={200} placeholder="Share your comments…" value={comment} onChange={event => setComment(event.target.value)} />
      <span className="counter">{comment.length} / 200</span>
    </label>
    <fieldset className="form-field">
      <legend>Quick tags <span className="muted">(optional)</span></legend>
      <div className="quick-tags">{feedbackTags.map(tag => <button type="button" key={tag} aria-pressed={tags.includes(tag)} onClick={() => setTags(previous => previous.includes(tag) ? previous.filter(item => item !== tag) : [...previous, tag])}>{tags.includes(tag) && <Check size={14} />}{tag}</button>)}</div>
    </fieldset>
    <button className="primary w-full" type="submit">Submit Feedback</button>
    {message && <p className="form-message" role="status">{message}</p>}
  </form>
}

function Voting({ camp, current, onVote }) {
  const [choice, setChoice] = useState(current || '')
  const [saved, setSaved] = useState(false)
  return <form className="panel form-panel" onSubmit={event => { event.preventDefault(); if (choice) setSaved(onVote(camp, choice)) }}>
    <div className="ballot-header"><span className="action-icon"><CalendarDays size={23} /></span><div><h2>Help us plan our menu</h2><p>Pick one dish for next week’s Monday lunch.</p></div></div>
    <fieldset className="choices"><legend className="sr-only">Choose a dish</legend>
      {ballot.map(id => <label className="choice" key={id}>
        <FoodImage dish={dishes[id]} /><strong>{dishes[id].name}</strong>
        <input type="radio" name="dish" value={id} checked={choice === id} onChange={() => { setChoice(id); setSaved(false) }} />
      </label>)}
    </fieldset>
    <button className="primary w-full" disabled={!choice} type="submit">{current ? 'Update Vote' : 'Vote Now'}</button>
    <p className="form-message" role="status">{current ? <><Check size={16} /> {saved ? 'Vote saved' : 'Current vote'} for {dishes[current].name}.</> : <><Clock3 size={16} /> One vote per camp in this browser.</>}</p>
  </form>
}

function Dashboard({ camp, vote, feedback }) {
  const sample = sampleStats[camps.indexOf(camp)]
  const votes = sample.votes.map((count, index) => count + Number(ballot[index] === vote))
  const ratings = sample.ratings.map((count, index) => count + feedback.filter(item => item.rating === index + 1).length)
  const totalVotes = votes.reduce((sum, count) => sum + count, 0)
  const totalRatings = ratings.reduce((sum, count) => sum + count, 0)
  const average = ratings.reduce((sum, count, index) => sum + count * (index + 1), 0) / totalRatings
  const trend = [...sample.trend.slice(0, -1), sample.trend.at(-1) + feedback.length]
  return <>
    <p className="notice"><Info size={17} /> Sample figures include votes and feedback saved in this browser for {camp}.</p>
    <div className="metrics">
      {[[Vote, 'Meal votes', totalVotes], [Star, 'Average rating', `${average.toFixed(1)} / 5`], [MessageSquare, 'Feedback entries', totalRatings]].map(([Icon, label, value]) => <article className="panel metric" key={label}><Icon size={20} /><p>{label}</p><strong>{value}</strong></article>)}
    </div>
    <div className="dashboard-grid">
      <section className="panel graph"><h2>Meal votes</h2>{ballot.map((id, index) => <div className="bar-row" key={id}><div><span>{dishes[id].name}</span><strong>{votes[index]}</strong></div><div className="track"><span style={{ width: `${100 * votes[index] / totalVotes}%` }} /></div></div>)}</section>
      <section className="panel graph"><h2>Rating breakdown</h2>{ratings.map((count, index) => <div className="bar-row" key={index}><div><span>{index + 1} ★</span><strong>{count}</strong></div><div className="track"><span style={{ width: `${100 * count / totalRatings}%` }} /></div></div>)}</section>
      <section className="panel graph"><h2>Feedback trend</h2><p>Entries across five sample weeks</p><div className="trend">{trend.map((count, index) => <div key={index}><strong>{count}</strong><span style={{ height: `${100 * count / Math.max(...trend)}px` }} /><small>Week {index + 1}</small></div>)}</div></section>
      <section className="panel graph"><h2>Your recent feedback</h2>{feedback.length ? feedback.slice(-3).reverse().map((item, index) => <div className="recent" key={index}><strong>{dishes[item.dish]?.name}</strong><span>{item.rating} / 5 ★</span>{item.comment && <p>{item.comment}</p>}{item.tags.length > 0 && <small>{item.tags.join(' · ')}</small>}</div>) : <p>Feedback you submit for this camp will appear here.</p>}</section>
    </div>
  </>
}

function Nutrition() {
  return <section className="panel graph nutrition-panel">
    <p className="notice"><Info size={17} /> All nutritional values are illustrative estimates per sample serving.</p>
    <h2>Nutrition labels</h2>
    <dl>{[['kcal', 'Calories'], ['P', 'Protein in grams'], ['C', 'Carbohydrates in grams'], ['F', 'Fat in grams']].map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
    <h2>Dietary tags</h2>
    <dl>{[['Vegetarian', 'Contains no meat or seafood'], ['High Protein', '20 g or more of protein per serving'], ['Lower Fat', '10 g or less of fat per serving']].map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
  </section>
}

function App() {
  const [state, setState] = useState(readState)
  const [page, setPage] = useState(getPage)
  const [meal, setMeal] = useState('Lunch')
  const [storageError, setStorageError] = useState(false)
  const { camp, votes, feedback } = state

  useEffect(() => {
    function syncPage() {
      setPage(getPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  function save(next) {
    setState(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setStorageError(false)
      return true
    } catch {
      setStorageError(true)
      return false
    }
  }

  const menu = menus[camp][meals.indexOf(meal)]
  const campFeedback = feedback.filter(item => item.camp === camp)
  return <div className="app">
    <aside className="sidebar">
      <a className="brand" href="#home"><span className="brand-icon"><ChefHat size={25} /></span><span>Cookhouse<strong>Connect</strong></span></a>
      <nav className="main-nav" aria-label="Main navigation">{pages.map(([id, label, Icon]) => <a href={`#${id}`} key={id} aria-current={page === id ? 'page' : undefined}><Icon size={20} /><span className="desktop-label">{label}</span><span className="mobile-label">{compactLabels[id]}</span></a>)}</nav>
      <a className="side-nutrition" href="#nutrition" aria-current={page === 'nutrition' ? 'page' : undefined}><Leaf size={19} /> Nutrition & Diet</a>
      <span className="side-foot"><Info size={15} /> Prototype · Synthetic data</span>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <a className="brand mobile-brand" href="#home"><span className="brand-icon"><ChefHat size={22} /></span><span>Cookhouse<strong>Connect</strong></span></a>
        <span className="breadcrumb">Cookhouse <ChevronRight size={14} /> <strong>{page === 'home' ? 'Overview' : pageTitle[page]}</strong></span>
        <label className="camp-select"><MapPin size={17} /><span className="sr-only">Select camp</span><select value={camp} onChange={event => save({ ...state, camp: event.target.value })}>{camps.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={15} /></label>
      </header>
      <main className="content">
        {storageError && <p className="notice" role="status"><Info size={17} /> Browser storage is unavailable. Changes will last for this session.</p>}
        {page === 'home' ? <>
          <section className="hero">
            <div className="hero-content">
              <h1>Your camp meals,<br /><em>your voice.</em></h1>
              <p>See what’s cooking, vote for your favourites and share feedback on your meals.</p>
              <a className="primary" href="#menu">Explore today’s menu</a>
            </div>
          </section>
          <section className="section quick-section" aria-labelledby="quick-title">
            <h2 id="quick-title">Quick access</h2>
            <div className="shortcut-grid">{shortcuts.map(([id, label, description, Icon]) => <a className={`shortcut ${id === 'vote' ? 'vote-shortcut' : ''}`} key={id} href={`#${id}`}><div className="shortcut-top"><span className="action-icon"><Icon size={23} /></span></div><h3>{label}</h3><p>{description}</p></a>)}</div>
          </section>
        </> : <div className="page-heading"><h1>{pageTitle[page]}</h1><p>{{ menu: `Sample meals served at ${camp}.`, vote: `Choose an upcoming lunch for ${camp}.`, rate: `Tell us about a meal at ${camp}.`, dashboard: `Cookhouse activity for ${camp}.`, nutrition: 'A guide to the values and tags on the sample menu.' }[page]}</p></div>}
        {(page === 'home' || page === 'menu') && <section className={page === 'home' ? 'section' : ''}>
          <div className="section-heading">{page === 'home' && <h2>Today’s menu</h2>}<MealTabs meal={meal} setMeal={setMeal} /></div>
          <div className="meal-grid">{menu.map(id => <MenuCard dish={dishes[id]} key={id} />)}</div>
          <p className="nutrition-note"><Info size={15} /> Nutritional values are illustrative and shown per serving.</p>
        </section>}
        {page === 'vote' && <Voting key={camp} camp={camp} current={votes[camp]} onVote={(selectedCamp, choice) => save({ ...state, votes: { ...votes, [selectedCamp]: choice } })} />}
        {page === 'rate' && <FeedbackForm key={camp} camp={camp} onSubmit={item => save({ ...state, feedback: [...feedback, item] })} />}
        {page === 'dashboard' && <Dashboard camp={camp} vote={votes[camp]} feedback={campFeedback} />}
        {page === 'nutrition' && <Nutrition />}
      </main>
    </div>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
