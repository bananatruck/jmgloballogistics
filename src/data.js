import {
  Anchor, Box, ClipboardCheck, Plane, ShieldCheck, Truck, Warehouse,
} from 'lucide-react'

export const services = [
  {
    title: 'Ocean Freight',
    icon: Anchor,
    code: '01 / SEA',
    summary: 'Cost-effective sea transportation for bulk shipments worldwide with full and partial load options.',
    features: ['FCL & LCL Services', 'Door-to-Door Delivery', 'Real-time Tracking', 'Competitive Rates'],
  },
  {
    title: 'Air Freight',
    icon: Plane,
    code: '02 / AIR',
    summary: 'Fast, secure air transportation for time-sensitive and high-value cargo with express delivery options.',
    features: ['Express Delivery', 'Temperature Controlled', 'Dangerous Goods Handling', 'Charter Services'],
  },
  {
    title: 'Ground Transportation',
    icon: Truck,
    code: '03 / ROAD',
    summary: 'Reliable land transportation including trucking, rail freight, and last-mile delivery services.',
    features: ['Trucking Services', 'Rail Freight', 'Last-Mile Delivery', 'Cross-Border Transport'],
  },
  {
    title: 'Warehousing & Distribution',
    icon: Warehouse,
    code: '04 / STORE',
    summary: 'Secure storage facilities and distribution centers with modern inventory and fulfillment services.',
    features: ['Inventory Management', 'Order Fulfillment', 'Pick & Pack', 'Cross-Docking'],
  },
  {
    title: 'Customs Clearance',
    icon: ClipboardCheck,
    code: '05 / CLEAR',
    summary: 'Expert customs brokerage ensuring smooth clearance through every regulatory requirement.',
    features: ['Documentation Support', 'Duty Optimization', 'Compliance Management', 'Trade Consulting'],
  },
  {
    title: 'Cargo Insurance',
    icon: ShieldCheck,
    code: '06 / COVER',
    summary: 'Comprehensive cargo insurance protecting valuable shipments against loss or damage in transit.',
    features: ['Full Coverage Options', 'Claims Processing', 'Risk Assessment', 'Marine Insurance'],
  },
]

const c = (name, type, length, height, width, doorHeight, doorWidth, tare, volume, maxCargo, description) => ({
  name, type, length, height, width, doorHeight, doorWidth, tare, volume, maxCargo, description,
})

