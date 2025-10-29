const quizData = [
    {
        question: 'どちらのボタンがよりクリックされやすいでしょうか？',
        choiceA_html: '<button class="btn btn-primary">登録する</button>',
        choiceB_html: '<button class="btn btn-outline-secondary">登録する</button>',
        correct: 'A',
        explanation: '一般的に、塗りつぶされたボタン（A）は、枠線のみのボタン（B）よりも視覚的に目立ち、アクションを促す効果が高いとされています。これを「プライマリボタン」と呼び、ユーザーに最も実行してほしいアクションに使用します。',
        learnMoreLink: 'info/button-hierarchy.html'
    },
    {
        question: 'どちらのフォームが入力しやすいでしょうか？',
        choiceA_html: '<div class="w-100"><label for="name1" class="form-label">お名前</label><input type="text" id="name1" class="form-control"></div>',
        choiceB_html: '<div class="row w-100"><div class="col-3"><label for="name2" class="col-form-label">お名前</label></div><div class="col-9"><input type="text" id="name2" class="form-control"></div></div>',
        correct: 'A',
        explanation: 'ラベルが入力欄の上にある（A）と、ユーザーの視線が上から下へスムーズに移動するため、一般的に入力が速くなります。横に配置（B）すると、視線が左右に動く必要があり、時間がかかる傾向があります。',
        learnMoreLink: 'info/form-labels.html'
    },
    {
        question: 'エラーメッセージはどちらが親切でしょうか？',
        choiceA_html: '<div class="w-100"><div class="alert alert-danger">エラー：メールアドレスを正しく入力してください。</div><label class="form-label">メールアドレス</label><input type="email" class="form-control is-invalid"></div>',
        choiceB_html: '<div class="w-100"><label class="form-label">メールアドレス</label><input type="email" class="form-control is-invalid"><div class="invalid-feedback">メールアドレスを正しく入力してください。</div></div>',
        correct: 'B',
        explanation: 'エラーが発生した箇所のすぐ近くにメッセージを表示する（B）「インライン検証」は、ユーザーがどこを修正すればよいか直感的に理解できるため、より親切な方法です。',
        learnMoreLink: 'info/inline-validation.html'
    },
    {
        question: 'どちらの「続きを読む」ボタンが適切でしょうか？',
        choiceA_html: '<div class="w-100 text-center"><p class="text-start">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.</p><button class="btn btn-link">続きを読む</button></div>',
        choiceB_html: '<div class="w-100"><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. <a href="#">続きを読む...</a></p></div>',
        correct: 'B',
        explanation: '関連するテキストの直後に「続きを読む」を配置する（B）と、文脈が途切れず、ユーザーが自然に次のアクションに移れます。中央にボタンを配置する（A）と、一度視線を移動させる必要があります。',
        learnMoreLink: 'info/cta-placement.html'
    },
    {
        question: 'どちらの文章が読みやすいでしょうか？',
        choiceA_html: '<p style="width: 100%;">長文のテキストは、一行が長すぎるとユーザーの目が次の行を見失いやすくなり、読みにくさを感じさせます。適切な文字数で改行することで、可読性は大きく向上します。</p>',
        choiceB_html: '<p style="width: 60%; margin: 0 auto;">長文のテキストは、一行が長すぎるとユーザーの目が次の行を見失いやすくなり、読みにくさを感じさせます。適切な文字数で改行することで、可読性は大きく向上します。</p>',
        correct: 'B',
        explanation: '一般的に、一行あたり40〜60文字程度（B）が、PCやスマートフォンで最も読みやすいとされています。一行が長すぎる（A）と、ユーザーは読むのに多くのエネルギーを必要とします。',
        learnMoreLink: 'info/line-length.html'
    },
    {
        question: 'どちらのアイコンが意図を伝えやすいでしょうか？',
        choiceA_html: '<button class="btn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-gear-fill" viewBox="0 0 16 16"><path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311a1.464 1.464 0 0 1-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413-1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872l-.1-.34zM8 10.93a2.929 2.929 0 1 1 0-5.858 2.929 2.929 0 0 1 0 5.858z"/></svg></button>',
        choiceB_html: '<button class="btn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-gear-fill" viewBox="0 0 16 16"><path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311a1.464 1.464 0 0 1-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705-1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413-1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872l-.1-.34zM8 10.93a2.929 2.929 0 1 1 0-5.858 2.929 2.929 0 0 1 0 5.858z"/></svg> <span class="align-middle">設定</span></button>',
        correct: 'B',
        explanation: '歯車のアイコンは一般的に「設定」を意味しますが、全てのユーザーがそれを知っているとは限りません。アイコンにテキストラベルを添える（B）ことで、意味が明確になり、誰にとっても分かりやすいデザインになります。',
        learnMoreLink: 'info/icon-labels.html'
    },
    {
        question: '「前のページへ戻る」機能はどちらが適切ですか？',
        choiceA_html: '<a href="#">‹ 前のページへ</a>',
        choiceB_html: '<button class="btn btn-secondary">‹ 前のページへ</button>',
        correct: 'A',
        explanation: '「別のページに移動する」というナビゲーション機能にはリンク（A）を使用するのが一般的です。ボタン（B）は、フォームの送信や設定の変更など、現在のページで何らかのアクションを実行する場合に使用します。',
        learnMoreLink: 'info/link-vs-button.html'
    },
    {
        question: 'どちらのカードが情報を伝えやすいですか？',
        choiceA_html: '<div class="card w-100"><div class="card-body"><p class="card-title">田中 太郎</p><p class="card-text">ソフトウェアエンジニア</p><p class="card-text">東京</p></div></div>',
        choiceB_html: '<div class="card w-100"><div class="card-body"><h5 class="card-title">田中 太郎</h5><h6 class="card-subtitle mb-2 text-muted">ソフトウェアエンジニア</h6><p class="card-text">東京</p></div></div>',
        correct: 'B',
        explanation: '文字のサイズや太さを変えて情報の重要度に差をつける（B）と、ユーザーは瞬時に情報を整理しやすくなります。これを「視覚的階層」と呼び、最も重要な情報（名前）に自然と目が行くようになります。',
        learnMoreLink: 'info/visual-hierarchy.html'
    },
    {
        question: 'どちらのレイアウトがコンテンツに集中できますか？',
        choiceA_html: '<div class="border p-2 w-100"><h5>タイトル</h5><p>これはコンテンツのサンプルです。余白が少ないと、窮屈な印象を与え、読みにくくなります。</p></div>',
        choiceB_html: '<div class="border p-4 w-100"><h5>タイトル</h5><p>これはコンテンツのサンプルです。適切な余白は、コンテンツの読みやすさを向上させ、洗練された印象を与えます。</p></div>',
        correct: 'B',
        explanation: 'コンテンツの周囲に適切な余白（ネガティブスペース）を設ける（B）と、ユーザーはコンテンツ自体に集中しやすくなります。余白が少ない（A）と、窮屈で読みにくい印象を与えてしまいます。',
        learnMoreLink: 'info/negative-space.html'
    },
    {
        question: 'セクションを区切るには、どちらのデザインがよりモダンでしょうか？',
        choiceA_html: '<div class="w-100 text-center"><h6>前のセクション</h6><hr><h6>次のセクション</h6></div>',
        choiceB_html: '<div class="w-100 text-center"><h6>前のセクション</h6><div style="height: 2rem;"></div><h6>次のセクション</h6></div>',
        correct: 'B',
        explanation: 'かつては<hr>タグ（A）がセクションの区切りとして多用されましたが、現代のデザイントレンドでは、余白（ネガティブスペース）を効果的に使う（B）ことで、よりクリーンで洗練された印象を与えることができます。',
        learnMoreLink: 'info/hr-vs-space.html'
    },
    {
        question: '長文を読む場合、どちらの行間が読みやすいですか？',
        choiceA_html: '<p class="lh-1">これは行間についてのテストです。行間が狭すぎると、テキストが密集して見え、どこを読んでいるのか分かりにくくなります。ユーザーにストレスを与える可能性があります。</p>',
        choiceB_html: '<p class="lh-base">これは行間についてのテストです。適切な行間は、テキストの読みやすさを大幅に向上させます。一般的に、フォントサイズの1.5倍から2倍程度の行間が推奨されます。</p>',
        correct: 'B',
        explanation: '一般的に、行間はフォントサイズの1.5〜2倍程度に設定する（B）と、最も可読性が高まると言われています。行間が狭すぎる（A）と、ユーザーの目は次の行を見つけにくくなり、読書体験が損なわれます。',
        tooltipA: 'line-height: 1',
        tooltipB: 'line-height: 1.5 (default)'
    },
    {
        question: 'スマートフォンの画面で、どちらのボタンがタップしやすいですか？',
        choiceA_html: '<button class="btn btn-sm btn-primary">送信</button> <button class="btn btn-sm btn-secondary">戻る</button>',
        choiceB_html: '<button class="btn btn-lg btn-primary">送信</button> <button class="btn btn-lg btn-secondary">戻る</button>',
        correct: 'B',
        explanation: 'スマートフォンを指で操作する場合、タップ領域（ターゲットサイズ）が小さい（A）と、誤操作の原因になります。AppleやGoogleは、最低でも44〜48px四方のタップ領域を推奨しており、大きいボタン（B）の方がはるかに使いやすいです。',
        tooltipA: '高さ: 約31px',
        tooltipB: '高さ: 約48px'
    },
    {
        question: 'どちらのレイアウトがコンテンツに集中できますか？',
        choiceA_html: '<div class="border p-2 w-100"><h5>タイトル</h5><p>これはコンテンツのサンプルです。余白が少ないと、窮屈な印象を与え、読みにくくなります。</p></div>',
        choiceB_html: '<div class="border p-4 w-100"><h5>タイトル</h5><p>これはコンテンツのサンプルです。適切な余白は、コンテンツの読みやすさを向上させ、洗練された印象を与えます。</p></div>',
        correct: 'B',
        explanation: 'コンテンツの周囲に適切な余白（ネガティブスペース）を設ける（B）と、ユーザーはコンテンツ自体に集中しやすくなります。余白が少ない（A）と、窮屈で読みにくい印象を与えてしまいます。',
        tooltipA: 'padding: 0.5rem (8px)',
        tooltipB: 'padding: 1.5rem (24px)'
    },
    {
        question: '区切り線はどちらのデザインがコンテンツの邪魔をしませんか？',
        choiceA_html: '<div class="w-100"><span>コンテンツ</span><hr style="border-top: 1px solid black;"><span>コンテンツ</span></div>',
        choiceB_html: '<div class="w-100"><span>コンテンツ</span><hr style="border-top: 1px solid #dee2e6;"><span>コンテンツ</span></div>',
        correct: 'B',
        explanation: '区切り線は、コンテンツを分ける補助的な役割です。黒い線（A）は主張が強すぎますが、薄い灰色の線（B）は、コンテンツの邪魔をすることなく、視覚的にセクションを分離するのに役立ちます。',
        tooltipA: 'color: black',
        tooltipB: 'color: #dee2e6 (light gray)'
    },
    {
        question: '「削除」のような破壊的な操作の確認ダイアログでは、どちらのボタン配置が安全でしょうか？',
        choiceA_html: '<div class="d-flex justify-content-end gap-2 w-100"><button class="btn btn-secondary">キャンセル</button><button class="btn btn-danger">削除する</button></div>',
        choiceB_html: '<div class="d-flex justify-content-end gap-2 w-100"><button class="btn btn-danger">削除する</button><button class="btn btn-secondary">キャンセル</button></div>',
        correct: 'A',
        explanation: '主要なアクション（この場合は「削除」）を右側に配置する（A）のが一般的です。これは、多くの文化で視線が左から右へ移動するため、最後に最も重要な選択肢を配置することで、ユーザーに一瞬考える時間を与え、誤操作を防ぐ効果が期待できます。プラットフォーム（Windows, macOSなど）によって慣習が異なる場合もありますが、Webではこの配置が広く採用されています。',
        learnMoreLink: 'info/button-order.html'
    },
    {
        question: 'どちらのアイコンが意図を伝えやすいでしょうか？',
        choiceA_html: '<button class="btn fs-4"><i class="fa-solid fa-gear"></i></button>',
        choiceB_html: '<button class="btn fs-4"><i class="fa-solid fa-gear"></i> <span class="fs-6 align-middle">設定</span></button>',
        correct: 'B',
        explanation: '歯車のアイコンは一般的に「設定」を意味しますが、全てのユーザーがそれを知っているとは限りません。アイコンにテキストラベルを添える（B）ことで、意味が明確になり、誰にとっても分かりやすいデザインになります。'
    },
    {
        question: '本文のテキストはどちらが目に優しいでしょうか？',
        choiceA_html: '<p style="color: #000;">純粋な黒いテキストは、白い背景とのコントラストが強すぎることがあり、長時間の読書では目を疲れさせる原因になる場合があります。</p>',
        choiceB_html: '<p style="color: #212529;">わずかに灰色がかったテキスト（ダークグレー）は、背景とのコントラストを少し和らげ、目への負担を軽減する効果があります。多くのWebサイトで標準的に採用されています。</p>',
        correct: 'B',
        explanation: '純粋な黒（#000000）はコントラストが強すぎて、特に長文を読む際に目が疲れやすくなることがあります。少しだけ明るいダークグレー（B）を使用する方が、ユーザーにとって目に優しい選択です。'
    },
    {
        question: '区切り線はどちらのデザインがコンテンツの邪魔をしませんか？',
        choiceA_html: '<div class="w-100"><span>コンテンツ</span><hr style="border-top: 1px solid black;"><span>コンテンツ</span></div>',
        choiceB_html: '<div class="w-100"><span>コンテンツ</span><hr style="border-top: 1px solid #dee2e6;"><span>コンテンツ</span></div>',
        correct: 'B',
        explanation: '区切り線は、コンテンツを分ける補助的な役割です。黒い線（A）は主張が強すぎますが、薄い灰色の線（B）は、コンテンツの邪魔をすることなく、視覚的にセクションを分離するのに役立ちます。'
    },
    {
        question: '入力欄の案内としては、どちらがユーザーフレンドリーでしょうか？',
        choiceA_html: '<div class="w-100"><label class="form-label">メールアドレス</label><input type="email" class="form-control"></div>',
        choiceB_html: '<div class="w-100"><label class="form-label">メールアドレス</label><input type="email" class="form-control" placeholder="name@example.com"></div>',
        correct: 'B',
        explanation: 'プレースホルダー（B）は、ユーザーがどのような形式で入力すればよいかを具体的に示すための優れた方法です。ただし、ラベルの代わりとして使うべきではありません。',
        learnMoreLink: 'info/placeholder-text.html'
    },
    {
        question: 'どちらのカードが立体的に見え、クリック可能だと認識しやすいですか？',
        choiceA_html: '<div class="card w-75"><div class="card-body">クリックできるかも？</div></div>',
        choiceB_html: '<div class="card shadow-sm w-75"><div class="card-body">クリックできるかも？</div></div>',
        correct: 'B',
        explanation: 'わずかな影（シャドウ）を付ける（B）ことで、要素が背景から浮き上がって見え、立体感が生まれます。これにより、ユーザーはそれが操作可能な要素であると直感的に認識しやすくなります。',
        learnMoreLink: 'info/card-elevation.html'
    },
    {
        question: 'ユーザーのフィードバックを待っている間、どちらの表示が好ましいですか？',
        choiceA_html: '<div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>',
        choiceB_html: '<button class="btn btn-primary" type="button" disabled><span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> 処理中...</button>',
        correct: 'B',
        explanation: 'アクションを実行したボタン内で小さなスピナーが回る（B）と、ユーザーは何が処理中であるかを明確に理解できます。単にスピナーだけが表示される（A）と、文脈が失われ、ユーザーを不安にさせる可能性があります。',
        learnMoreLink: 'info/loading-feedback.html'
    },
    {
        question: 'PCサイトのメインナビゲーションとして、どちらが発見しやすいですか？',
        choiceA_html: '<nav class="navbar bg-light w-100"><div><a class="navbar-brand" href="#">ロゴ</a> <a class="nav-link d-inline" href="#">ホーム</a> <a class="nav-link d-inline" href="#">製品</a> <a class="nav-link d-inline" href="#">会社概要</a></div></nav>',
        choiceB_html: '<nav class="navbar bg-light w-100"><div><a class="navbar-brand" href="#">ロゴ</a> <button class="navbar-toggler" type="button"><span class="navbar-toggler-icon"></span></button></div></nav>',
        correct: 'A',
        explanation: 'PCのような広い画面では、主要なナビゲーション項目を常に表示する（A）方が、ユーザーがサイトの全体像を把握しやすく、クリック数も少なくて済みます。ハンバーガーメニュー（B）は、スペースが限られるモバイル端末で有効な手法です。',
        learnMoreLink: 'info/navigation-patterns.html'
    },
    {
        question: '同じ機能を持つナビゲーションとして、どちらが一般的で分かりやすいですか？',
        choiceA_html: '<div class="d-flex justify-content-around w-100"><span><i class="fa-solid fa-house"></i><br>ホーム</span><span><i class="fa-solid fa-magnifying-glass"></i><br>検索</span><span><i class="fa-solid fa-user"></i><br>マイページ</span></div>',
        choiceB_html: '<div class="d-flex justify-content-around w-100"><i class="fa-solid fa-house"></i> <i class="fa-solid fa-star"></i> <i class="fa-solid fa-rocket"></i></div>',
        correct: 'A',
        explanation: '多くのアプリで採用されている標準的なUIパターン（A）は、ユーザーが学習コストなしで直感的に使い方を理解できます。独自性の高いUI（B）は、クリエイティブですが、ユーザーを混乱させる可能性があります。「良いデザインは真似る」ことから始めるのが上達の近道です。'
    },
    {
        question: '関連する情報のかたまりとして、どちらが認識しやすいですか？',
        choiceA_html: '<div class="w-100"><label class="form-label">ユーザー名</label><p>8文字以上で入力してください</p><input type="text" class="form-control"></div>',
        choiceB_html: '<div class="w-100"><label class="form-label">ユーザー名</label><input type="text" class="form-control"><p class="form-text">8文字以上で入力してください</p></div>',
        correct: 'B',
        explanation: '関連する要素は近くに配置する（近接の法則）と、ユーザーはそれらを一つのグループとして認識しやすくなります。入力欄と補足説明が近い（B）方が、何に対する説明かが明確です。'
    },
    {
        question: '「設定を保存する」ボタンはどちらがより「押せる」と感じますか？',
        choiceA_html: '<div class="text-center p-3 w-50 mx-auto" style="background-color: #0d6efd; color: white; border-radius: .25rem;">設定を保存する</div>',
        choiceB_html: '<button class="btn btn-primary">設定を保存する</button>',
        correct: 'B',
        explanation: 'ボタンは、影や立体感、マウスオーバー時の色の変化など、クリック可能であることを示す視覚的な手がかり（アフォーダンス）を持つべきです。単なる色のついた四角（A）よりも、一般的なボタンのスタイル（B）の方が、ユーザーはそれがボタンであると即座に認識できます。'
    },
    {
        question: '長文を読む場合、どちらの行間が読みやすいですか？',
        choiceA_html: '<p class="lh-1">これは行間についてのテストです。行間が狭すぎると、テキストが密集して見え、どこを読んでいるのか分かりにくくなります。ユーザーにストレスを与える可能性があります。</p>',
        choiceB_html: '<p class="lh-base">これは行間についてのテストです。適切な行間は、テキストの読みやすさを大幅に向上させます。一般的に、フォントサイズの1.5倍から2倍程度の行間が推奨されます。</p>',
        correct: 'B',
        explanation: '一般的に、行間はフォントサイズの1.5〜2倍程度に設定する（B）と、最も可読性が高まると言われています。行間が狭すぎる（A）と、ユーザーの目は次の行を見つけにくくなり、読書体験が損なわれます。'
    },
    {
        question: 'スマートフォンの画面で、どちらのボタンがタップしやすいですか？',
        choiceA_html: '<button class="btn btn-sm btn-primary">送信</button> <button class="btn btn-sm btn-secondary">戻る</button>',
        choiceB_html: '<button class="btn btn-lg btn-primary">送信</button> <button class="btn btn-lg btn-secondary">戻る</button>',
        correct: 'B',
        explanation: 'スマートフォンを指で操作する場合、タップ領域（ターゲットサイズ）が小さい（A）と、誤操作の原因になります。AppleやGoogleは、最低でも44〜48px四方のタップ領域を推奨しており、大きいボタン（B）の方がはるかに使いやすいです。'
    },
    {
        question: 'アプリの本文テキストとして、どちらのフォントが適切ですか？',
        choiceA_html: '<p style="font-family: \'Sawarabi Mincho\', serif;">この文章は、読みやすさをテストするためのものです。フォントはアプリの印象を大きく左右します。</p>',
        choiceB_html: '<p style="font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, \'Helvetica Neue\', Arial, sans-serif;">この文章は、読みやすさをテストするためのものです。フォントはアプリの印象を大きく左右します。</p>',
        correct: 'B',
        explanation: '装飾的なフォント（A）は見出しなどには有効ですが、本文に使うと読みにくくなることがあります。OSに標準搭載されているシステムフォント（B）は、可読性が高く、どのユーザーの環境でも意図した通りに表示されるため、本文テキストには最も安全で確実な選択です。'
    },
    {
        question: 'どちらのカードが情報の構造をうまく伝えていますか？',
        choiceA_html: '<div class="card w-100"><div class="card-body"><p class="fs-5">新機能リリースのお知らせ</p><p class="text-muted">2025年10月29日</p><p>本日、新しいダッシュボード機能をリリースしました。詳細はブログ記事をご覧ください。</p></div></div>',
        choiceB_html: '<div class="card w-100"><div class="card-body"><h3>新機能リリースのお知らせ</h3><p class="text-muted"><small>2025年10月29日</small></p><p>本日、新しいダッシュボード機能をリリースしました。詳細はブログ記事をご覧ください。</p></div></div>',
        correct: 'B',
        explanation: '見出しに<h3>タグを使い、日付を<small>タグで囲む（B）など、情報の重要度に応じてHTMLタグと文字のスタイルを使い分けることで、視覚的な階層が生まれます。これにより、ユーザーは情報を素早くスキャンし、内容を理解しやすくなります。'
    },
    {
        question: '写真が主役のページでは、どちらのレイアウトが良いですか？',
        choiceA_html: '<div class="w-100 bg-dark text-white p-3"><h2>美しい風景</h2><p>これはアイスランドで撮影された写真です。</p><img src="https://via.placeholder.com/400x200/CCCCCC/FFFFFF?text=Photo" class="img-fluid"></div>',
        choiceB_html: '<div class="w-100"><img src="https://via.placeholder.com/400x200/CCCCCC/FFFFFF?text=Photo" class="img-fluid"><div class="p-3"><h2>美しい風景</h2><p>これはアイスランドで撮影された写真です。</p></div></div>',
        correct: 'B',
        explanation: 'コンテンツ（この場合は写真）が主役であるべき場合、UI要素（テキストなど）はコンテンツを補足する役割に徹するべきです。写真を最初に大きく見せる（B）ことで、ユーザーは最も重要な情報に集中できます。これを「コンテンツファースト」のデザインと呼びます。'
    },
    {
        question: 'どちらのデザインが、統一感があり、情報が整理されているように見えますか？',
        choiceA_html: '<div class="w-100 d-flex flex-column gap-2"><h5>カラフルなUI</h5><button class="btn btn-primary">プライマリ</button><button class="btn btn-success">セカンダリ</button><button class="btn btn-warning">その他</button><p style="color: red;">テキスト</p></div>',
        choiceB_html: '<div class="w-100 d-flex flex-column gap-2"><h5>統一されたUI</h5><button class="btn btn-primary">プライマリ</button><button class="btn btn-outline-primary">セカンダリ</button><button class="btn btn-link">その他</button><p style="color: #212529;">テキスト</p></div>',
        correct: 'B',
        explanation: '使用する色数を3〜4色程度に絞る（B）と、ブランドの一貫性が保たれ、ユーザーが情報を認識するための認知負荷も下がります。多くの色を無秩序に使う（A）と、デザインがまとまらず、どこが重要なのか分かりにくくなります。'
    },
    {
        question: 'Webサイト全体で色を使う場合、どちらがバランスの取れた配色ですか？',
        choiceA_html: '<div class="w-100 d-flex"><div class="p-3" style="flex: 1; background-color: #0d6efd;"></div><div class="p-3" style="flex: 1; background-color: #6c757d;"></div><div class="p-3" style="flex: 1; background-color: #ffc107;"></div></div>',
        choiceB_html: '<div class="w-100 d-flex"><div class="p-3" style="flex: 6; background-color: #f8f9fa;"></div><div class="p-3" style="flex: 3; background-color: #0d6efd;"></div><div class="p-3" style="flex: 1; background-color: #ffc107;"></div></div>',
        correct: 'B',
        explanation: '配色の黄金比として「60-30-10ルール」が知られています。60%をメインカラー（背景など）、30%をサブカラー、10%をアクセントカラー（CTAボタンなど）に割り当てる（B）と、視覚的にバランスの取れた、調和のとれたデザインになります。',
        learnMoreLink: 'info/60-30-10-rule.html'
    },
    {
        question: 'ユーザーに状態を伝える色として、どちらが適切ですか？',
        choiceA_html: '<div class="w-100"><div class="alert alert-primary">エラーが発生しました。</div><div class="alert alert-warning">成功しました！</div></div>',
        choiceB_html: '<div class="w-100"><div class="alert alert-danger">エラーが発生しました。</div><div class="alert alert-success">成功しました！</div></div>',
        correct: 'B',
        explanation: '色には、文化的に定着した意味合いがあります。赤は「危険・エラー」、緑は「成功・安全」といった意味で広く認識されています（B）。これらのセマンティックカラー（意味を持つ色）の慣習を無視する（A）と、ユーザーは混乱してしまいます。',
        learnMoreLink: 'info/semantic-colors.html'
    },
    {
        question: 'どちらのボタンが、より多くの人にとって読みやすいですか？',
        choiceA_html: '<button class="btn btn-light" style="color: #adb5bd;">クリック</button>',
        choiceB_html: '<button class="btn btn-light" style="color: #495057;">クリック</button>',
        correct: 'B',
        explanation: '背景色と文字色のコントラスト（明暗差）が低い（A）と、視力が弱い人や高齢者にとって非常に読みにくくなります。十分なコントラストを確保する（B）ことは、アクセシビリティの高いデザインの基本です。WCAGという国際的なガイドラインでも、コントラスト比の基準が定められています。',
        tooltipA: 'コントラスト比: 1.45:1',
        tooltipB: 'コントラスト比: 4.54:1 (WCAG AA達成)',
        learnMoreLink: 'info/color-contrast.html'
    }
    // ここに問題を追加
];

