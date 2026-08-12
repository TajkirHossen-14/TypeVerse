/* TypeVerse — content.js
   All test content + the SINGLE language config array + a light,
   syntax-aware tokenizer. Every consumer (selector, leaderboard tabs,
   badges, accent lookup) iterates LANGUAGES — never a duplicated list. */

/* =====================================================================
   THE language config — single source of truth.
   ===================================================================== */
export const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', accent: 'var(--lang-javascript)' },
  { id: 'python',     label: 'Python',     accent: 'var(--lang-python)' },
  { id: 'cpp',        label: 'C++',        accent: 'var(--lang-cpp)' },
  { id: 'c',          label: 'C',          accent: 'var(--lang-c)' },
  { id: 'java',       label: 'Java',       accent: 'var(--lang-java)' },
  { id: 'sql',        label: 'SQL',        accent: 'var(--lang-sql)' },
  { id: 'css',        label: 'CSS',        accent: 'var(--lang-css)' },
  { id: 'html',       label: 'HTML',       accent: 'var(--lang-html)' },
  { id: 'typescript', label: 'TypeScript', accent: 'var(--lang-typescript)' },
  { id: 'go',         label: 'Go',         accent: 'var(--lang-go)' },
  { id: 'rust',       label: 'Rust',       accent: 'var(--lang-rust)' },
  { id: 'csharp',     label: 'C#',         accent: 'var(--lang-csharp)' },
  { id: 'symbols',    label: 'Symbols',    accent: 'var(--lang-symbols)' },
];

export function langById(id) {
  return LANGUAGES.find(l => l.id === id) || null;
}

/* =====================================================================
   WORD LISTS — three real tiers.
   ===================================================================== */
const split = s => s.trim().split(/\s+/);