export const containers = [
  c("20ft Conventional End Opening Container", 'dry', ["19' 4\"", "20' 0\""], ["7' 10\"", "8' 6\""], ["7' 8\"", "8' 0\""], "7' 6\"", "7' 8\"", '4900 lbs', '1170 Cft', '48058 lbs', 'Most common container for general cargo shipments worldwide'),
  c("40ft Conventional End Opening Container", 'dry', ["39' 5\"", "40' 0\""], ["7' 10\"", "8' 6\""], ["7' 8\"", "8' 0\""], "7' 6\"", "7' 8\"", '8200 lbs', '2389 Cft', '59000 lbs', 'Large capacity container ideal for voluminous cargo shipments'),
  c("20ft High Cube End Opening Container", 'high cube', ["19' 4\"", "19' 10\""], ["8' 10\"", "9' 6\""], ["7' 8\"", "8' 0\""], "8' 6\"", "7' 8\"", '5290 lbs', '1320 Cft', '47610 lbs', 'Extra height container perfect for oversized cargo'),
  c("40ft High Cube End Opening Container", 'high cube', ["39' 5\"", "40' 0\""], ["8' 10\"", "9' 6\""], ["7' 8\"", "8' 0\""], "8' 6\"", "7' 8\"", '8800 lbs', '2693 Cft', '58400 lbs', 'Maximum volume capacity for large cargo shipments'),
  c("20ft Side Access Container", 'dry', ["19' 4\"", "20' 0\""], ["8' 10\"", "9' 6\""], ["7' 8\"", "8' 0\""], "8' 6\"", "7' 8\"", '5030 lbs', '1320 Cft', '47870 lbs', 'Side access doors for convenient loading and unloading'),
  c("20ft Refrigerated Container", 'refrigerated', ["17' 8\"", "19' 10\""], ["7' 5\"", "8' 6\""], ["7' 5\"", "8' 0\""], "7' 3\"", "7' 5\"", '7000 lbs', '1010 Cft', '60200 lbs', 'Temperature-controlled container for perishable goods'),
  c("40ft Refrigerated Container", 'refrigerated', ["37' 8\"", "40' 0\""], ["7' 2\"", "8' 6\""], ["7' 5\"", "8' 0\""], "7' 0\"", "7' 5\"", '9590 lbs', '2051 Cft', '57610 lbs', 'Large refrigerated container for bulk perishable shipments'),
  c("40ft High Cube Refrigerated Container", 'refrigerated', ["37' 8\"", "40' 0\""], ["8' 2\"", "9' 6\""], ["7' 5\"", "8' 0\""], "8' 0\"", "7' 6\"", '9900 lbs', '2351 Cft', '30480 lbs', 'High cube reefer for maximum temperature-controlled capacity'),
  c("20ft Flat Rack Container", 'flat rack', ["18' 5\"", "19' 10\""], ["7' 4\"", "8' 6\""], ["7' 3\"", "8' 0\""], '-', '-', '5600 lbs', '-', '47900 lbs', 'Open platform for oversized cargo that cannot fit in standard containers'),
  c("40ft Flat Rack Container", 'flat rack', ["39' 7\"", "40' 0\""], ["6' 5\"", "8' 6\""], ["6' 10\"", "8' 0\""], '-', '-', '12080 lbs', '-', '85800 lbs', 'Large flat rack for heavy machinery and oversized equipment'),
  c("20ft Flat Rack Collapsible Container", 'flat rack', ["18' 6\"", "19' 10\""], ["7' 4\"", "8' 6\""], ["7' 3\"", "8' 0\""], '-', '-', '6060 lbs', '-', '49937 lbs', 'Collapsible flat rack for efficient return shipping when empty'),
  c("40ft Flat Rack Collapsible Container", 'flat rack', ["39' 7\"", "40' 0\""], ["6' 5\"", "8' 6\""], ["6' 10\"", "8' 0\""], '-', '-', '12800 lbs', '-', '85800 lbs', 'Large collapsible flat rack for maximum cargo capacity'),
  c("20ft Platform Container", 'platform', ['-', "19' 10\""], ['-', "1' 10\""], ['-', "8' 0\""], '-', '-', '6060 lbs', '-', '52900 lbs', 'Basic platform for heavy machinery and construction equipment'),
  c("40ft Platform Container", 'platform', ['-', "40' 0\""], ['-', "1' 10\""], ['-', "8' 0\""], '-', '-', '12800 lbs', '-', '86400 lbs', 'Large platform container for heavy industrial equipment'),
  c("20ft Open Top Container", 'open top', ["19' 4\"", "20' 0\""], ["7' 8\"", "8' 6\""], ["7' 7\"", "8' 0\""], "7' 2\"", "7' 6\"", '5300 lbs', '1100 Cft', '47600 lbs', 'Open top container for cargo that requires top loading'),
  c("40ft Open Top Container", 'open top', ["39' 5\"", "40' 0\""], ["7' 8\"", "8' 6\""], ["7' 8\"", "8' 0\""], "7' 5\"", "7' 8\"", '8500 lbs', '2393 Cft', '58700 lbs', 'Large open top container for bulk cargo and oversized items'),
  c("20ft Tank Container", 'tank', ["20' 0\"", "20' 0\""], ["8' 6\"", "9' 6\""], ["8' 0\"", "8' 0\""], '-', '-', '8400 lbs', '900 Cft', '58600 lbs', 'Specialized tank container for liquid cargo transport'),
]

export const filters = ['all', 'dry', 'refrigerated', 'high cube', 'flat rack', 'platform', 'open top', 'tank']

export const processSteps = [
  ['01', 'Quote Request', 'Submit your shipment details for a competitive quote'],
  ['02', 'Booking', 'Confirm your booking and provide necessary documentation'],
  ['03', 'Shipping', 'We handle pickup, transport, and customs clearance'],
  ['04', 'Delivery', 'Safe delivery to your destination with tracking updates'],
]

export const trustStats = [
  ['14+', 'Years of Experience'],
  ['250+', 'Global Partners'],
  ['98%', 'On-time Delivery'],
  ['24/7', 'Customer Support'],
]

export const serviceIcon = Box