const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const questionEl = document.getElementById('question');
const progressEl = document.getElementById('progress');
const choiceAEl = document.getElementById('choice-a');
const choiceBEl = document.getElementById('choice-b');
const choiceAContainer = document.getElementById('choice-a-container');
const choiceBContainer = document.getElementById('choice-b-container');
const feedbackEl = document.getElementById('feedback');
const explanationEl = document.getElementById('explanation');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreEl = document.getElementById('score');

const correctSound = new Audio('correct.wav');
const incorrectSound = new Audio('incorrect.wav');

let currentQuiz = 0;
let score = 0;
let answerSelected = false;
let isSwapped = false; // To track if choices are swapped

let timerInterval;
let startTime;
let elapsedTime = 0;
const timerDisplay = document.getElementById('timer-display');

// Function to shuffle array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Function to start the timer
function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTimer, 1000);
}

// Function to update the timer display
function updateTimer() {
    elapsedTime = Date.now() - startTime;
    const minutes = Math.floor(elapsedTime / (1000 * 60));
    const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    timerDisplay.innerText = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Shuffle quiz data at the start
shuffle(quizData);

function loadQuiz() {
    deselectAnswers();
    answerSelected = false;
    isSwapped = Math.random() < 0.5;

    // Clear previous tooltips
    const tooltipAEl = bootstrap.Tooltip.getInstance(choiceAContainer);
    const tooltipBEl = bootstrap.Tooltip.getInstance(choiceBContainer);
    if (tooltipAEl) tooltipAEl.dispose();
    if (tooltipBEl) tooltipBEl.dispose();

    choiceAContainer.removeAttribute('data-bs-toggle');
    choiceAContainer.removeAttribute('data-bs-placement');
    choiceAContainer.removeAttribute('title');
    choiceBContainer.removeAttribute('data-bs-toggle');
    choiceBContainer.removeAttribute('data-bs-placement');
    choiceBContainer.removeAttribute('title');

    const progressBar = document.getElementById('progress-bar');

    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    
    const progressPercent = (currentQuiz / quizData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    progressBar.setAttribute('aria-valuenow', progressPercent);

    let choiceA_html = currentQuizData.choiceA_html;
    let choiceB_html = currentQuizData.choiceB_html;
    let tooltipA = currentQuizData.tooltipA;
    let tooltipB = currentQuizData.tooltipB;

    if (isSwapped) {
        [choiceA_html, choiceB_html] = [choiceB_html, choiceA_html];
        [tooltipA, tooltipB] = [tooltipB, tooltipA];
    }

    choiceAEl.innerHTML = choiceA_html;
    choiceBEl.innerHTML = choiceB_html;

    if (tooltipA) {
        choiceAContainer.setAttribute('data-bs-toggle', 'tooltip');
        choiceAContainer.setAttribute('data-bs-placement', 'top');
        choiceAContainer.setAttribute('title', tooltipA);
    }
    if (tooltipB) {
        choiceBContainer.setAttribute('data-bs-toggle', 'tooltip');
        choiceBContainer.setAttribute('data-bs-placement', 'top');
        choiceBContainer.setAttribute('title', tooltipB);
    }

    // Re-initialize tooltips for the current question
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl, { trigger: 'hover' }));

    explanationEl.classList.add('d-none');
    nextBtn.classList.add('d-none');
    feedbackEl.innerText = '';

    if (currentQuiz === 0 && !timerInterval) {
        startTimer();
    }
}