export const WORDS = {
  easy: split(`
the be to of and a in that have it for not on with he as you do at this but
his by from they we say her she or an will my one all would there their what
so up out if about who get which go me when make can like time no just him
know take people into year your good some could them see other than then now
look only come its over think also back after use two how our work first well
way even new want because any these give day most us is was are been has had
were said did get may part find long down side men came show every near add
food between own below country plant last school father keep tree never start
city earth eye light thought head under story saw left dont few while along
might close something seem next hard open example begin life always those both
paper together got group often run house world still learn should home big
read hand port large spell even land here must high such follow act why ask
change went light kind off need try again animal point mother answer found
study letter still book carry took science eat room friend began idea fish
mountain stop once base hear horse cut sure watch color face wood main enough
plain girl usual young ready above ever red list though feel talk bird soon
body dog family direct pose leave song measure door black short north white
children side feet car mile night walk sea grow river four hold state once
free minute strong old game heat full hot check word song best hour better
true during hundred five remember step early west ground interest reach fast
verb sing listen six table travel less morning ten simple several vowel war
lay against pattern slow center love person money serve appear road map rain
rule govern pull cold notice voice unit power town fine certain fly fall lead
cry dark note wait plan star box noun field rest correct able pound done
beauty drive stood contain front teach week final gave green quick develop
ocean warm free minute mind moon island foot yet busy test record boat common
gold possible plane stead dry wonder laugh thousand ago ran care second
`),
  medium: split(`
absence academy account accurate achieve acquire address adjust admire advance
adventure advice against agency agenda agreement ambition amount analysis
ancient announce annual anxiety apparent appeal approach approve argument
arrange arrival article artist aspect assault assemble assess assist assume
athlete attempt attend attitude attract audience author average balance
barrier battery bargain behavior benefit besides between billion biology
border borrow bother bottle branch breathe brief brilliant budget burden
cabinet campaign capable capacity capital capture career careful category
ceiling celebrate central century ceremony chairman challenge chamber channel
chapter character charity chemical chicken childhood circuit citizen civil
classic climate clinic clothes cluster coastal cognitive collapse colleague
collect college combine comfort command comment commerce commission commit
committee common community company compare compete complain complete complex
comprise computer concept concern conclude concrete conduct conference
confidence confirm conflict confront confuse congress connect consider
consist constant construct consult consume contact contain content contest
context contract contrast contribute control convert convince cooking
corner corporate correct cottage council counsel counter country courage
create creature credit crisis critic crucial culture curious current customer
damage danger database daughter debate decade decision declare decline
decrease deeply defeat defend deficit define degree deliver demand democracy
density depend deposit describe desert deserve design desire despite destroy
detail detect develop device devote dialogue diamond difference difficult
dignity dilemma dimension diminish dinner diploma direction disagree
disaster discipline discount discover discuss disease dismiss disorder
display dispute distance distinct district disturb diverse divide doctrine
document domestic dominant dominate dramatic drawing dynamic eastern economy
edition educate effective efficient elderly election electric element
eliminate embrace emerge emotion emphasis empire employ enable encounter
encourage endless enforce engage engine enhance enormous enterprise entire
entrance envelope episode equation equipment error escape essential establish
estimate evaluate evening eventually evidence evolve exactly examine example
exceed excellent exchange exciting execute exercise exhibit existence expand
expect expense experience experiment expert explain explore export expose
express extend extreme fabric facility factor faculty failure familiar
fashion feature federal feedback festival fiction finance finding fitness
flexible foreign forever formula fortune forward foundation fraction
framework freedom frequent friendly frontier function fundamental furniture
future gallery garbage general generate generous genuine gesture global
govern gradual graduate grateful gravity grocery guarantee guidance habitat
handle harvest headline healthy hearing heavily heritage highway historic
horizon hospital however humanity hundred hunting husband identify identity
ignore illegal illness image imagine immense impact import impose impress
improve incident include income increase indeed indicate industry infant
inflation initial injury innocent inquiry insight inspire install instance
instead institute integrate intense interact interest interior internal
interpret interval interview intimate introduce invasion invest involve
island isolate journal journey judgment junior justice justify kitchen
knowledge landscape language largely lately launch leader league lecture
legacy legend leisure length lesson liberal library license lifetime limited
`),
  hard: split(`
aberration abnegation abstruse acquiesce acrimonious admonish aesthetic
aggrandize alacrity ambivalence anachronism anathema anomalous antithesis
apocryphal apotheosis arbitrary archetype ascetic assiduous auspicious
avarice belligerent benevolent bombastic bourgeois byzantine cacophony
capitulate capricious catharsis censure chicanery circumlocution clairvoyant
cognizant commensurate conflagration conjecture connoisseur consecrate
conspicuous consternation construe contemporaneous contentious contrition
conundrum convergence copious corroborate credulous culpable cursory
deference deleterious delineate demagogue denouement deprecate derivative
desiccate despot dialectic diaphanous dichotomy didactic diffident dilettante
disparage disparate dissemble dissonance duplicity ebullient eclectic
efficacious effrontery egregious elucidate emollient empirical emulate
endemic enervate enigmatic ephemeral equanimity equivocate erudite esoteric
eulogy euphemism exacerbate exculpate exigent exorbitant expatriate expedient
extraneous facetious fastidious fatuous fecund felicitous fervent filibuster
flagrant fortuitous fractious garrulous grandiloquent gregarious hackneyed
haughty hedonist hegemony heresy hermetic heterogeneous histrionic hubris
hyperbole iconoclast idiosyncrasy ignominious immutable impecunious imperious
impetuous implacable inchoate incontrovertible indefatigable indolent
ineffable inexorable ingenuous inimical iniquity insidious insipid intractable
intransigent inure invective inveterate irascible juxtaposition laconic
languid largesse laudable licentious limpid loquacious lugubrious magnanimous
malfeasance malleable mendacious mercurial meticulous misanthrope mitigate
mollify multifarious munificent myopic nascent nebulous nefarious neophyte
noisome nonplussed obdurate obfuscate obsequious obstinate obstreperous
obtuse officious onerous opprobrium oscillate ostensible ostentatious
palliate panacea paradigm pariah parsimonious pathos paucity pejorative
pellucid penchant penurious perfidious perfunctory pernicious perspicacious
pertinacious phlegmatic platitude plethora polemic pragmatic precipitate
preclude predilection prescient prevaricate probity proclivity prodigal
profligate promulgate propensity propitiate prosaic proscribe protean
puerile pugnacious pulchritude punctilious quiescent quixotic quotidian
rancor rapacious recalcitrant recondite redolent refractory relegate
remonstrate renege reprobate repudiate rescind reticent rhetoric ribald
sagacious salient sanctimonious sanguine sardonic scintillating scrupulous
sedulous sinecure solicitous soporific specious sporadic spurious squalid
stolid strident sublime supercilious surfeit surreptitious sycophant
taciturn tantamount tenacious tenuous timorous tortuous tractable
transitory trenchant truculent turpitude ubiquitous umbrage unctuous
undulate untenable urbane vacillate vapid vehement venerate veracity
verbose vestige vicarious vicissitude vigilant vilify vindicate virulent
viscous vitriolic vociferous voracious winsome zealous zenith zephyr
abrogate accolade acerbic adamant adroit adulation aegis affable aggregate
altruistic amalgamate ameliorate amorphous anodyne antipathy apathetic
apposite arduous ascendancy aspersion astringent audacious austere axiomatic
banal beguile blandishment blithe burgeon cajole calumny candor castigate
catalyst caustic circumspect coalesce cogent complacent conciliatory
condone convivial cosmopolitan countenance craven decorum defunct demur
denigrate deride desultory dexterous diatribe dirge discursive dissuade
dogmatic dour ebb eclat edify efface effervescent elegy encomium enmity
`)
};

