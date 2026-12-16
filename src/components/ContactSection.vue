<script setup>
import { ref } from 'vue'
import { MapPin, Clock, Mail, Phone, CheckCircle2, ArrowRight } from 'lucide-vue-next'
import { acceptedItems } from '../data/danstep'

const form = ref({
  name: '',
  organization: '',
  clientType: 'Corporate / Office',
  email: '',
  phone: '',
  itemsDescription: ''
})

const formSubmitted = ref(false)

const handleSubmit = () => {
  if (!form.value.name || !form.value.phone) return
  formSubmitted.value = true
}

const resetForm = () => {
  form.value = {
    name: '',
    organization: '',
    clientType: 'Corporate / Office',
    email: '',
    phone: '',
    itemsDescription: ''
  }
  formSubmitted.value = false
}
</script>

<template>
  <section id="contact" class="section bg-slate">
    <div class="container contact-grid">
      <div class="contact-info">
        <span class="section-eyebrow">Get In Touch</span>
        <h2>Schedule a Pickup or Partner With Us</h2>
        <p>
          Ready to clear retired IT assets, arrange an institutional collection contract, or
          inquire about refurbished equipment? Reach out to our Nairobi operations team.
        </p>

        <div class="contact-details">
          <div class="contact-row">
            <MapPin :size="20" class="text-teal" />
            <div>
              <strong>Operations Base</strong>
              <span>Nairobi County, Kenya</span>
            </div>
          </div>
          <div class="contact-row">
            <Clock :size="20" class="text-teal" />
            <div>
              <strong>Collection Hours</strong>
              <span>Monday – Saturday: 8:00 AM – 5:30 PM EAT</span>
            </div>
          </div>
          <div class="contact-row">
            <Mail :size="20" class="text-teal" />
            <div>
              <strong>Email Inquiries</strong>
              <span>danstepco.ke@gmail.com</span>
            </div>
          </div>
          <div class="contact-row">
            <Phone :size="20" class="text-teal" />
            <div>
              <strong>Dispatch &amp; Partnerships</strong>
              <span>+254 720 105 016</span>
            </div>
            <span>+254 720 105 016</span>
          </div>
        </div>

        <div class="accepted-items">
          <strong>Common Items We Collect:</strong>
          <div class="item-pills">
            <span v-for="item in acceptedItems" :key="item">{{ item }}</span>
          </div>
        </div>
      </div>

      <!-- Inquiry Form Card -->
      <div class="form-card">
        <div v-if="formSubmitted" class="form-success">
          <CheckCircle2 :size="44" class="text-teal" />
          <h3>Collection Inquiry Received</h3>
          <p>
            Thank you, <strong>{{ form.name }}</strong
            >. Our Nairobi logistics team will review your request and contact you shortly to
            confirm pickup scheduling and documentation.
          </p>
          <button class="btn btn-primary" @click="resetForm">Submit Another Request</button>
        </div>

        <form v-else @submit.prevent="handleSubmit">
          <h3>Request E-Waste Pickup</h3>

          <div class="form-group">
            <label for="name">Your Name *</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              placeholder="e.g. Jane Mwangi"
              required
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="organization">Company / Institution</label>
              <input
                id="organization"
                v-model="form.organization"
                type="text"
                placeholder="Optional for households"
              />
            </div>

            <div class="form-group">
              <label for="clientType">Client Category</label>
              <select id="clientType" v-model="form.clientType">
                <option>Corporate / Office</option>
                <option>School / University</option>
                <option>Government / NGO</option>
                <option>Household / Individual</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="phone">Phone Number *</label>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                placeholder="+254 7XX XXX XXX"
                required
              />
            </div>

            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="name@organization.co.ke"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="items">Estimated Equipment &amp; Location in Nairobi</label>
            <textarea
              id="items"
              v-model="form.itemsDescription"
              rows="3"
              placeholder="e.g. 25 desktop PCs, 10 monitors, and 4 printers located in Westlands..."
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-block">
            <span>Send Pickup Request</span>
            <ArrowRight :size="18" />
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 3rem;
  align-items: start;
}

.contact-info p {
  color: var(--slate-600);
  margin-bottom: 1.75rem;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  margin-bottom: 2rem;
}

.contact-row {
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
}

.contact-row strong {
  display: block;
  font-size: 0.92rem;
  color: var(--navy-900);
}

.contact-row span {
  font-size: 0.9rem;
  color: var(--slate-600);
}

.accepted-items strong {
  display: block;
  font-size: 0.9rem;
  margin-bottom: 0.65rem;
  color: var(--navy-900);
}

.item-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.item-pills span {
  font-size: 0.8rem;
  font-weight: 600;
  background-color: var(--white);
  border: 1px solid var(--slate-200);
  color: var(--slate-700);
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
}

.form-card {
  background-color: var(--white);
  border: 1px solid var(--slate-200);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: var(--shadow-md);
}

.form-card h3 {
  font-size: 1.3rem;
  margin-bottom: 1.35rem;
  color: var(--navy-900);
}

.form-group {
  margin-bottom: 1.1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--slate-700);
  margin-bottom: 0.35rem;
}

input,
select,
textarea {
  width: 100%;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--slate-200);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.93rem;
  color: var(--navy-900);
  background-color: var(--slate-50);
  transition: border-color 0.2s, background-color 0.2s;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--teal-600);
  background-color: var(--white);
}

.form-success {
  text-align: center;
  padding: 2rem 1rem;
}

.form-success h3 {
  margin: 0.85rem 0 0.5rem;
}

.form-success p {
  color: var(--slate-600);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 960px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
