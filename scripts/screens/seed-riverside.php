<?php
// Demo data for website screenshots. Test database only (merchant_system_laravel_test_claude).
// Usage: php seed-riverside.php D:\darajo-integrity-work

$root = $argv[1];
require $root.'/vendor/autoload.php';
$app = require $root.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\Branch;
use App\Models\Business;
use App\Models\Order;
use App\Models\PaymentAccount;
use App\Models\Product;
use App\Models\RestaurantTable;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Support\Facades\DB;

$db = DB::connection()->getDatabaseName();
if ($db !== 'merchant_system_laravel_test_claude') {
    fwrite(STDERR, "Refusing: database is $db\n");
    exit(1);
}
if (Business::where('name', 'Riverside Cafe')->exists()) {
    echo "Riverside Cafe already exists\n";
    exit(0);
}

$pw = 'Demo-'.bin2hex(random_bytes(4));

$biz = Business::create([
    'name' => 'Riverside Cafe', 'business_type' => 'cafe', 'currency' => 'USD', 'is_active' => true,
    'city' => 'Mogadishu', 'country' => 'Somalia', 'phone' => '+252 61 000 0000',
]);
$hodan = Branch::create(['business_id' => $biz->id, 'name' => 'Hodan', 'location' => 'Hodan, Mogadishu', 'is_active' => true]);
$waberi = Branch::create(['business_id' => $biz->id, 'name' => 'Waberi', 'location' => 'Waberi, Mogadishu', 'is_active' => true]);

$mk = fn ($name, $username, $role, $extra = []) => User::create(array_merge([
    'business_id' => $biz->id, 'branch_id' => $hodan->id, 'name' => $name, 'username' => $username,
    'role' => $role, 'password' => bcrypt($pw), 'is_active' => true, 'must_change_password' => false,
], $extra));
$owner = $mk('Faadumo Warsame', 'riverside_owner', 'owner');
$cashier = $mk('Amina Yusuf', 'riverside_cashier', 'cashier');
$waiter = $mk('Yusuf Omar', 'riverside_waiter', 'worker', ['department' => 'food_beverage', 'position' => 'Waiter']);

$menu = [
    ['Shaah', 50, 'Tea and coffee'], ['Spiced tea', 75, 'Tea and coffee'], ['Coffee', 100, 'Tea and coffee'],
    ['Cappuccino', 175, 'Tea and coffee'], ['Sambuusa', 50, 'Breakfast'], ['Canjeero', 150, 'Breakfast'],
    ['Foul', 300, 'Breakfast'], ['Bariis iyo hilib', 500, 'Lunch'], ['Baasto', 400, 'Lunch'],
    ['Fresh juice', 125, 'Juice'], ['Mango juice', 150, 'Juice'], ['Water', 25, 'Juice'],
];
$products = [];
foreach ($menu as [$name, $price, $cat]) {
    $products[$name] = Product::create([
        'business_id' => $biz->id, 'name' => $name, 'price' => $price, 'cost' => (int) round($price * 0.4),
        'category' => $cat, 'is_active' => true, 'track_stock' => false, 'stock_qty' => 0,
        'modifiers' => $name === 'Shaah' ? ['No sugar', 'Extra milk'] : null,
    ]);
}
foreach (['Milk powder 400 g' => [6, 450], 'Sugar 1 kg' => [42, 120], 'Coffee beans 1 kg' => [18, 900]] as $n => [$q, $p]) {
    Product::create(['business_id' => $biz->id, 'name' => $n, 'price' => $p, 'cost' => (int) ($p * 0.7),
        'category' => 'Supplies', 'is_active' => true, 'track_stock' => true, 'stock_qty' => $q]);
}

foreach ([$hodan, $waberi] as $b) {
    for ($i = 1; $i <= 8; $i++) {
        RestaurantTable::create(['business_id' => $biz->id, 'branch_id' => $b->id, 'table_no' => (string) $i,
            'kind' => 'table', 'seats' => 4, 'token' => 't'.bin2hex(random_bytes(6)), 'is_active' => true]);
    }
}

foreach (['cash' => 'Cash', 'evcplus' => 'EVC Plus', 'edahab' => 'eDahab'] as $prov => $label) {
    PaymentAccount::create(['business_id' => $biz->id, 'provider' => $prov, 'label' => $label, 'is_active' => true,
        'account_number' => $prov === 'cash' ? null : '61 000 0000']);
}

// Today's earlier sales: 41 at Hodan, some at Waberi. Fixed amounts so totals are stable.
$items = ['Shaah' => 50, 'Coffee' => 100, 'Sambuusa' => 50, 'Canjeero' => 150, 'Foul' => 300,
    'Bariis iyo hilib' => 500, 'Fresh juice' => 125, 'Cappuccino' => 175];