/* =====================================================================
   QUOTES — 30 real quotes.
   ===================================================================== */
export const QUOTES = [
  { text: "The only way to do great work is to love what you do.", by: "Steve Jobs" },
  { text: "In the middle of difficulty lies opportunity.", by: "Albert Einstein" },
  { text: "It always seems impossible until it is done.", by: "Nelson Mandela" },
  { text: "The journey of a thousand miles begins with a single step.", by: "Lao Tzu" },
  { text: "Whether you think you can or you think you can't, you're right.", by: "Henry Ford" },
  { text: "The best way to predict the future is to invent it.", by: "Alan Kay" },
  { text: "Simplicity is the ultimate sophistication.", by: "Leonardo da Vinci" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", by: "Will Durant" },
  { text: "Not everything that can be counted counts, and not everything that counts can be counted.", by: "William Bruce Cameron" },
  { text: "The unexamined life is not worth living.", by: "Socrates" },
  { text: "Imagination is more important than knowledge.", by: "Albert Einstein" },
  { text: "Do what you can, with what you have, where you are.", by: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", by: "Winston Churchill" },
  { text: "If you tell the truth, you don't have to remember anything.", by: "Mark Twain" },
  { text: "The mind is everything. What you think you become.", by: "Buddha" },
  { text: "Life is what happens when you're busy making other plans.", by: "John Lennon" },
  { text: "It does not matter how slowly you go as long as you do not stop.", by: "Confucius" },
  { text: "Everything should be made as simple as possible, but not simpler.", by: "Albert Einstein" },
  { text: "The only true wisdom is in knowing you know nothing.", by: "Socrates" },
  { text: "A person who never made a mistake never tried anything new.", by: "Albert Einstein" },
  { text: "Talk is cheap. Show me the code.", by: "Linus Torvalds" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", by: "Harold Abelson" },
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", by: "Martin Fowler" },
  { text: "First, solve the problem. Then, write the code.", by: "John Johnson" },
  { text: "Premature optimization is the root of all evil.", by: "Donald Knuth" },
  { text: "The most disastrous thing that you can ever learn is your first programming language.", by: "Alan Kay" },
  { text: "Deleted code is debugged code.", by: "Jeff Sickel" },
  { text: "Make it work, make it right, make it fast.", by: "Kent Beck" },
  { text: "Weeks of coding can save you hours of planning.", by: "Unknown" },
  { text: "There are only two hard things in computer science: cache invalidation and naming things.", by: "Phil Karlton" },
];

/* =====================================================================
   PARAGRAPHS — 15 short, real paragraphs (2-4 sentences).
   ===================================================================== */
export const PARAGRAPHS = [
  "The morning fog rolled slowly across the harbor, wrapping the fishing boats in a soft gray veil. Somewhere beyond the mist, a bell buoy rang with each passing swell. The fishermen drank their coffee in silence, waiting for the light.",
  "Touch typing is less about speed and more about trust. When your fingers know where every key lives, your eyes are free to stay on the words. Speed arrives quietly, as a side effect of accuracy repeated ten thousand times.",
  "The old library smelled of dust and vanilla, the scent of slowly decaying paper. Rows of spines in faded cloth stretched into the shadows. Every book was a door someone had once walked through and left slightly ajar.",
  "Rain in the city has its own vocabulary. It stutters on awnings, hisses under bus tires, and drums impatiently on hollow metal roofs. People fold themselves under umbrellas and hurry between the syllables.",
  "A good knife, a sharp pencil, and a reliable pair of boots share a common virtue: they disappear in use. The best tools do not demand attention. They simply extend the hand that holds them.",
  "The marathon runner does not think about the finish line at mile three. She thinks about her breathing, the rhythm of her feet, and the next lamppost. Great distances are covered by people paying attention to small ones.",
  "Bread is patient chemistry. Flour, water, salt, and time conspire in a warm bowl while the baker sleeps. By morning, the dough has doubled, full of quiet breath, ready for the oven's argument.",
  "The chess master looked at the board for a long minute and then moved a pawn. The spectators murmured, expecting something dramatic. But mastery is often the discipline to make the small, correct move.",
  "Autumn arrives in the mountains weeks before it reaches the valley. First the aspens turn, a rash of gold spreading down the slopes. Then one cold night the wind carries the smell of snow.",
  "Every craft has its scales and arpeggios. The pianist drills them until her hands forget they were ever difficult. The typist has home row; the potter has the centering of clay. Repetition is the tuition that skill demands.",
  "The lighthouse keeper kept a journal for forty years, one line per day. Storms, ships, the color of the evening sea. Read together, the plain sentences became a long poem about paying attention.",
  "Coffee shops hum at a particular frequency, somewhere between privacy and company. Strangers share tables and ignore each other politely. It is possible to be alone there without being lonely, which is why writers keep coming back.",
  "The desert looks empty only to people who drive through it quickly. Stop, and the ground begins to move: lizards, beetles, the shadow of a hawk. Emptiness is usually just a failure of patience.",
  "My grandfather repaired watches at a bench by the window, where the light was honest. He worked with tweezers and held his breath at the delicate parts. A watch, he said, is a small argument against chaos.",
  "The first snowfall silences the neighborhood like a held breath. Cars soften into white loaves, and the streetlights wear halos. For one evening, everyone walks a little slower and speaks a little more quietly.",
];

/* =====================================================================
   CODE SNIPPETS — 10 per language, 4-8 lines each, real idioms.
   ===================================================================== */
export const SNIPPETS = {
javascript: [
`const debounce = (fn, ms) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};`,
`async function fetchUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(res.statusText);
  return res.json();
}`,
`const unique = arr => [...new Set(arr)];
const sum = arr => arr.reduce((a, b) => a + b, 0);
const avg = arr => sum(arr) / arr.length;`,
`class EventBus {
  constructor() { this.handlers = new Map(); }
  on(type, fn) {
    const list = this.handlers.get(type) ?? [];
    this.handlers.set(type, [...list, fn]);
  }
}`,
`const memo = fn => {
  const cache = new Map();
  return key => {
    if (!cache.has(key)) cache.set(key, fn(key));
    return cache.get(key);
  };
};`,
`document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('is-open');
  });
});`,
`const { name, age = 18, ...rest } = person;
const merged = { ...defaults, ...options };
const [first, ...others] = items;`,
`function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) {
    yield i;
  }
}
const evens = [...range(0, 10, 2)];`,
`const sleep = ms => new Promise(r => setTimeout(r, ms));
for (const url of urls) {
  await sleep(250);
  await fetch(url);
}`,
`const pipeline = (...fns) => input =>
  fns.reduce((acc, fn) => fn(acc), input);
const slug = pipeline(
  s => s.toLowerCase(),
  s => s.replace(/\\s+/g, '-')
);`,
],
python: [
`def fibonacci(n: int) -> list[int]:
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result`,
`from collections import Counter

def top_words(text, n=5):
    words = text.lower().split()
    return Counter(words).most_common(n)`,
`with open("data.csv") as f:
    rows = [line.strip().split(",") for line in f]
    header, *body = rows
    print(f"{len(body)} records loaded")`,
`class Stack:
    def __init__(self):
        self._items = []

    def push(self, item):
        self._items.append(item)

    def pop(self):
        return self._items.pop()`,
`squares = {x: x ** 2 for x in range(10)}
evens = [n for n in range(100) if n % 2 == 0]
pairs = list(zip(evens, squares.values()))`,
`import asyncio

async def main():
    tasks = [fetch(url) for url in urls]
    results = await asyncio.gather(*tasks)
    return [r for r in results if r]`,
`def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + [pivot] + quicksort(right)`,
`from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

    def dist(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5`,
`try:
    value = int(user_input)
except ValueError:
    value = 0
finally:
    print(f"parsed: {value}")`,
`def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item`,
],
cpp: [
`template <typename T>
T clamp(T value, T low, T high) {
    if (value < low) return low;
    if (value > high) return high;
    return value;
}`,
`std::vector<int> nums = {5, 2, 8, 1, 9};
std::sort(nums.begin(), nums.end());
auto it = std::find(nums.begin(), nums.end(), 8);
if (it != nums.end()) {
    std::cout << "found at " << it - nums.begin();
}`,
`class Timer {
public:
    Timer() : start_(std::chrono::steady_clock::now()) {}
    double elapsed() const {
        auto now = std::chrono::steady_clock::now();
        return std::chrono::duration<double>(now - start_).count();
    }
private:
    std::chrono::steady_clock::time_point start_;
};`,
`auto ptr = std::make_unique<Widget>(42);
auto shared = std::make_shared<Config>();
std::weak_ptr<Config> observer = shared;`,
`for (const auto& [key, value] : scores) {
    std::cout << key << ": " << value << '\\n';
}`,
`int factorial(int n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}
static_assert(sizeof(int) == 4, "expected 32-bit int");`,
`std::map<std::string, int> counts;
for (const auto& word : words) {
    ++counts[word];
}`,
`class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
};
class Circle : public Shape {
    double r_;
public:
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
};`,
`std::vector<int> v(100);
std::iota(v.begin(), v.end(), 1);
int total = std::accumulate(v.begin(), v.end(), 0);`,
`std::mutex mtx;
void increment(int& counter) {
    std::lock_guard<std::mutex> lock(mtx);
    ++counter;
}`,
],
c: [
`int binary_search(int *arr, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
`struct Node {
    int value;
    struct Node *next;
};

struct Node *head = NULL;`,
`char *buffer = malloc(size + 1);
if (buffer == NULL) {
    fprintf(stderr, "out of memory\\n");
    exit(EXIT_FAILURE);
}
memset(buffer, 0, size + 1);
free(buffer);`,
`void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}`,
`FILE *fp = fopen("log.txt", "r");
if (fp) {
    char line[256];
    while (fgets(line, sizeof line, fp)) {
        printf("%s", line);
    }
    fclose(fp);
}`,
`size_t my_strlen(const char *s) {
    const char *p = s;
    while (*p) p++;
    return (size_t)(p - s);
}`,
`#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define ARRAY_LEN(x) (sizeof(x) / sizeof((x)[0]))

int nums[] = {3, 1, 4, 1, 5, 9};
int count = ARRAY_LEN(nums);`,
`for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        matrix[i][j] = i * cols + j;
    }
}`,
`typedef struct {
    double x;
    double y;
} Point;

Point origin = { .x = 0.0, .y = 0.0 };`,
`int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "usage: %s <file>\\n", argv[0]);
        return 1;
    }
    return 0;
}`,
],
java: [
`public record User(String name, int age) {
    public boolean isAdult() {
        return age >= 18;
    }
}`,
`List<String> names = users.stream()
    .filter(u -> u.isActive())
    .map(User::getName)
    .sorted()
    .collect(Collectors.toList());`,
`public class Singleton {
    private static volatile Singleton instance;

    public static Singleton getInstance() {
        if (instance == null) {
            synchronized (Singleton.class) {
                if (instance == null) instance = new Singleton();
            }
        }
        return instance;
    }
}`,
`Map<String, Integer> counts = new HashMap<>();
for (String word : words) {
    counts.merge(word, 1, Integer::sum);
}`,
`try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    e.printStackTrace();
}`,
`Optional<User> user = repository.findById(id);
String label = user
    .map(User::getName)
    .orElse("anonymous");`,
`@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof Point p)) return false;
    return x == p.x && y == p.y;
}`,
`ExecutorService pool = Executors.newFixedThreadPool(4);
Future<Integer> result = pool.submit(() -> compute(42));
System.out.println(result.get());
pool.shutdown();`,
`public interface Repository<T, ID> {
    Optional<T> findById(ID id);
    List<T> findAll();
    T save(T entity);
    void deleteById(ID id);
}`,
`int[] nums = {5, 3, 8, 1};
Arrays.sort(nums);
int idx = Arrays.binarySearch(nums, 8);
System.out.printf("found at %d%n", idx);`,
],
sql: [
`SELECT name, email
FROM users
WHERE created_at > '2025-01-01'
ORDER BY created_at DESC
LIMIT 10;`,
`SELECT department, COUNT(*) AS headcount,
       AVG(salary) AS avg_salary
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;`,
`SELECT o.id, c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.status = 'shipped';`,
`INSERT INTO products (name, price, stock)
VALUES ('Keyboard', 79.99, 120),
       ('Mouse', 39.50, 200);`,
`UPDATE accounts
SET balance = balance - 100.00
WHERE id = 42
  AND balance >= 100.00;`,
`CREATE TABLE sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    wpm REAL NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);`,
`WITH ranked AS (
    SELECT name, score,
           RANK() OVER (ORDER BY score DESC) AS rnk
    FROM players
)
SELECT * FROM ranked WHERE rnk <= 3;`,
`SELECT u.name
FROM users u
WHERE NOT EXISTS (
    SELECT 1 FROM orders o
    WHERE o.user_id = u.id
);`,
`DELETE FROM logs
WHERE created_at < DATE('now', '-30 days');`,
`SELECT strftime('%Y-%m', created_at) AS month,
       SUM(total) AS revenue
