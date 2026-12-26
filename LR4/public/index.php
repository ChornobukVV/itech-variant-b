<?php
declare(strict_types=1);

$message = '';
$state = '';
$login = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $inputLogin = $_POST['login'] ?? '';
    $password = $_POST['password'] ?? '';
    $login = is_string($inputLogin) ? trim($inputLogin) : '';
    $credentials = is_readable(__DIR__ . '/../credentials.txt')
        ? file(__DIR__ . '/../credentials.txt', FILE_IGNORE_NEW_LINES)
        : false;

    if ($credentials === false || count($credentials) !== 2) {
        http_response_code(500);
        $message = 'Дані для перевірки входу недоступні.';
        $state = 'error';
    } elseif ($login === $credentials[0] && is_string($password) && password_verify($password, $credentials[1])) {
        $message = 'Ви залогінені.';
        $state = 'success';
    } else {
        $message = 'Неправильний логін або пароль.';
        $state = 'error';
    }
}
?>
<!doctype html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Перевірка входу — PHP</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <p class="eyebrow">Лабораторна робота №4 · Варіант 3</p>
    <h1>Форма входу</h1>
    <p>Демонстраційні дані: логін <code>student</code>, пароль <code>Lab4-demo-2026</code>.</p>
    <?php if ($message !== ''): ?>
      <p class="<?= $state ?>" role="status"><?= htmlspecialchars($message, ENT_QUOTES, 'UTF-8') ?></p>
    <?php endif; ?>
    <form action="index.php" method="post">
      <label for="login">Логін</label>
      <input id="login" name="login" autocomplete="username" maxlength="80" required
             value="<?= htmlspecialchars($login, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') ?>">
      <label for="password">Пароль</label>
      <input id="password" name="password" type="password" autocomplete="current-password" maxlength="128" required>
      <button type="submit">Увійти</button>
    </form>
    <footer>Чорнобук Володимир Вадимович · КІУКІу-25-1</footer>
  </main>
</body>
</html>