function deselectAnswers() {
    choiceAContainer.classList.remove('selected', 'correct', 'incorrect');
    choiceBContainer.classList.remove('selected', 'correct', 'incorrect');
}

function selectAnswer(selection) {
    if (answerSelected) return;
    answerSelected = true;

    const currentQuizData = quizData[currentQuiz];
    const originalSelection = isSwapped ? (selection === 'A' ? 'B' : 'A') : selection;

    const selectedContainer = selection === 'A' ? choiceAContainer : choiceBContainer;

    if (originalSelection === currentQuizData.correct) {
        score++;
        selectedContainer.classList.add('correct');
        feedbackEl.innerText = '正解！';
        feedbackEl.style.color = '#198754';
        correctSound.play();
    } else {
        selectedContainer.classList.add('incorrect');
        const correctChoice = isSwapped ? (currentQuizData.correct === 'A' ? 'B' : 'A') : currentQuizData.correct;
        const correctContainer = correctChoice === 'A' ? choiceAContainer : choiceBContainer;
        correctContainer.classList.add('correct');
        feedbackEl.innerText = '残念！';
        feedbackEl.style.color = '#dc3545';
        incorrectSound.play();
    }

    explanationEl.innerText = currentQuizData.explanation;

    if (currentQuizData.learnMoreLink) {
        const learnMoreBtn = document.createElement('a');
        learnMoreBtn.href = currentQuizData.learnMoreLink;
        learnMoreBtn.target = '_blank'; // Open in new tab
        learnMoreBtn.className = 'btn btn-info btn-sm mt-2';
        learnMoreBtn.innerText = 'もっと詳しく';
        explanationEl.appendChild(document.createElement('br'));
        explanationEl.appendChild(learnMoreBtn);
    }

    explanationEl.classList.remove('d-none');
    nextBtn.classList.remove('d-none');
}

choiceAContainer.addEventListener('click', () => selectAnswer('A'));
choiceBContainer.addEventListener('click', () => selectAnswer('B'));

nextBtn.addEventListener('click', () => {
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        showResults();
    }
});

restartBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    elapsedTime = 0;
    timerDisplay.innerText = '00:00';
    currentQuiz = 0;
    score = 0;
    resultContainer.classList.add('d-none');
    quizContainer.classList.remove('d-none');
    loadQuiz();
});

function showResults() {
    clearInterval(timerInterval);
    quizContainer.classList.add('d-none');
    resultContainer.classList.remove('d-none');
    const minutes = Math.floor(elapsedTime / (1000 * 60));
    const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    scoreEl.innerText = `正解率: ${Math.round((score / quizData.length) * 100)}% (${score} / ${quizData.length})\n所要時間: ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

loadQuiz();