FROM orders
GROUP BY month
ORDER BY month;`,
],
css: [
`.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}`,
`.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}`,
`:root {
  --accent: #7c5cff;
  --radius: 14px;
  --shadow: 0 10px 30px -12px rgb(0 0 0 / 0.3);
}`,
`@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    inset: 0;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
}`,
`.btn:hover {
  background-color: var(--accent);
  transform: translateY(-2px);
}
.btn:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}`,
`@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}`,
`.hero {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #0d1220, #1b2440);
}`,
`.tooltip::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
}`,
`ul.nav {
  list-style: none;
  display: flex;
  gap: 0.5rem;
}
ul.nav > li > a {
  padding: 0.5rem 1rem;
  text-decoration: none;
}`,
`.prose {
  max-width: 65ch;
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  line-height: 1.7;
}
.prose > * + * {
  margin-top: 1.25em;
}`,
],
html: [
`<article class="post">
  <header>
    <h2>Learning to type</h2>
    <time datetime="2026-08-09">Aug 9, 2026</time>
  </header>
  <p>Accuracy first, speed second.</p>
</article>`,
`<nav aria-label="Primary">
  <ul>
    <li><a href="/" aria-current="page">Home</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>`,
`<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>
  <button type="submit">Subscribe</button>
</form>`,
`<figure>
  <img src="keyboard.jpg" alt="A mechanical keyboard" width="800" height="500">
  <figcaption>Home row, where fingers live.</figcaption>