$names = array_keys($items);
$methods = ['cash', 'evcplus', 'cash', 'evcplus', 'edahab'];
$labels = ['cash' => 'Cash', 'evcplus' => 'EVC Plus', 'edahab' => 'eDahab'];
$seq = 0;
$sale = function (Branch $b, int $n, \Carbon\Carbon $at) use (&$seq, $biz, $cashier, $products, $items, $names, $methods, $labels) {
    $seq++;
    $lines = [[$names[$n % 8], 1 + ($n % 3)], [$names[($n * 3 + 1) % 8], 1 + ($n % 2)]];
    $total = 0;
    foreach ($lines as [$nm, $q]) {
        $total += $items[$nm] * $q;
    }
    $m = $methods[$n % 5];
    $o = Order::create([
        'branch_id' => $b->id, 'cashier_id' => $cashier->id, 'order_no' => $at->format('ymd').'-'.strtoupper(bin2hex(random_bytes(3))),
        'seq_no' => $seq, 'order_type' => 'dine_in', 'table_label' => 'Table '.(1 + $n % 8), 'pricing_mode' => 'retail',
        'subtotal' => $total, 'tax_amount' => 0, 'discount_amount' => 0, 'delivery_fee' => 0, 'total_amount' => $total,
        'status' => 'paid', 'payment_method' => $m,
    ]);
    foreach ($lines as [$nm, $q]) {
        $o->items()->create(['product_id' => $products[$nm]->id, 'name' => $nm, 'unit_price' => $items[$nm],
            'unit_cost' => (int) round($items[$nm] * 0.4), 'quantity' => $q, 'line_total' => $items[$nm] * $q, 'discount' => 0]);
    }
    Transaction::create(['branch_id' => $b->id, 'order_id' => $o->id, 'collected_by' => $cashier->id, 'amount' => $total,
        'currency' => 'USD', 'provider' => $m, 'method_label' => $labels[$m], 'reference_id' => 'SEED-'.bin2hex(random_bytes(5)), 'status' => 'success']);
    DB::table('orders')->where('id', $o->id)->update(['created_at' => $at, 'updated_at' => $at]);
    DB::table('order_items')->where('order_id', $o->id)->update(['created_at' => $at, 'updated_at' => $at]);
    DB::table('transactions')->where('order_id', $o->id)->update(['created_at' => $at, 'updated_at' => $at]);
};

// Past six days, both branches, so charts have a shape.
for ($d = 6; $d >= 1; $d--) {
    $count = 30 + ($d * 7) % 13;
    for ($i = 0; $i < $count; $i++) {
        $sale($i % 3 ? $hodan : $waberi, $i + $d, now()->subDays($d)->setTime(7, 0)->addMinutes($i * 17));
    }
}
// Today: the business counter must reach 41 before order 0042.
$seq = 0;
DB::table('orders')->update(['seq_no' => null]);
for ($i = 0; $i < 41; $i++) {
    $sale($i % 4 ? $hodan : $waberi, $i, now()->startOfDay()->setTime(6, 30)->addMinutes($i * 10));
}
$off = (int) DB::table('orders')->max('seq_no') - 41;
DB::statement('UPDATE orders SET seq_no = seq_no - ? WHERE seq_no IS NOT NULL', [$off]);
DB::table('businesses')->where('id', $biz->id)->update(['order_seq' => 41]);

// The same 41 sales as settled waiter tickets, so the next ticket is #0042 too.
foreach (Order::whereNotNull('seq_no')->orderBy('seq_no')->get() as $o) {
    DB::table('restaurant_orders')->insert([
        'ticket' => $o->seq_no, 'sale_no' => $o->seq_no, 'business_id' => $biz->id, 'branch_id' => $o->branch_id,
        'table_no' => str_replace('Table ', '', (string) $o->table_label), 'served_by' => $waiter->id,
        'status' => 'served', 'total' => $o->total_amount, 'settle_method' => $o->payment_method,
        'settled_at' => $o->created_at, 'pos_order_id' => $o->id, 'token' => bin2hex(random_bytes(8)),
        'created_at' => $o->created_at, 'updated_at' => $o->created_at,
    ]);
}

DB::table('businesses')->where('id', $biz->id)->update(['subscription_status' => 'active', 'plan' => 'standard',
    'subscription_renews_at' => now()->addMonths(2), 'billing_cycle' => 'monthly']);

// A few regulars who buy on Deyn.
$credit = app(\App\Services\CreditService::class);
foreach ([['Hodan Abdi', '610000101', 1850, 500], ['Mohamed Farah', '610000102', 920, 0], ['Sahra Ali', '610000103', 2400, 1000], ['Abdirahman Nur', '610000104', 600, 0]] as $i => [$nm, $ph, $owe, $paid]) {
    $c = \App\Models\Customer::create(['business_id' => $biz->id, 'name' => $nm, 'phone' => $ph, 'credit_limit' => 5000,
        'first_seen' => now()->subDays(40), 'last_seen' => now()->subDays($i + 1), 'visit_count' => 12 + $i * 5]);
    $credit->charge($biz->id, $c->id, null, $hodan->id, $owe, $cashier->id, null, 'Tea and breakfast this week');
    if ($paid) {
        \App\Models\CreditEntry::create(['business_id' => $biz->id, 'customer_id' => $c->id, 'branch_id' => $hodan->id,
            'type' => 'payment', 'amount' => $paid, 'method' => 'evcplus', 'note' => 'Part payment', 'created_by' => $cashier->id]);
    }
}

file_put_contents($argv[2] ?? (__DIR__.'/riverside-logins.txt'), "Riverside Cafe demo (test DB only)\nowner: riverside_owner\ncashier: riverside_cashier\nwaiter: riverside_waiter\npassword: $pw\n");
echo "Seeded Riverside Cafe (business {$biz->id}). Logins in riverside-logins.txt\n";
echo 'Hodan today: $'.number_format(DB::table('transactions')->where('branch_id', $hodan->id)->whereDate('created_at', today())->sum('amount') / 100, 2)."\n";
