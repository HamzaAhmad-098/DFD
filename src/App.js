import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Database, Link2 } from 'lucide-react';

const ERDCRCCards = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [showERD, setShowERD] = useState(true);

  const entities = [
    {
      name: 'Customer',
      color: 'bg-blue-500',
      attributes: [
        { name: 'customer_id', type: 'INT', pk: true, description: 'Unique customer ID' },
        { name: 'first_name', type: 'VARCHAR', description: 'Customer first name' },
        { name: 'last_name', type: 'VARCHAR', description: 'Customer last name' },
        { name: 'phone', type: 'VARCHAR', description: 'Phone number' },
        { name: 'email', type: 'VARCHAR', description: 'Email address' },
        { name: 'created_at', type: 'DATETIME', description: 'Registration timestamp' }
      ],
      responsibilities: [
        'Store customer information',
        'Manage customer authentication',
        'Track registration dates'
      ],
      collaborators: [
        'Cart (1 to Many)',
        'Order (1 to Many)'
      ]
    },
    {
      name: 'Category',
      color: 'bg-green-500',
      attributes: [
        { name: 'category_id', type: 'INT', pk: true, description: 'Unique category ID' },
        { name: 'name', type: 'VARCHAR', description: 'Category name' },
        { name: 'description', type: 'TEXT', description: 'Additional info' },
        { name: 'created_at', type: 'DATETIME', description: 'Timestamp' }
      ],
      responsibilities: [
        'Classify products',
        'Organize product catalog',
        'Provide product grouping'
      ],
      collaborators: [
        'Product (1 to Many)'
      ]
    },
    {
      name: 'Brand',
      color: 'bg-purple-500',
      attributes: [
        { name: 'brand_id', type: 'INT', pk: true, description: 'Unique brand ID' },
        { name: 'name', type: 'VARCHAR', description: 'Brand name' },
        { name: 'created_at', type: 'DATETIME', description: 'Timestamp' }
      ],
      responsibilities: [
        'Store brand information',
        'Link products to manufacturers',
        'Support brand-based filtering'
      ],
      collaborators: [
        'Product (1 to Many)'
      ]
    },
    {
      name: 'Product',
      color: 'bg-orange-500',
      attributes: [
        { name: 'product_id', type: 'INT', pk: true, description: 'Unique product ID' },
        { name: 'name', type: 'VARCHAR', description: 'Product name' },
        { name: 'barcode', type: 'VARCHAR', description: 'Unique barcode' },
        { name: 'price', type: 'DECIMAL', description: 'Selling price' },
        { name: 'stock_qty', type: 'INT', description: 'Quantity available' },
        { name: 'category_id', type: 'INT', fk: true, description: 'References Category' },
        { name: 'brand_id', type: 'INT', fk: true, description: 'References Brand' },
        { name: 'created_at', type: 'DATETIME', description: 'Timestamp' }
      ],
      responsibilities: [
        'Store product details',
        'Manage inventory levels',
        'Link to category and brand',
        'Track pricing information'
      ],
      collaborators: [
        'Category (Many to 1)',
        'Brand (Many to 1)',
        'CartItem (1 to Many)',
        'OrderItem (1 to Many)'
      ]
    },
    {
      name: 'Cart',
      color: 'bg-cyan-500',
      attributes: [
        { name: 'cart_id', type: 'INT', pk: true, description: 'Unique cart ID' },
        { name: 'customer_id', type: 'INT', fk: true, description: 'Cart owner' },
        { name: 'created_at', type: 'DATETIME', description: 'When cart was created' },
        { name: 'status', type: 'ENUM', description: 'active, purchased' }
      ],
      responsibilities: [
        'Store shopping session',
        'Link cart to customer',
        'Track cart status',
        'Manage temporary purchases'
      ],
      collaborators: [
        'Customer (Many to 1)',
        'CartItem (1 to Many)'
      ]
    },
    {
      name: 'CartItem',
      color: 'bg-teal-500',
      attributes: [
        { name: 'cart_item_id', type: 'INT', pk: true, description: 'Unique ID' },
        { name: 'cart_id', type: 'INT', fk: true, description: 'Linked to cart' },
        { name: 'product_id', type: 'INT', fk: true, description: 'Product added' },
        { name: 'quantity', type: 'INT', description: 'Quantity' },
        { name: 'price_at_time', type: 'DECIMAL', description: 'Product price snapshot' }
      ],
      responsibilities: [
        'Store individual cart entries',
        'Track product quantities',
        'Preserve price at add-time',
        'Link products to carts'
      ],
      collaborators: [
        'Cart (Many to 1)',
        'Product (Many to 1)'
      ]
    },
    {
      name: 'Order',
      color: 'bg-red-500',
      attributes: [
        { name: 'order_id', type: 'INT', pk: true, description: 'Unique order ID' },
        { name: 'customer_id', type: 'INT', fk: true, description: 'Customer placing order' },
        { name: 'total_amount', type: 'DECIMAL', description: 'Final amount' },
        { name: 'status', type: 'ENUM', description: 'pending, paid, cancelled' },
        { name: 'created_at', type: 'DATETIME', description: 'Timestamp' }
      ],
      responsibilities: [
        'Record customer orders',
        'Track order status',
        'Calculate total amounts',
        'Link to customer'
      ],
      collaborators: [
        'Customer (Many to 1)',
        'OrderItem (1 to Many)',
        'Payment (1 to 1)'
      ]
    },
    {
      name: 'OrderItem',
      color: 'bg-pink-500',
      attributes: [
        { name: 'order_item_id', type: 'INT', pk: true, description: 'Unique record' },
        { name: 'order_id', type: 'INT', fk: true, description: 'Belongs to order' },
        { name: 'product_id', type: 'INT', fk: true, description: 'Ordered product' },
        { name: 'quantity', type: 'INT', description: 'Quantity sold' },
        { name: 'price', type: 'DECIMAL', description: 'Unit price at purchase' }
      ],
      responsibilities: [
        'Store order line items',
        'Preserve purchase price',
        'Track quantities ordered',
        'Link products to orders'
      ],
      collaborators: [
        'Order (Many to 1)',
        'Product (Many to 1)'
      ]
    },
    {
      name: 'Payment',
      color: 'bg-yellow-500',
      attributes: [
        { name: 'payment_id', type: 'INT', pk: true, description: 'Unique payment record' },
        { name: 'order_id', type: 'INT', fk: true, description: 'Which order was paid' },
        { name: 'amount', type: 'DECIMAL', description: 'Paid amount' },
        { name: 'method', type: 'ENUM', description: 'cash, card, QR, online' },
        { name: 'transaction_id', type: 'VARCHAR', description: 'Bank/online reference' },
        { name: 'payment_date', type: 'DATETIME', description: 'Timestamp' }
      ],
      responsibilities: [
        'Record payment transactions',
        'Store payment methods',
        'Link payment to order',
        'Track transaction references'
      ],
      collaborators: [
        'Order (1 to 1)'
      ]
    }
  ];

  const relationships = [
    { from: 'Category', to: 'Product', type: '1 → M', description: 'One category has many products' },
    { from: 'Brand', to: 'Product', type: '1 → M', description: 'One brand has many products' },
    { from: 'Customer', to: 'Cart', type: '1 → M', description: 'One customer has many carts' },
    { from: 'Cart', to: 'CartItem', type: '1 → M', description: 'One cart contains many cart items' },
    { from: 'Product', to: 'CartItem', type: '1 → M', description: 'One product appears in many cart items' },
    { from: 'Customer', to: 'Order', type: '1 → M', description: 'One customer places many orders' },
    { from: 'Order', to: 'OrderItem', type: '1 → M', description: 'One order contains many order items' },
    { from: 'Product', to: 'OrderItem', type: '1 → M', description: 'One product appears in many order items' },
    { from: 'Order', to: 'Payment', type: '1 → 1', description: 'One order has exactly one payment' }
  ];

  const CRCCard = ({ entity, isExpanded, onToggle }) => (
    <div className={`${entity.color} rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${isExpanded ? 'col-span-2' : ''}`}>
      <div 
        className="p-4 cursor-pointer hover:opacity-90 transition-opacity"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Database size={20} />
            {entity.name}
          </h3>
          {isExpanded ? <ChevronUp className="text-white" /> : <ChevronDown className="text-white" />}
        </div>
      </div>
      
      {isExpanded && (
        <div className="bg-white p-4">
          {/* Attributes Section */}
          <div className="mb-4">
            <h4 className="font-bold text-gray-800 mb-2 text-lg border-b-2 border-gray-300 pb-1">
              Attributes
            </h4>
            <div className="space-y-1">
              {entity.attributes.map((attr, idx) => (
                <div key={idx} className="text-sm flex items-start gap-2">
                  <span className={`font-mono px-2 py-0.5 rounded text-xs ${
                    attr.pk ? 'bg-yellow-200 text-yellow-800' : 
                    attr.fk ? 'bg-blue-200 text-blue-800' : 
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {attr.pk ? 'PK' : attr.fk ? 'FK' : attr.type}
                  </span>
                  <div className="flex-1">
                    <span className="font-semibold text-gray-800">{attr.name}</span>
                    <span className="text-gray-600 text-xs block">{attr.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Responsibilities Section */}
          <div className="mb-4">
            <h4 className="font-bold text-gray-800 mb-2 text-lg border-b-2 border-gray-300 pb-1">
              Responsibilities
            </h4>
            <ul className="list-disc list-inside space-y-1">
              {entity.responsibilities.map((resp, idx) => (
                <li key={idx} className="text-sm text-gray-700">{resp}</li>
              ))}
            </ul>
          </div>

          {/* Collaborators Section */}
          <div>
            <h4 className="font-bold text-gray-800 mb-2 text-lg border-b-2 border-gray-300 pb-1 flex items-center gap-2">
              <Link2 size={16} />
              Collaborators
            </h4>
            <ul className="space-y-1">
              {entity.collaborators.map((collab, idx) => (
                <li key={idx} className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded">
                  {collab}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );

  const ERDiagram = () => (
    <svg viewBox="0 0 1400 1000" className="w-full h-auto bg-white rounded-lg shadow-lg border-2 border-gray-300">
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#374151" />
        </marker>
      </defs>

      {/* Title */}
      <text x="700" y="30" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#1e40af">
        Entity Relationship Diagram
      </text>

      {/* Entities */}
      {/* Customer */}
      <rect x="50" y="100" width="200" height="180" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" rx="5"/>
      <text x="150" y="125" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Customer</text>
      <line x1="50" y1="135" x2="250" y2="135" stroke="white" strokeWidth="2"/>
      <text x="60" y="155" fontSize="11" fill="white" fontWeight="bold">PK customer_id</text>
      <text x="60" y="175" fontSize="11" fill="white">first_name</text>
      <text x="60" y="190" fontSize="11" fill="white">last_name</text>
      <text x="60" y="205" fontSize="11" fill="white">phone</text>
      <text x="60" y="220" fontSize="11" fill="white">email</text>
      <text x="60" y="235" fontSize="11" fill="white">created_at</text>

      {/* Category */}
      <rect x="350" y="100" width="200" height="150" fill="#10b981" stroke="#059669" strokeWidth="2" rx="5"/>
      <text x="450" y="125" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Category</text>
      <line x1="350" y1="135" x2="550" y2="135" stroke="white" strokeWidth="2"/>
      <text x="360" y="155" fontSize="11" fill="white" fontWeight="bold">PK category_id</text>
      <text x="360" y="175" fontSize="11" fill="white">name</text>
      <text x="360" y="190" fontSize="11" fill="white">description</text>
      <text x="360" y="205" fontSize="11" fill="white">created_at</text>

      {/* Brand */}
      <rect x="650" y="100" width="200" height="130" fill="#8b5cf6" stroke="#6d28d9" strokeWidth="2" rx="5"/>
      <text x="750" y="125" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Brand</text>
      <line x1="650" y1="135" x2="850" y2="135" stroke="white" strokeWidth="2"/>
      <text x="660" y="155" fontSize="11" fill="white" fontWeight="bold">PK brand_id</text>
      <text x="660" y="175" fontSize="11" fill="white">name</text>
      <text x="660" y="190" fontSize="11" fill="white">created_at</text>

      {/* Product */}
      <rect x="950" y="100" width="220" height="180" fill="#f97316" stroke="#c2410c" strokeWidth="2" rx="5"/>
      <text x="1060" y="125" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Product</text>
      <line x1="950" y1="135" x2="1170" y2="135" stroke="white" strokeWidth="2"/>
      <text x="960" y="155" fontSize="11" fill="white" fontWeight="bold">PK product_id</text>
      <text x="960" y="175" fontSize="11" fill="white">name, barcode</text>
      <text x="960" y="190" fontSize="11" fill="white">price, stock_qty</text>
      <text x="960" y="205" fontSize="11" fill="white" fontWeight="bold">FK category_id</text>
      <text x="960" y="220" fontSize="11" fill="white" fontWeight="bold">FK brand_id</text>
      <text x="960" y="235" fontSize="11" fill="white">created_at</text>

      {/* Cart */}
      <rect x="50" y="400" width="200" height="140" fill="#06b6d4" stroke="#0891b2" strokeWidth="2" rx="5"/>
      <text x="150" y="425" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Cart</text>
      <line x1="50" y1="435" x2="250" y2="435" stroke="white" strokeWidth="2"/>
      <text x="60" y="455" fontSize="11" fill="white" fontWeight="bold">PK cart_id</text>
      <text x="60" y="475" fontSize="11" fill="white" fontWeight="bold">FK customer_id</text>
      <text x="60" y="490" fontSize="11" fill="white">created_at</text>
      <text x="60" y="505" fontSize="11" fill="white">status</text>

      {/* CartItem */}
      <rect x="350" y="400" width="220" height="150" fill="#14b8a6" stroke="#0d9488" strokeWidth="2" rx="5"/>
      <text x="460" y="425" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">CartItem</text>
      <line x1="350" y1="435" x2="570" y2="435" stroke="white" strokeWidth="2"/>
      <text x="360" y="455" fontSize="11" fill="white" fontWeight="bold">PK cart_item_id</text>
      <text x="360" y="475" fontSize="11" fill="white" fontWeight="bold">FK cart_id</text>
      <text x="360" y="490" fontSize="11" fill="white" fontWeight="bold">FK product_id</text>
      <text x="360" y="505" fontSize="11" fill="white">quantity</text>
      <text x="360" y="520" fontSize="11" fill="white">price_at_time</text>

      {/* Order */}
      <rect x="50" y="700" width="200" height="150" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" rx="5"/>
      <text x="150" y="725" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Order</text>
      <line x1="50" y1="735" x2="250" y2="735" stroke="white" strokeWidth="2"/>
      <text x="60" y="755" fontSize="11" fill="white" fontWeight="bold">PK order_id</text>
      <text x="60" y="775" fontSize="11" fill="white" fontWeight="bold">FK customer_id</text>
      <text x="60" y="790" fontSize="11" fill="white">total_amount</text>
      <text x="60" y="805" fontSize="11" fill="white">status</text>
      <text x="60" y="820" fontSize="11" fill="white">created_at</text>

      {/* OrderItem */}
      <rect x="350" y="700" width="220" height="150" fill="#ec4899" stroke="#be185d" strokeWidth="2" rx="5"/>
      <text x="460" y="725" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">OrderItem</text>
      <line x1="350" y1="735" x2="570" y2="735" stroke="white" strokeWidth="2"/>
      <text x="360" y="755" fontSize="11" fill="white" fontWeight="bold">PK order_item_id</text>
      <text x="360" y="775" fontSize="11" fill="white" fontWeight="bold">FK order_id</text>
      <text x="360" y="790" fontSize="11" fill="white" fontWeight="bold">FK product_id</text>
      <text x="360" y="805" fontSize="11" fill="white">quantity</text>
      <text x="360" y="820" fontSize="11" fill="white">price</text>

      {/* Payment */}
      <rect x="650" y="700" width="220" height="150" fill="#eab308" stroke="#a16207" strokeWidth="2" rx="5"/>
      <text x="760" y="725" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">Payment</text>
      <line x1="650" y1="735" x2="870" y2="735" stroke="white" strokeWidth="2"/>
      <text x="660" y="755" fontSize="11" fill="white" fontWeight="bold">PK payment_id</text>
      <text x="660" y="775" fontSize="11" fill="white" fontWeight="bold">FK order_id</text>
      <text x="660" y="790" fontSize="11" fill="white">amount</text>
      <text x="660" y="805" fontSize="11" fill="white">method</text>
      <text x="660" y="820" fontSize="11" fill="white">transaction_id</text>

      {/* Relationships */}
      {/* Category -> Product (1:M) */}
      <path d="M 550 175 L 950 190" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="720" y="170" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="920" y="185" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Brand -> Product (1:M) */}
      <path d="M 750 230 L 950 230" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="760" y="220" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="920" y="225" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Customer -> Cart (1:M) */}
      <path d="M 150 280 L 150 400" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="160" y="330" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="160" y="385" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Cart -> CartItem (1:M) */}
      <path d="M 250 470 L 350 475" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="260" y="465" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="320" y="470" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Product -> CartItem (1:M) */}
      <path d="M 1060 280 L 1060 350 L 570 475" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="1070" y="300" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="580" y="470" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Customer -> Order (1:M) */}
      <path d="M 150 280 L 150 700" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="135" y="490" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="135" y="685" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Order -> OrderItem (1:M) */}
      <path d="M 250 775 L 350 775" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="260" y="765" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="320" y="770" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Product -> OrderItem (1:M) */}
      <path d="M 1060 280 L 1060 650 L 570 775" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="1070" y="450" fontSize="12" fill="#374151" fontWeight="bold">1</text>
      <text x="580" y="770" fontSize="12" fill="#374151" fontWeight="bold">M</text>

      {/* Order -> Payment (1:1) */}
      <path d="M 250 775 L 650 775" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
      <text x="430" y="765" fontSize="12" fill="#374151" fontWeight="bold">1 : 1</text>

      {/* Legend */}
      <rect x="950" y="400" width="400" height="200" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="2" rx="5"/>
      <text x="1150" y="425" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1f2937">Relationship Legend</text>
      <text x="965" y="455" fontSize="13" fill="#374151">• 1 : M = One-to-Many</text>
      <text x="965" y="480" fontSize="13" fill="#374151">• 1 : 1 = One-to-One</text>
      <text x="965" y="505" fontSize="13" fill="#374151">• PK = Primary Key</text>
      <text x="965" y="530" fontSize="13" fill="#374151">• FK = Foreign Key</text>
      <text x="965" y="560" fontSize="12" fill="#6b7280" fontStyle="italic">Arrow points from parent to child entity</text>
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Online Shopping Portal - Database Design
          </h1>
          <p className="text-gray-600 mb-4">
            Complete Entity-Relationship Diagram with CRC (Class-Responsibility-Collaborator) Cards
          </p>
          
          {/* View Toggle */}
          <div className="flex gap-4">
            <button
              onClick={() => setShowERD(true)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                showERD
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              ERD View
            </button>
            <button
              onClick={() => setShowERD(false)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                !showERD
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              CRC Cards View
            </button>
          </div>
        </div>

        {/* Content */}
        {showERD ? (
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Entity Relationship Diagram</h2>
            <ERDiagram />
          </div>
        ) : (
          <div>
            <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">CRC Cards</h2>
              <p className="text-gray-600 text-sm">Click on any card to expand and view details</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {entities.map((entity, idx) => (
                <CRCCard
                  key={idx}
                  entity={entity}
                  isExpanded={expandedCard === idx}
                  onToggle={() => setExpandedCard(expandedCard === idx ? null : idx)}
                />
              ))}
            </div>

            {/* Relationships Summary */}
            <div className="mt-6 bg-white rounded-lg shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Link2 size={24} />
                Complete Relationships Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relationships.map((rel, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-indigo-700">{rel.from}</span>
                      <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {rel.type}
                      </span>
                      <span className="font-bold text-indigo-700">{rel.to}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{rel.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Database Schema Summary */}
        <div className="mt-6 bg-white rounded-lg shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Database Schema Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">9</div>
              <div className="text-gray-700 font-semibold">Total Entities</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">9</div>
              <div className="text-gray-700 font-semibold">Total Relationships</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">58</div>
              <div className="text-gray-700 font-semibold">Total Attributes</div>
            </div>
          </div>

          {/* Key Points */}
          <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border-l-4 border-amber-500">
            <h4 className="font-bold text-gray-800 mb-2">Key Design Features:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ <strong>Cart & CartItem:</strong> Separate entities allow multiple products per cart with individual quantities</li>
              <li>✓ <strong>Order & OrderItem:</strong> Similar pattern for order details with price preservation at purchase time</li>
              <li>✓ <strong>Price Snapshot:</strong> Both CartItem and OrderItem store price_at_time to handle price changes</li>
              <li>✓ <strong>Category & Brand:</strong> Dual classification system for flexible product organization</li>
              <li>✓ <strong>Order-Payment 1:1:</strong> Each order has exactly one payment record for transaction tracking</li>
              <li>✓ <strong>Customer History:</strong> Customer links to both Cart and Order for complete activity tracking</li>
              <li>✓ <strong>Stock Management:</strong> Product entity includes stock_qty for inventory control</li>
              <li>✓ <strong>Status Tracking:</strong> Cart (active/purchased) and Order (pending/paid/cancelled) status enums</li>
            </ul>
          </div>

          {/* CRC Methodology Info */}
          <div className="mt-4 bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border-l-4 border-cyan-500">
            <h4 className="font-bold text-gray-800 mb-2">About CRC Cards:</h4>
            <p className="text-sm text-gray-700 mb-2">
              CRC (Class-Responsibility-Collaborator) cards are an object-oriented design technique that helps visualize:
            </p>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• <strong>Class/Entity Name:</strong> The database table or entity</li>
              <li>• <strong>Responsibilities:</strong> What data the entity stores and manages</li>
              <li>• <strong>Collaborators:</strong> Which other entities this entity relates to (with cardinality)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ERDCRCCards;