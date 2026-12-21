<?php
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','secure'=>!empty($_SERVER['HTTPS'])]);
session_start();
header('Content-Type: application/json');
function out($d,$c=200){http_response_code($c);echo json_encode($d);exit;}
set_exception_handler(function($e){error_log($e);out(['error'=>'Server error. Try again.'],500);});
$db=new PDO('mysql:host='.(getenv('DB_HOST')?:'127.0.0.1').';dbname='.(getenv('DB_NAME')?:'nexride').';charset=utf8mb4',getenv('DB_USER')?:'root',getenv('DB_PASS')?:'',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
function q($sql,$p=[]){global $db;$s=$db->prepare($sql);$s->execute($p);return $s;}
$r=$_GET['r']??'';$in=[];
if($_SERVER['REQUEST_METHOD']==='POST'){
  if(($_SERVER['HTTP_X_REQUESTED_WITH']??'')!=='fetch')out(['error'=>'Forbidden'],403);
  $in=json_decode(file_get_contents('php://input'),true)?:[];
}
function need($keys){global $in;$e=[];
  $rules=['mobile'=>'/^[6-9]\d{9}$/','pin'=>'/^[1-9]\d{5}$/','password'=>'/^(?=.*[A-Za-z])(?=.*\d).{8,72}$/'];
  foreach($keys as $k){$v=$in[$k]??'';$v=is_string($v)?trim($v):'';
    if($v===''||strlen($v)>500)$e[$k]='Required (up to 500 characters)';
    elseif(($k==='email'&&!filter_var($v,FILTER_VALIDATE_EMAIL))||(isset($rules[$k])&&!preg_match($rules[$k],$v)))$e[$k]='Invalid value';
    $in[$k]=$v;}
  if($e)out(['errors'=>$e],422);
  return array_map(fn($k)=>$in[$k],$keys);
}
$uid=$_SESSION['uid']??null;
$post=$_SERVER['REQUEST_METHOD']==='POST';
if($r==='products')out(q('SELECT * FROM products')->fetchAll());
if($r==='me'){ if(!$uid)out(['error'=>'Not logged in'],401);
  out(['user'=>q('SELECT name,email,role FROM users WHERE id=?',[$uid])->fetch(),'orders'=>q('SELECT id,total,status FROM orders WHERE user_id=? ORDER BY id DESC',[$uid])->fetchAll()]);}
if(!$post)out(['error'=>'Not found'],404);
if($r==='register'){[$n,$em,$pw]=need(['name','email','password']);
  if(q('SELECT 1 FROM users WHERE email=?',[$em])->fetch())out(['errors'=>['email'=>'Already registered']],422);
  q('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)',[$n,$em,password_hash($pw,PASSWORD_DEFAULT)]);
  session_regenerate_id(true);$_SESSION['uid']=$db->lastInsertId();out(['ok'=>true]);}
if($r==='login'){[$em,$pw]=need(['email','password']);$u=q('SELECT * FROM users WHERE email=?',[$em])->fetch();
  if(!$u||!password_verify($pw,$u['password_hash']))out(['error'=>'Email or password is incorrect.'],401);
  session_regenerate_id(true);$_SESSION['uid']=$u['id'];out(['ok'=>true]);}
if($r==='logout'){session_destroy();out(['ok'=>true]);}
if($r==='contact'){q('INSERT INTO contact_messages(name,email,mobile,message) VALUES(?,?,?,?)',need(['name','email','mobile','message']));out(['ok'=>true]);}
if($r==='booking'){$v=need(['name','email','mobile','bike','date','time','city']);
  if($v[4]<date('Y-m-d'))out(['errors'=>['date'=>'Choose today or later']],422);
  q('INSERT INTO bookings(name,email,mobile,bike,ride_date,ride_time,city) VALUES(?,?,?,?,?,?,?)',$v);out(['ok'=>true]);}
if($r==='order'){$v=need(['name','email','mobile','address','city','state','pin']);
  $ids=array_unique(array_map('intval',(array)($in['items']??[])));if(!$ids)out(['error'=>'Your cart is empty.'],422);
  $db->beginTransaction();$items=[];
  foreach($ids as $id){$p=q('SELECT id,price,stock FROM products WHERE id=? FOR UPDATE',[$id])->fetch();
    if(!$p||$p['stock']<1){$db->rollBack();out(['error'=>'A bike in your cart is sold out.'],409);}$items[]=$p;}
  q('INSERT INTO orders(user_id,name,email,mobile,address,city,state,pin,total) VALUES(?,?,?,?,?,?,?,?,?)',array_merge([$uid],$v,[array_sum(array_column($items,'price'))]));
  $oid=$db->lastInsertId();
  foreach($items as $p){q('INSERT INTO order_items(order_id,product_id,price) VALUES(?,?,?)',[$oid,$p['id'],$p['price']]);}
  $db->commit();out(['id'=>$oid]);}
out(['error'=>'Not found'],404);