</figure>`,
`<details>
  <summary>What is WPM?</summary>
  <p>Words per minute: correct characters divided by five, per minute.</p>
</details>`,
`<table>
  <thead>
    <tr><th>Rank</th><th>Name</th><th>WPM</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Ada</td><td>142</td></tr>
  </tbody>
</table>`,
`<video controls playsinline width="640">
  <source src="demo.mp4" type="video/mp4">
  Your browser does not support video.
</video>`,
`<dialog id="confirm" aria-labelledby="confirm-title">
  <h2 id="confirm-title">Delete session?</h2>
  <button value="cancel">Cancel</button>
  <button value="ok" autofocus>Delete</button>
</dialog>`,
`<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Sunrise over the harbor">
</picture>`,
`<section aria-labelledby="stats-title">
  <h2 id="stats-title">Your stats</h2>
  <dl>
    <dt>Best WPM</dt><dd>96</dd>
    <dt>Accuracy</dt><dd>98.2%</dd>
  </dl>
</section>`,
],
typescript: [
`interface User {
  id: number;
  name: string;
  email?: string;
}

function greet(user: User): string {
  return \`Hello, \${user.name}\`;
}`,
`type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function unwrap<T>(r: Result<T>): T {
  if (!r.ok) throw r.error;
  return r.value;
}`,
`function first<T>(items: T[]): T | undefined {
  return items.length > 0 ? items[0] : undefined;
}
const nums = first<number>([1, 2, 3]);`,
`enum Status {
  Idle = 'idle',
  Running = 'running',
  Done = 'done',
}
let current: Status = Status.Idle;`,
`type Partial<T> = { [K in keyof T]?: T[K] };
type Readonly<T> = { readonly [K in keyof T]: T[K] };
type Keys = keyof User;`,
`class Queue<T> {
  private items: T[] = [];
  enqueue(item: T): void {
    this.items.push(item);
  }
  dequeue(): T | undefined {
    return this.items.shift();
  }
}`,
`async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json() as Promise<T>;
}`,
`function isString(value: unknown): value is string {
  return typeof value === 'string';
}
const mixed: unknown[] = ['a', 1, 'b'];
const strings = mixed.filter(isString);`,
`type EventMap = {
  click: { x: number; y: number };
  keydown: { key: string };
};
function on<K extends keyof EventMap>(
  type: K,
  handler: (e: EventMap[K]) => void
): void {}`,
`const config = {
  retries: 3,
  timeout: 5000,
} as const;
type Config = typeof config;
type Retries = Config['retries'];`,
],
go: [
`func divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}`,
`ch := make(chan int, 4)
go func() {
	for i := 0; i < 4; i++ {
		ch <- i * i
	}
	close(ch)
}()
for v := range ch {
	fmt.Println(v)
}`,
`type Shape interface {
	Area() float64
}

type Rect struct {
	W, H float64
}

func (r Rect) Area() float64 { return r.W * r.H }`,
`var wg sync.WaitGroup
for _, url := range urls {
	wg.Add(1)
	go func(u string) {
		defer wg.Done()
		fetch(u)
	}(url)
}
wg.Wait()`,
`counts := map[string]int{}
for _, word := range words {
	counts[word]++
}
if n, ok := counts["go"]; ok {
	fmt.Printf("go appears %d times\\n", n)
}`,
`func main() {
	data, err := os.ReadFile("config.json")
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(len(data), "bytes")
}`,
`select {
case msg := <-messages:
	fmt.Println("received", msg)
case <-time.After(2 * time.Second):
	fmt.Println("timeout")
}`,
`type Server struct {
	addr string
	mux  *http.ServeMux
}

func (s *Server) Start() error {
	return http.ListenAndServe(s.addr, s.mux)
}`,
`defer file.Close()
scanner := bufio.NewScanner(file)
for scanner.Scan() {
	line := strings.TrimSpace(scanner.Text())
	fmt.Println(line)
}`,
`nums := []int{3, 1, 4, 1, 5}
sort.Ints(nums)
total := 0
for _, n := range nums {
	total += n
}`,
],
rust: [
`fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];
    for item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}`,
`let config = std::fs::read_to_string("config.toml")
    .map_err(|e| format!("read failed: {e}"))?;
let port: u16 = config.trim().parse().unwrap_or(8080);`,
`enum Command {
    Start,
    Stop,
    Restart { delay_ms: u64 },
}

match cmd {
    Command::Start => run(),
    Command::Stop => halt(),
    Command::Restart { delay_ms } => restart(delay_ms),
}`,
`let names: Vec<String> = users
    .iter()
    .filter(|u| u.active)
    .map(|u| u.name.clone())
    .collect();`,
`struct Counter {
    count: u32,
}

impl Iterator for Counter {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        self.count += 1;
        if self.count <= 5 { Some(self.count) } else { None }
    }
}`,
`fn find_user(id: u32) -> Option<&'static str> {
    match id {
        1 => Some("ada"),
        2 => Some("linus"),
        _ => None,
    }
}
let name = find_user(1).unwrap_or("guest");`,
`use std::collections::HashMap;

let mut scores: HashMap<String, u32> = HashMap::new();
scores.insert(String::from("blue"), 10);
*scores.entry(String::from("blue")).or_insert(0) += 5;`,
`let s = String::from("hello");
let len = calculate_length(&s);

fn calculate_length(s: &String) -> usize {
    s.len()
}`,
`let handle = std::thread::spawn(move || {
    let sum: u64 = (1..=1_000_000).sum();
    sum
});
let result = handle.join().unwrap();`,
`#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: f64,
    y: f64,
}

impl Point {
    fn dist(&self) -> f64 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}`,
],
csharp: [
`public class Person
{
    public string Name { get; set; } = string.Empty;
    public int Age { get; init; }
    public bool IsAdult => Age >= 18;
}`,
`var adults = people
    .Where(p => p.Age >= 18)
    .OrderBy(p => p.Name)
    .Select(p => new { p.Name, p.Age })
    .ToList();`,
`public async Task<string> DownloadAsync(string url)
{
    using var client = new HttpClient();
    var response = await client.GetAsync(url);
    response.EnsureSuccessStatusCode();
    return await response.Content.ReadAsStringAsync();
}`,
`public record Order(int Id, decimal Total)
{
    public decimal WithTax(decimal rate) => Total * (1 + rate);
}`,
`var counts = new Dictionary<string, int>();
foreach (var word in words)
{
    counts[word] = counts.GetValueOrDefault(word) + 1;
}`,
`public interface IRepository<T> where T : class
{
    Task<T?> GetByIdAsync(int id);
    Task<IEnumerable<T>> GetAllAsync();
    Task AddAsync(T entity);
}`,
`string message = status switch
{
    Status.Active => "Running",
    Status.Paused => "On hold",
    _ => "Unknown",
};`,
`public static IEnumerable<int> Fibonacci()
{
    int a = 0, b = 1;
    while (true)
    {
        yield return a;
        (a, b) = (b, a + b);
    }
}`,
`try
{
    var json = JsonSerializer.Serialize(settings);
    File.WriteAllText(path, json);
}
catch (IOException ex)
{
    Console.Error.WriteLine($"Save failed: {ex.Message}");
}`,
`var grouped = orders
    .GroupBy(o => o.CustomerId)
    .Select(g => new { Customer = g.Key, Total = g.Sum(o => o.Total) })
    .OrderByDescending(x => x.Total);`,
],
symbols: [
`{}[]()<>{}[]()<> !== === => -> :: && || ?? ?. ... ${'$'}{x}`,
`(a && b) || (!c && d) ? x[i++] : y[--j]; obj?.prop ?? fallback;`,
`arr.map((x) => ({ ...x, id: x.id + 1 })).filter((x) => x.id % 2 === 0);`,
`if ((mask & 0xFF) << 2 | (flags >> 3) ^ ~bits) { count += (n % 7); }`,
`Vec<Box<dyn Fn(&str) -> Result<(), Error>>>::new(); a::b::<T>(&mut x);`,
`SELECT * FROM t WHERE (a >= 10 AND b <= 20) OR c != 'x';`,
`#define SQ(x) ((x) * (x)); int *p = &arr[0]; *p += 2; p++;`,
`const re = /^[a-z]+(\\d{2,4})?$/gi; str.replace(/\\s+/g, '_');`,
`dict = {"k": [1, 2, 3], "v": (4, 5)}; s = {x**2 for x in r}`,
`template<class T, class U = int> auto f(T&& t) -> decltype(t + U{});`,
`x |= 1 << n; y &= ~(1 << n); z ^= mask; w = (w >> 4) | (w << 28);`,
`@media (min-width: 768px) { .a > .b ~ .c[data-x="1"]::after {} }`,
],
};

