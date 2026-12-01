<?php

// Builds a demo shop database: 60 days of orders and a few failed jobs.
$path = $argv[1];
@unlink($path);
$db = new PDO('sqlite:'.$path);
$db->exec('CREATE TABLE orders (id INTEGER PRIMARY KEY, day TEXT NOT NULL, status TEXT NOT NULL, total REAL NOT NULL, customer_email TEXT)');
$db->exec('CREATE TABLE failed_jobs (id INTEGER PRIMARY KEY, uuid TEXT, queue TEXT, payload TEXT, exception TEXT, failed_at TEXT)');
mt_srand(42);
$ins = $db->prepare('INSERT INTO orders (day, status, total, customer_email) VALUES (?, ?, ?, ?)');
$db->beginTransaction();
for ($d = 59; $d >= 0; $d--) {
    $day = date('Y-m-d', strtotime("-$d days"));
    $n = 10 + (int) round((59 - $d) * 0.35) + mt_rand(0, 9) + (in_array(date('N', strtotime($day)), ['6', '7']) ? 6 : 0);
    for ($i = 0; $i < $n; $i++) {
        $r = mt_rand(1, 100);
        $status = $r <= 82 ? 'paid' : ($r <= 92 ? 'refunded' : 'failed');
        $ins->execute([$day, $status, round(mt_rand(1800, 16000) / 100, 2), 'customer'.mt_rand(1, 400).'@shop.test']);
    }
}
$db->commit();
$fj = $db->prepare('INSERT INTO failed_jobs (uuid, queue, payload, exception, failed_at) VALUES (?, ?, ?, ?, ?)');
foreach (['SendInvoice', 'SyncStock', 'SendInvoice'] as $i => $job) {
    $fj->execute([bin2hex(random_bytes(8)), 'default', '{"job":"'.$job.'"}', 'Connection timed out', date('Y-m-d H:i:s', strtotime("-{$i} hours"))]);
}
echo $db->query('SELECT count(*) FROM orders')->fetchColumn(), " orders\n";
