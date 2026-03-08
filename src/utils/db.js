import { ref, push, set, get, update, remove, query, orderByChild, equalTo, onValue } from 'firebase/database';
import { db } from '../firebase';

// ===================== JOBS =====================
export const addJob = async (jobData) => {
  const jobsRef = ref(db, 'jobs');
  const newRef = push(jobsRef);
  await set(newRef, { ...jobData, id: newRef.key, createdAt: Date.now() });
  return newRef.key;
};

export const updateJob = async (id, data) => {
  await update(ref(db, `jobs/${id}`), { ...data, updatedAt: Date.now() });
};

export const deleteJob = async (id) => {
  await remove(ref(db, `jobs/${id}`));
};

export const getJobs = async () => {
  const snap = await get(ref(db, 'jobs'));
  if (!snap.exists()) return [];
  return Object.values(snap.val()).sort((a, b) => b.createdAt - a.createdAt);
};

export const getJobById = async (id) => {
  const snap = await get(ref(db, `jobs/${id}`));
  return snap.exists() ? snap.val() : null;
};

// ===================== APPLICATIONS =====================
export const submitApplication = async (appData) => {
  const appsRef = ref(db, 'applications');
  
  // Check for duplicate CNIC
  const snap = await get(appsRef);
  if (snap.exists()) {
    const apps = Object.values(snap.val());
    const duplicate = apps.find(a => a.cnic === appData.cnic && a.jobId === appData.jobId);
    if (duplicate) throw new Error('CNIC_DUPLICATE');
  }
  
  const newRef = push(appsRef);
  await set(newRef, { ...appData, id: newRef.key, status: 'pending', createdAt: Date.now() });
  return newRef.key;
};

export const getApplications = async () => {
  const snap = await get(ref(db, 'applications'));
  if (!snap.exists()) return [];
  return Object.values(snap.val()).sort((a, b) => b.createdAt - a.createdAt);
};

export const updateApplicationStatus = async (id, status) => {
  await update(ref(db, `applications/${id}`), { status, updatedAt: Date.now() });
};

export const deleteApplication = async (id) => {
  await remove(ref(db, `applications/${id}`));
};

// ===================== TRADES =====================
export const addTrade = async (name) => {
  const ref_ = push(ref(db, 'trades'));
  await set(ref_, { id: ref_.key, name, active: true, createdAt: Date.now() });
  return ref_.key;
};

export const getTrades = async () => {
  const snap = await get(ref(db, 'trades'));
  if (!snap.exists()) return [];
  return Object.values(snap.val()).sort((a, b) => a.name.localeCompare(b.name));
};

export const updateTrade = async (id, data) => {
  await update(ref(db, `trades/${id}`), data);
};

export const deleteTrade = async (id) => {
  await remove(ref(db, `trades/${id}`));
};

// ===================== COUNTRIES =====================
export const addCountry = async (name, flag = '') => {
  const ref_ = push(ref(db, 'countries'));
  await set(ref_, { id: ref_.key, name, flag, active: true, createdAt: Date.now() });
  return ref_.key;
};

export const getCountries = async () => {
  const snap = await get(ref(db, 'countries'));
  if (!snap.exists()) return [];
  return Object.values(snap.val()).sort((a, b) => a.name.localeCompare(b.name));
};

export const updateCountry = async (id, data) => {
  await update(ref(db, `countries/${id}`), data);
};

export const deleteCountry = async (id) => {
  await remove(ref(db, `countries/${id}`));
};

// ===================== CITIES =====================
export const addCity = async (name, countryId) => {
  const ref_ = push(ref(db, 'cities'));
  await set(ref_, { id: ref_.key, name, countryId, active: true, createdAt: Date.now() });
  return ref_.key;
};

export const getCities = async (countryId = null) => {
  const snap = await get(ref(db, 'cities'));
  if (!snap.exists()) return [];
  let cities = Object.values(snap.val()).sort((a, b) => a.name.localeCompare(b.name));
  if (countryId) cities = cities.filter(c => c.countryId === countryId);
  return cities;
};

export const updateCity = async (id, data) => {
  await update(ref(db, `cities/${id}`), data);
};

export const deleteCity = async (id) => {
  await remove(ref(db, `cities/${id}`));
};

// ===================== SETTINGS (Privacy, T&C) =====================
export const getSettings = async () => {
  const snap = await get(ref(db, 'settings'));
  return snap.exists() ? snap.val() : {};
};

export const updateSettings = async (data) => {
  await update(ref(db, 'settings'), data);
};

// ===================== CSV IMPORT =====================
export const bulkImportJobs = async (jobs) => {
  const updates = {};
  jobs.forEach(job => {
    const newKey = push(ref(db, 'jobs')).key;
    updates[`jobs/${newKey}`] = { ...job, id: newKey, createdAt: Date.now() };
  });
  await update(ref(db), updates);
};
