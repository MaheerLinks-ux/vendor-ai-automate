# Implementation Plan - VendorCopilot for Nigerian MSMEs

Build a mobile-first, lightweight all-in-one platform for Nigerian social media vendors to manage orders, logistics, and customer support.

## Scope Summary
- **Landing Page/Storefront**: Modern, high-contrast, mobile-optimized.
- **Order & Logistics Tool**: Checkout form with dynamic shipping calculation for Nigerian locations and a vendor dashboard.
- **AI Agent**: A supportive, culturally attuned chatbot widget for basic FAQs and escalation.
- **Tech Stack**: React, Tailwind CSS (using existing UI components), Lucide icons, and local state management for the "backend" simulation.

## Non-Goals
- Real backend/database persistence (localStorage will be used for session persistence).
- Real WhatsApp API integration (links will be mocked).
- Real AI LLM integration (deterministic "AI" logic for this MVP).
- Real payment gateway integration.

## Assumptions
- "Vendor Dashboard" is a simple view accessible via a toggle or internal route for demonstration.
- Nigerian Naira (₦) is the primary currency.
- Mobile-first means layout is optimized for < 480px but responsive for desktop.

## Affected Areas
- `src/App.tsx`: Main routing and layout.
- `src/components/Storefront`: Landing page and product grid.
- `src/components/Checkout`: Order intake form and delivery calculator.
- `src/components/Dashboard`: Vendor view for order management.
- `src/components/AIAgent`: Chatbot widget.
- `src/index.css`: Custom color palette and mobile-first tweaks.

## Ordered Phases

### Phase 1: Branding & Layout Foundation
- Update `index.css` with the "Forest Green" (#0B6623) and "Energetic Gold" theme.
- Establish the mobile-first shell in `App.tsx`.
- Owner: `frontend_engineer`

### Phase 2: Storefront & Product Catalog
- Build the hero section with the requested copy.
- Create a `ProductGrid` component with 4 Nigerian-themed products.
- Implement "Buy & Track Order" buttons.
- Owner: `frontend_engineer`

### Phase 3: Order Management & Logistics Tool
- Build the `CheckoutModal` with the location-based fee logic:
    - Lagos - Island: ₦3,500
    - Lagos - Mainland: ₦2,500
    - Abuja/PH: ₦5,000
- Create a `VendorDashboard` component to list orders captured in localStorage.
- Owner: `frontend_engineer`

### Phase 4: AI Agent Component
- Create a floating `AIAgent` widget.
- Implement a chat interface with the "Nigerian Retail" persona.
- Add auto-responses for availability and delivery timelines.
- Add "Escalate to WhatsApp" mock functionality.
- Owner: `frontend_engineer`

### Phase 5: Final Polish & Quick Fixes
- Fine-tune mobile responsiveness.
- Correct any text/color inconsistencies.
- Owner: `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core application, storefront, checkout logic, and AI widget.
2. quick_fix_engineer — Polish UI, fix any layout shifts on mobile, and ensure text/color compliance.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** 
    - Setup Tailwind theme in `src/index.css` (primary: #0B6623, secondary: Gold).
    - Create `src/components/Storefront.tsx`, `src/components/CheckoutForm.tsx`, `src/components/Dashboard.tsx`, and `src/components/AIAgent.tsx`.
    - Implement state management for `orders` (array of objects) using React `useState` and `useEffect` for localStorage.
    - Implement the delivery cost logic within the `CheckoutForm`.
    - Ensure the AI Agent has a pre-defined set of responses as per user request.
- **Files:** `src/App.tsx`, `src/index.css`, new files in `src/components/`.
- **Depends on:** none
- **Acceptance criteria:**
    - App loads instantly on mobile view.
    - Changing location in checkout updates the total price correctly.
    - AI Agent responds to "How long for delivery?" with the specific Nigerian timeline.
    - Orders submitted appear in the Vendor Dashboard.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** 
    - Review the mobile UI for any padding/margin issues.
    - Ensure all buttons have the correct Naira (₦) symbol.
    - Verify high-contrast accessibility for the deep green/gold palette.
- **Files:** `src/index.css`, `src/App.tsx`, `src/components/*`
- **Depends on:** frontend_engineer
- **Acceptance criteria:**
    - No horizontal scrolling on mobile.
    - Consistent font sizes and branding across all sections.

**Do not dispatch:** 
- supabase_engineer (No database required).