/* =====================================================================
   Lightweight syntax tokenizer.
   Returns [{ text, cls|null }] whose concatenated text === input exactly.
   Display-only: the typing engine always compares against plain text.
   ===================================================================== */
const KEYWORDS = {
  javascript: 'const let var function return if else for while class new async await import export from default of in try catch finally throw yield typeof this extends super static get set null undefined true false',
  typescript: 'const let var function return if else for while class new async await import export from default of in try catch finally throw yield typeof this interface type enum implements extends keyof readonly as is unknown never any string number boolean void null undefined true false private public',
  python: 'def return if elif else for while class import from as with try except finally raise yield lambda pass break continue global nonlocal in is not and or None True False async await self',
  cpp: 'template typename class struct public private protected virtual override const static auto int double float char bool void return if else for while new delete nullptr namespace using std explicit default sizeof true false this',
  c: 'int char float double void struct typedef const static return if else for while sizeof NULL FILE size_t unsigned long short break continue switch case default',
  java: 'public private protected static final class interface record extends implements return if else for while new void int double boolean String var try catch finally throw throws import package null true false this synchronized volatile',
  sql: 'SELECT FROM WHERE AND OR NOT NULL AS ORDER BY GROUP HAVING LIMIT JOIN ON INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE PRIMARY KEY FOREIGN REFERENCES INTEGER REAL TIMESTAMP DEFAULT COUNT AVG SUM RANK OVER WITH EXISTS DESC ASC AUTOINCREMENT',
  css: 'display position flex grid gap margin padding border background color transform transition animation content width height inset top left right bottom from to root media keyframes hover focus-visible after important',
  html: '',
  go: 'func return if else for range go chan select case defer type struct interface map var const package import nil true false make close string int float64 error bool sync time',
  rust: 'fn let mut return if else for while match impl struct enum trait use pub mod self Some None Ok Err Option Result Vec String type where move dyn Box ref static const crate unwrap derive',
  csharp: 'public private protected static class record interface async await using var new return if else foreach for while string int decimal bool void Task get set init where namespace try catch throw null true false yield switch',
  symbols: '',
};

