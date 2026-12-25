import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Zap, Crown, Video, ChevronDown } from 'lucide-react'
import { useSession } from '../context/useSession'

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly')
  const [openFaqs, setOpenFaqs] = useState([])
  const [notice, setNotice] = useState('')
  const { startDemo } = useSession()
  const navigate = useNavigate()

  const toggleFaq = (index) => {
    setOpenFaqs(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const handlePlanClick = () => {
    startDemo()
    setNotice('This pricing page is sample UI. No checkout is connected.')
    navigate('/create')
  }

  const plans = [
    {
      id: 'FREE',
      name: 'Free',
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: 'Sample plan for the prototype layout',
      icon: Video,
      popular: false,
      features: [
        '3 videos per month',
        '2 sample voices',
        'Basic templates',
        'Watermark on videos',
        '720p quality',
        'Email support'
      ]
    },
    {
      id: 'STARTER',
      name: 'Starter',
      monthlyPrice: 499,
      yearlyPrice: 4990,
      description: 'Sample creator plan for layout review',
      icon: Zap,
      popular: true,
      features: [
        '30 videos per month',
        '5 sample voices',
        'All templates',
        'No watermark',
        'HD quality (1080p)',
        'Priority support',
        'Custom branding',
        'Video analytics'
      ]
    },
    {
      id: 'PRO',
      name: 'Pro',
      monthlyPrice: 999,
      yearlyPrice: 9990,
      description: 'Sample business plan for layout review',
      icon: Crown,
      popular: false,
      features: [
        'Unlimited videos',
        '10 sample voices',
        'All templates + custom',
        'No watermark',
        '4K quality',
        'Priority support',
        'Custom branding',
        'Advanced analytics',
        'Batch generation',
        'YouTube auto-upload',
        'API access',
        'White-label option'
      ]
    }
  ]

  const faqs = [
    {
      question: 'Is this live pricing?',
      answer: 'No. The plans, prices, and billing toggle are sample UI for the prototype. Nothing is charged.'
    },
    {
      question: 'Can I cancel a subscription?',
      answer: 'There is no subscription to cancel. This screen only demonstrates how a pricing page could look.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'No payments are processed in this prototype, so refunds do not apply.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'None. Checkout is not connected.'
    },
    {
      question: 'Is there a limit on video length?',
      answer: 'The listed limits are sample product copy. The prototype does not render videos.'
    },
    {
      question: 'Can I use generated videos commercially?',
      answer: 'This prototype does not generate videos. The sample clip is public placeholder footage.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <p className="text-yellow-500 text-sm font-semibold uppercase tracking-wide mb-3">Sample pricing UI</p>
          <h1 className="text-4xl font-bold text-white mb-4">Prototype plans</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            These cards show a possible pricing layout. Amounts are placeholders, and checkout is not connected.
          </p>
        </div>

        {notice && (
          <div className="max-w-3xl mx-auto mb-8 bg-gray-800 border border-gray-700 rounded-lg p-4 text-sm text-gray-200 text-center">
            {notice}
          </div>
        )}

        <div className="flex justify-center mb-12">
          <div className="bg-gray-800 rounded-lg p-1 flex">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-yellow-500 text-gray-900'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                billingCycle === 'yearly'
                  ? 'bg-yellow-500 text-gray-900'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Yearly
              <span className="ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                Sample
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {plans.map((plan) => {
            const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice
            return (
              <div
                key={plan.id}
                className={`card relative ${
                  plan.popular ? 'ring-2 ring-yellow-500' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-yellow-500 text-gray-900 px-4 py-1 rounded-full text-sm font-semibold">
                      Sample highlight
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-gray-400">/{billingCycle === 'yearly' ? 'year' : 'month'}</span>
                  </div>
                  <p className="text-gray-300">{plan.description}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center">
                      <Check className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handlePlanClick}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.popular
                      ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  Try the prototype
                </button>
              </div>
            )
          })}
        </div>

        <div className="card mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Sample feature comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-4 text-gray-300 font-medium">Feature</th>
                  <th className="text-center py-4 px-4 text-gray-300 font-medium">Free</th>
                  <th className="text-center py-4 px-4 text-gray-300 font-medium">Starter</th>
                  <th className="text-center py-4 px-4 text-gray-300 font-medium">Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-700/50">
                  <td className="py-4 px-4 text-white">Videos per month</td>
                  <td className="py-4 px-4 text-center text-gray-300">3</td>
                  <td className="py-4 px-4 text-center text-gray-300">30</td>
                  <td className="py-4 px-4 text-center text-gray-300">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="py-4 px-4 text-white">Sample voices</td>
                  <td className="py-4 px-4 text-center text-gray-300">2</td>
                  <td className="py-4 px-4 text-center text-gray-300">5</td>
                  <td className="py-4 px-4 text-center text-gray-300">10</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="py-4 px-4 text-white">Video Quality</td>
                  <td className="py-4 px-4 text-center text-gray-300">720p</td>
                  <td className="py-4 px-4 text-center text-gray-300">1080p</td>
                  <td className="py-4 px-4 text-center text-gray-300">4K</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="py-4 px-4 text-white">Watermark</td>
                  <td className="py-4 px-4 text-center text-gray-300">Yes</td>
                  <td className="py-4 px-4 text-center text-gray-300">No</td>
                  <td className="py-4 px-4 text-center text-gray-300">No</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="py-4 px-4 text-white">Batch Generation</td>
                  <td className="py-4 px-4 text-center text-gray-300">No</td>
                  <td className="py-4 px-4 text-center text-gray-300">No</td>
                  <td className="py-4 px-4 text-center text-gray-300">Yes</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="py-4 px-4 text-white">YouTube Auto-upload</td>
                  <td className="py-4 px-4 text-center text-gray-300">No</td>
                  <td className="py-4 px-4 text-center text-gray-300">No</td>
                  <td className="py-4 px-4 text-center text-gray-300">Yes</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-white">Support</td>
                  <td className="py-4 px-4 text-center text-gray-300">Email</td>
                  <td className="py-4 px-4 text-center text-gray-300">Priority</td>
                  <td className="py-4 px-4 text-center text-gray-300">Priority + Phone</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Prototype pricing notes</h2>
            <p className="text-gray-300">What this screen does and does not do</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="card">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                      openFaqs.includes(index) ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaqs.includes(index) && (
                  <p className="text-gray-300 mt-4">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-white mb-4">Want to click through the product UI?</h2>
          <p className="text-gray-300 mb-8">
            Open the create flow with sample data. No plan is purchased.
          </p>
          <button type="button" onClick={handlePlanClick} className="btn-primary text-lg px-8 py-4">
            Try the prototype
          </button>
        </div>
      </div>
    </div>
  )
}

export default Pricing
