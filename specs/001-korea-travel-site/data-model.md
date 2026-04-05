# Data Model: Korea Travel Consulting Website

This document outlines the key data entities for the static website. All data is mocked and embedded in the application code.

## Tourist Destination

Represents popular South Korea locations for tourists.

**Attributes:**

- `name` (string): Destination name (e.g., "Seoul", "Busan")
- `description` (string): Brief description of the location and attractions
- `image` (string): Placeholder path to image asset

**Example:**

```json
{
  "name": "Seoul",
  "description": "The vibrant capital city with palaces, markets, and modern districts.",
  "image": "/images/seoul.jpg"
}
```

## Service

Represents consulting offerings provided by the company.

**Attributes:**

- `name` (string): Service name (e.g., "Visa Consultation", "Itinerary Planning")
- `description` (string): Detailed description of the service

**Example:**

```json
{
  "name": "Visa Consultation",
  "description": "Expert guidance on South Korea visa requirements and application process."
}
```

## Travel Basic

Represents essential guides for travelers, such as transportation tips.

**Attributes:**

- `topic` (string): Topic name (e.g., "Metro Usage", "Tipping Culture")
- `content` (string): Detailed guide content

**Example:**

```json
{
  "topic": "Metro Usage",
  "content": "Seoul's subway system is efficient. Purchase a T-Money card at any station for easy rides."
}
```

## Visa Assistance

Represents immigration help options.

**Attributes:**

- `type` (string): Type of visa or assistance (e.g., "Tourist Visa", "Work Permit")
- `description` (string): Description of the assistance provided

**Example:**

```json
{
  "type": "Tourist Visa",
  "description": "Guidance for obtaining tourist visas, including required documents and timelines."
}
```

## Subscription Tier

Represents service levels for subscription.

**Attributes:**

- `name` (string): Tier name ("Free", "Premium", "Enterprise")
- `price` (string): Price description (e.g., "Free", "$99/month")
- `features` (array of strings): List of features included

**Example:**

```json
{
  "name": "Premium",
  "price": "$99/month",
  "features": [
    "Personalized itineraries",
    "Priority consultation",
    "24/7 email support"
  ]
}
```

## FAQ Item

Represents common questions and answers.

**Attributes:**

- `question` (string): The question text
- `answer` (string): The answer content

**Example:**

```json
{
  "question": "What documents do I need for a tourist visa?",
  "answer": "You'll need a valid passport, application form, photos, and proof of travel purpose."
}
```