const STR_RE = {
  python: /("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:[^"\\\n]|\\.)*"|f?'(?:[^'\\\n]|\\.)*')/,
  sql: /('(?:[^'\n]|'')*')/,
  html: /("[^"\n]*"|'[^'\n]*')/,
  default: /(`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/,
};

const CMT_RE = {
  python: /(#[^\n]*)/,
  sql: /(--[^\n]*)/,
  html: /(<!--[\s\S]*?-->)/,
  css: /(\/\*[\s\S]*?\*\/)/,
  default: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/,
};

export function tokenize(code, langId) {
  const kwSet = new Set((KEYWORDS[langId] || '').split(/\s+/).filter(Boolean));
  const strRe = STR_RE[langId] || STR_RE.default;
  const cmtRe = CMT_RE[langId] || CMT_RE.default;

  // Pass 1: split out comments and strings (comments first).
  const combined = new RegExp(`${cmtRe.source}|${strRe.source}`, 'g');
  const segments = [];
  let last = 0, m;
  while ((m = combined.exec(code)) !== null) {
    if (m.index > last) segments.push({ text: code.slice(last, m.index), cls: null });
    segments.push({ text: m[0], cls: m[1] !== undefined ? 'cmt' : 'str' });
    last = m.index + m[0].length;
  }
  if (last < code.length) segments.push({ text: code.slice(last), cls: null });

  // Pass 2: within plain segments, mark numbers, keywords, function names.
  const out = [];
  const wordRe = /(\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*)/g;
  for (const seg of segments) {
    if (seg.cls) { out.push(seg); continue; }
    let idx = 0, w;
    wordRe.lastIndex = 0;
    while ((w = wordRe.exec(seg.text)) !== null) {
      if (w.index > idx) out.push({ text: seg.text.slice(idx, w.index), cls: null });
      const word = w[0];
      let cls = null;
      if (/^\d/.test(word)) cls = 'num';
      else if (kwSet.has(word) || (langId === 'sql' && kwSet.has(word.toUpperCase()))) cls = 'kw';
      else if (seg.text[w.index + word.length] === '(') cls = 'fn';
      out.push({ text: word, cls });
      idx = w.index + word.length;
    }
    if (idx < seg.text.length) out.push({ text: seg.text.slice(idx), cls: null });
  }
  return out;
}

/* =====================================================================
   Content generation helpers.
   ===================================================================== */
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

export function generateWords(diff, count) {
  const pool = WORDS[diff] || WORDS.medium;
  const out = [];
  let prev = '';
  for (let i = 0; i < count; i++) {
    let w = pick(pool);
    if (w === prev) w = pick(pool);
    out.push(w);
    prev = w;
  }
  return out.join(' ');
}

export function generateQuote() {
  const q = pick(QUOTES);
  return `${q.text} — ${q.by}`;
}

export function generateParagraph() {
  return pick(PARAGRAPHS);
}

export function generateSnippet(langId) {
  const pool = SNIPPETS[langId] || SNIPPETS.javascript;
  return pick(pool);
}
