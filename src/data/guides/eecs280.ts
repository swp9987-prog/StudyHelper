import { TopicStudyGuide } from '../../types';

export const EECS280_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== um-280-1: Pointers, Refs, Arrays & Memory Model =====================
  'um-280-1': {
    summary:
      'C++의 메모리 모델과 포인터는 UMich EECS 280의 모든 프로젝트(P1 Stats, P2 Computer Vision의 Matrix/Image 픽셀 순회, P4 Doubly Linked List)와 후속 시스템 과목(EECS 281, 370, 482)의 기반입니다. 변수가 메모리 어느 영역(Stack vs Heap)에 놓이고, 값 복사·참조·포인터 전달이 활성화 레코드(Stack Frame)를 어떻게 바꾸는지 그림으로 그릴 수 있어야 합니다. 특히 EECS 280에서는 배열 인덱스 대신 포인터 산술과 반열린 구간 [begin, end) 순회(Traversal by Pointer), 그리고 엄격한 const 정확성이 시험과 오토그레이더의 핵심 채점 기준입니다.',
    sections: [
      {
        heading: '1. C++ 메모리 4대 영역과 스택 프레임(Activation Record)',
        body: [
          'C++ 프로그램이 실행되면 운영체제는 프로세스 메모리를 크게 4개 구역으로 나눕니다: 기계어 명령어가 저장되는 Code(Text), 전역·정적 변수가 프로그램 종료까지 머무는 Static/Global, 함수 호출마다 자동으로 쌓이고(Push) 반환 시 해제되는(Pop) Stack, 그리고 프로그래머가 new/delete로 직접 수명을 제어하는 Heap입니다.',
          '함수가 호출될 때마다 Stack 위에는 해당 함수의 매개변수와 지역 변수를 담은 활성화 레코드(Activation Record, 스택 프레임)가 생성됩니다. 함수가 return하면 그 스택 프레임은 즉시 무효화되므로, 지역 변수의 주소(&local)나 참조를 함수 밖으로 반환하면 이미 사라진 메모리를 가리키는 댕글링 포인터(Dangling Pointer)가 되어 치명적인 Undefined Behavior(UB)를 일으킵니다.',
        ],
        bullets: [
          'Stack: 컴파일 시점 고정 크기 지역 변수, LIFO 자동 관리, 매우 빠름 (스코프 종료 시 즉시 소멸)',
          'Heap: 런타임에 크기가 결정되는 동적 객체, new/delete로 수동 관리 (누수·Double Free 주의)',
          'Memory Diagram 습관: 모든 변수를 [이름 | 주소 | 값] 상자로 그리고, 포인터는 주소 화살표로 시각화',
          'Undefined Behavior(UB): 초기화 안 된 변수 읽기, 배열 범위 초과, 댕글링 포인터 역참조 — 컴파일러가 경고 없이 엉뚱한 동작을 허용',
        ],
      },
      {
        heading: '2. 포인터(*, &), 참조(T&)와 매개변수 전달 전략',
        body: [
          '포인터(int* p)는 다른 객체의 메모리 주소를 값으로 저장하는 독립된 객체입니다. &x로 주소를 얻고(Address-of), *p로 그 주소에 들어 있는 실제 객체에 접근(Dereference)합니다. 포인터는 언제든 다른 주소를 가리키도록 재지정할 수 있고, 아무것도 가리키지 않음을 뜻하는 nullptr을 가질 수 있습니다.',
          '반면 참조(int& r = x)는 기존 객체에 붙이는 별명(Alias)입니다. 선언과 동시에 반드시 유효한 객체로 초기화되어야 하며, null이 될 수 없고, 한 번 묶인 대상을 다른 객체로 바꿀 수 없습니다. 큰 구조체나 std::vector를 함수에 넘길 때 값 전달(Call by Value)은 전체 데이터를 복사해 느리지만, 상수 참조(const T&)를 쓰면 복사 비용 0(O(1))으로 원본 수정까지 컴파일 타임에 원천 봉쇄할 수 있습니다.',
        ],
        bullets: [
          'Call by Value (T x): 복사본 생성 — int, double, 포인터 자체처럼 작고 값 수정 불필요할 때',
          'Call by Reference (T& x): 원본 직접 수정 목적 (예: swap, 출력 매개변수) — null 불가능',
          'Call by Const Reference (const T& x): 큰 객체(string, vector, Matrix)를 복사 없이 읽기 전용 전달 (EECS 280 최다 사용)',
          'Call by Pointer (T* p): 선택적(nullptr 가능) 대상이거나 배열 구간 [begin, end)을 넘길 때',
        ],
      },
      {
        heading: '3. 배열-포인터 감쇠(Decay)와 [begin, end) 반열린 구간 순회',
        body: [
          'C++ 내장 배열 int arr[5]는 메모리에 연속적으로 배치됩니다. 배열 이름 arr을 식에 쓰면 대부분 첫 번째 원소의 주소(&arr[0], 타입 int*)로 자동 변환되는데, 이를 배열-포인터 감쇠(Array-to-Pointer Decay)라 합니다. 따라서 함수 매개변수로 void foo(int arr[])라고 써도 컴파일러는 void foo(int* arr)로 취급하며, 함수 내부에서 sizeof(arr)은 배열 전체 크기가 아니라 포인터 크기(64비트 기준 8바이트)가 됩니다.',
          '포인터 산술 p + k는 단순히 주소에 k바이트를 더하는 것이 아니라 k * sizeof(*p) 바이트만큼 이동합니다. EECS 280과 C++ STL은 항상 첫 원소를 가리키는 begin과 마지막 원소 "바로 다음"을 가리키는 end(One-Past-the-End)의 반열린 구간 [begin, end)를 사용합니다. 이 방식은 빈 구간이 begin == end로 깔끔하게 표현되고, 원소 개수가 정확히 end - begin이 되며, 루프 조건이 ptr < end(또는 ptr != end)로 통일되는 장점이 있습니다.',
        ],
        bullets: [
          '포인터 산술: arr[i]는 정의상 *(arr + i)와 완전히 동일 (int* p에 p + 1은 4바이트 증가)',
          'One-Past-the-End 규칙: arr + N 주소 계산과 비교(ptr != arr + N)는 합법이지만, *(arr + N) 역참조는 UB!',
          'Traversal by Pointer 패턴: for (const int* p = arr; p < arr + size; ++p) { ... *p ... }',
          'C-Style String: char 배열 끝에 반드시 널 종단 문자 \'\\0\'(ASCII 0)가 있어야 하며, 길이 n 문자열은 n + 1 바이트 필요',
        ],
      },
      {
        heading: '4. const 정확성(const-Correctness)과 Right-to-Left 판독법',
        body: [
          'EECS 280에서 const는 단순한 장식이 아니라 API 계약이자 컴파일러가 검사하는 안전장치입니다. 포인터와 const가 함께 나오면 선언을 오른쪽에서 왼쪽(Right-to-Left Rule)으로 읽으세요. const int* p (또는 int const* p)는 "p는 const int를 가리키는 포인터"이므로 p를 다른 주소로 바꿀 수는 있지만 *p로 값을 수정할 수는 없습니다.',
          '반대로 int* const p는 "p는 int를 가리키는 const 포인터"이므로 *p로 값은 바꿀 수 있지만 p가 가리키는 주소 자체는 바꿀 수 없습니다. 또한 일반 int*를 const int*로 넘기는 것(권한 축소)은 안전해 자동 허용되지만, const int*를 int*로 넘기는 것(권한 확대)은 컴파일 에러로 차단됩니다.',
        ],
        bullets: [
          'const int* p: pointer to const int (*p 수정 불가, p 재지정 가능 — 읽기 전용 순회 표준)',
          'int* const p: const pointer to int (*p 수정 가능, p 재지정 불가 — 참조와 유사)',
          'const int* const p: 주소도, 가리키는 값도 모두 수정 불가',
          'const 전염성: 함수가 인자를 수정하지 않는데도 const를 빼먹으면, const 객체를 가진 호출자가 그 함수를 부를 수 없음',
        ],
      },
    ],
    comparisonTable: {
      title: 'C++ 매개변수 전달 방식 5종 완벽 비교',
      headers: ['전달 방식', '구문 예시', '복사 비용', '원본 수정', 'nullptr 허용', 'EECS 280 주 사용처'],
      rows: [
        ['값 전달', 'void f(int x)', 'sizeof(T) 복사', '불가', '해당 없음', 'int, double, char 등 기본형'],
        ['참조 전달', 'void f(int& x)', '없음 (O(1))', '가능', '불가 (X)', 'swap, 상태 변경이 필요한 객체'],
        ['상수 참조 전달', 'void f(const Matrix& m)', '없음 (O(1))', '불가 (컴파일 차단)', '불가 (X)', 'P2 Matrix/Image, vector, string 읽기'],
        ['포인터 전달', 'void f(int* p)', '포인터 8B 복사', '가능 (*p = ...)', '가능 (O)', 'P2 C-style ADT 수정, 배열 쓰기 순회'],
        ['상수 포인터 전달', 'void f(const int* p)', '포인터 8B 복사', '불가', '가능 (O)', '[begin, end) 읽기 전용 포인터 순회'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 스택 프레임 & 포인터 산술 트레이싱 (EECS 280 Midterm 빈출)',
        problem:
          '다음 코드 실행 후 arr의 모든 원소와 x, y의 최종 값을 메모리 주소 흐름에 따라 추적하시오:\nint arr[4] = {10, 20, 30, 40};\nint* p = arr + 1;\nint& r = *(p + 1);\nr += 5;\n*p = r - arr[0];\np += 2;\nint x = *(p - 1);',
        steps: [
          '초기 상태: arr = {10, 20, 30, 40}. arr[0]의 주소를 0x100이라 두면 arr[1]=0x104, arr[2]=0x108, arr[3]=0x10C이다.',
          'int* p = arr + 1; ⇒ p는 &arr[1] (0x104)을 가리킨다. (*p == 20)',
          'int& r = *(p + 1); ⇒ p + 1은 &arr[2] (0x108)이므로, r은 arr[2]의 별명(Alias)이 된다.',
          'r += 5; ⇒ arr[2]가 30 + 5 = 35로 변경된다. 현재 arr = {10, 20, 35, 40}.',
          '*p = r - arr[0]; ⇒ *p는 arr[1]이므로 arr[1] = 35 - 10 = 25로 변경된다. 현재 arr = {10, 25, 35, 40}.',
          'p += 2; ⇒ p는 &arr[1 + 2] = &arr[3] (0x10C)을 가리킨다. 따라서 int x = *(p - 1);은 arr[2]의 값 35를 읽는다.',
        ],
        answer: 'arr = {10, 25, 35, 40}, *p = 40 (arr[3]), r = 35 (arr[2]), x = 35',
      },
      {
        title: '예제 2: const 포인터 컴파일 가능성 판별 (Right-to-Left Rule)',
        problem:
          'int a = 1, b = 2; const int c = 3; 이 선언되어 있을 때, 다음 5줄 중 컴파일 에러가 발생하는 줄과 이유를 판별하시오:\n(1) const int* p1 = &a;\n(2) *p1 = 10;\n(3) p1 = &c;\n(4) int* const p2 = &a;\n(5) p2 = &b;',
        steps: [
          '(1) const int* p1 = &a; ⇒ 합법(OK). 비-const 변수 a의 주소를 읽기 전용 포인터로 받는 것은 권한 축소이므로 안전하다.',
          '(2) *p1 = 10; ⇒ 컴파일 에러! p1은 const int를 가리키는 포인터이므로 p1을 통해 값을 수정할 수 없다(원본 a가 비-const여도 불가).',
          '(3) p1 = &c; ⇒ 합법(OK). 포인터 p1 자체는 const가 아니므로 다른 const int 변수 c를 가리키도록 재지정할 수 있다.',
          '(4) int* const p2 = &a; ⇒ 합법(OK). p2는 초기화된 뒤 주소를 못 바꾸는 상수 포인터이며, *p2 = 99 같은 값 수정은 가능하다.',
          '(5) p2 = &b; ⇒ 컴파일 에러! p2 자체에 const가 붙어 있어 초기화 이후 다른 주소로 재대입할 수 없다.',
        ],
        answer: '(2)와 (5)에서 컴파일 에러 발생. (1), (3), (4)는 정상 컴파일',
      },
    ],
    codeExample: {
      title: 'EECS 280 스타일 [begin, end) 포인터 순회 & const 정확성 구현',
      language: 'cpp',
      code: `#include <cassert>
#include <iostream>

// REQUIRES: begin < end (유효한 비어있지 않은 [begin, end) 구간)
// EFFECTS:  구간 내 최댓값을 가리키는 읽기 전용 포인터 반환
const int* find_max_ptr(const int* begin, const int* end) {
    assert(begin < end);
    const int* best = begin;
    for (const int* ptr = begin + 1; ptr < end; ++ptr) {
        if (*ptr > *best) {
            best = ptr;
        }
    }
    return best;
}

// REQUIRES: begin <= end
// MODIFIES: [begin, end) 구간 원소들
// EFFECTS:  구간 원소 순서를 제자리(in-place)에서 뒤집음
void reverse_range(int* begin, int* end) {
    assert(begin <= end);
    int* left = begin;
    int* right = end - 1;
    while (left < right) {
        int temp = *left;
        *left = *right;
        *right = temp;
        ++left;
        --right;
    }
}

// REQUIRES: str은 '\\0'로 끝나는 유효한 C-string
// EFFECTS:  널 문자를 제외한 문자열 길이 반환
int my_strlen(const char* str) {
    const char* p = str;
    while (*p != '\\0') {
        ++p;
    }
    return static_cast<int>(p - str);
}

int main() {
    int data[] = {4, 9, 2, 7, 5};
    const int* max_p = find_max_ptr(data, data + 5);
    std::cout << "max = " << *max_p << "\\n";
    reverse_range(data, data + 5);
    std::cout << "len = " << my_strlen("UMich280") << "\\n";
}`,
      walkthrough: [
        'EECS 280의 RME(REQUIRES / MODIFIES / EFFECTS) 주석 규약과 assert()를 사용해 사전 조건 위반을 런타임에 즉시 포착합니다.',
        'find_max_ptr는 입력을 수정하지 않으므로 매개변수와 반환 타입 모두 const int*로 선언해 const 배열에서도 호출 가능하게 합니다.',
        'reverse_range는 양 끝 포인터 left, right를 안쪽으로 좁히며 인덱스 변수 없이 순수 포인터 산술로 배열을 뒤집습니다.',
        'my_strlen은 널 종단 문자 \'\\0\'을 만날 때까지 포인터를 전진시킨 뒤 두 포인터의 차(p - str)로 길이를 O(n)에 계산합니다.',
      ],
    },
    pitfalls: [
      '지역 변수의 주소/참조 반환: 함수 안의 int x = 42; 에 대해 return &x;를 하면 함수 종료 즉시 스택 프레임이 날아가 댕글링 포인터 UB가 발생합니다.',
      'One-Past-the-End 포인터 역참조: end = arr + N일 때 while (p <= end)로 실수하면 마지막 반복에서 *end를 읽어 힙/스택 버퍼 오버플로우(AddressSanitizer 에러)가 터집니다.',
      '함수 인자에서 sizeof(arr)로 배열 길이 계산 시도: void print(int arr[])에서 arr은 int*로 감쇠하므로 sizeof(arr)/sizeof(arr[0])는 항상 2(8/4) 같은 엉뚱한 값이 나옵니다. 반드시 size나 end 포인터를 함께 넘기세요.',
      'C-string 널 문자 \'\\0\' 공간 누락: "hello"(5글자)를 담으려면 char buf[6]이어야 합니다. char buf[5]에 넣으면 널 문자가 없어 출력 시 쓰레기 메모리를 계속 읽습니다.',
    ],
    practiceTask:
      '배열 인덱스 []를 전혀 사용하지 않고 순수 포인터 순회만으로, [begin, end) 구간에서 target과 일치하는 첫 번째 원소의 포인터를 반환(없으면 end 반환)하는 const int* find_first(const int* begin, const int* end, int target) 함수를 작성하시오.',
    practiceHint:
      'for 루프로 const int* ptr = begin; ptr < end; ++ptr를 순회하며 *ptr == target이면 즉시 ptr을 반환하고, 루프가 끝날 때까지 못 찾으면 end(반열린 구간의 센티넬!)를 반환하세요.',
    practiceSolution: `// REQUIRES: begin <= end (유효한 반열린 구간 [begin, end))
// EFFECTS:  [begin, end)에서 값이 target인 첫 원소의 포인터 반환.
//           찾지 못하면 end 반환 (std::find와 동일한 STL 규약).
const int* find_first(const int* begin, const int* end, int target) {
    assert(begin <= end);
    for (const int* ptr = begin; ptr < end; ++ptr) {
        if (*ptr == target) {
            return ptr;
        }
    }
    return end;
}`,
    quizzes: [
      {
        question: '64비트 시스템에서 void inspect(int arr[10]) 함수 내부에서 sizeof(arr)을 출력하면 어떤 결과가 나오는가?',
        options: ['40 (10 * 4바이트)', '10 (배열 원소 개수)', '8 (int* 포인터 크기)', '컴파일 에러'],
        answerIndex: 2,
        explanation:
          '함수 매개변수 자리의 int arr[10]은 컴파일러에 의해 int* arr로 배열-포인터 감쇠됩니다. 따라서 sizeof(arr)은 배열 크기가 아니라 64비트 포인터 크기인 8바이트입니다.',
      },
      {
        question: '다음 중 "포인터가 가리키는 대상의 값은 수정할 수 있지만, 포인터가 가리키는 주소 자체는 변경할 수 없는" 선언은?',
        options: ['const int* p = &x;', 'int const* p = &x;', 'int* const p = &x;', 'const int* const p = &x;'],
        answerIndex: 2,
        explanation:
          'Right-to-Left 규칙으로 읽으면 int* const p는 "const pointer to int"입니다. 주소 재지정(p = &y)은 불가하지만 *p = 5는 가능합니다. 보기 1과 2는 완전히 같은 의미(pointer to const int)입니다.',
      },
      {
        question: 'int a[5] = {2, 4, 6, 8, 10}; int* p = a + 3; 일 때, *(p - 2) + p[1]의 값은?',
        options: ['12', '14', '16', 'Undefined Behavior'],
        answerIndex: 1,
        explanation:
          'p는 &a[3](값 8)을 가리킵니다. *(p - 2)는 a[1] = 4이고, p[1]은 *(p + 1) = a[4] = 10입니다(여전히 유효 범위 내!). 따라서 4 + 10 = 14입니다.',
      },
      {
        question: '큰 객체 std::vector<double>을 함수에 전달해 평균값만 계산하려 한다. EECS 280 스타일에 가장 적합한 매개변수 선언은?',
        options: [
          'double mean(std::vector<double> v)',
          'double mean(std::vector<double>& v)',
          'double mean(const std::vector<double>& v)',
          'double mean(std::vector<double>* const v)',
        ],
        answerIndex: 2,
        explanation:
          'const std::vector<double>&는 불필요한 O(n) 복사를 피하면서(참조), 원본 수정 방지 및 const vector/임시 객체 전달까지 모두 허용하는 C++ 모범 규약입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 공식 코스 노트 & 프로젝트 스펙',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'LearnCpp.com — References, Pointers & Const',
        url: 'https://www.learncpp.com/',
        type: 'doc',
      },
      {
        label: 'Python Tutor C++ — 스택/힙 메모리 & 포인터 시각화',
        url: 'https://pythontutor.com/cpp.html',
        type: 'interactive',
      },
    ],
  },

  // ===================== um-280-2: ADT, Classes, Inheritance & Polymorphism =====================
  'um-280-2': {
    summary:
      '객체지향 프로그래밍(OOP)과 다형성은 EECS 280 P2(C-style ADT)에서 P3(Euchre 카드 게임의 Card·Pack·Player 클래스 계층)로 도약하는 핵심 분기점입니다. 표현 불변식(Representation Invariants)을 private으로 캡슐화하고, 생성자 초기화 리스트와 const 멤버 함수, 연산자 오버로딩을 올바르게 작성하는 법을 익힙니다. 나아가 virtual 함수와 동적 바인딩(Dynamic Dispatch), 순수 가상 함수(= 0)를 이용한 추상 인터페이스, 가상 소멸자, 그리고 객체 잘림(Object Slicing) 방지 전략을 완벽히 마스터합니다.',
    sections: [
      {
        heading: '1. ADT, 표현 불변식(Representation Invariant)과 캡슐화',
        body: [
          '추상 자료형(ADT)은 "데이터가 내부적으로 어떻게 저장되는지(Implementation)"와 "외부에서 어떤 연산을 쓸 수 있는지(Interface)"를 분리하는 설계 원칙입니다. EECS 280 P2에서는 struct Matrix와 함수들을 묶어 C-style ADT를 구현했지만 사용자가 matrix->width = -5처럼 내부 필드를 망가뜨리는 것을 컴파일러가 막지 못했습니다.',
          'C++ class는 멤버 변수를 private으로 숨기고 오직 검증된 public 멤버 함수를 통해서만 상태를 변경하도록 강제합니다. 이때 객체가 살아있는 동안 항상 참이어야 하는 내부 조건(예: 0 <= width <= MAX_MATRIX_WIDTH, Pack의 next 인덱스가 0..24 범위)을 표현 불변식(Representation Invariant)이라 하며, 생성자가 이를 최초로 확립하고 모든 멤버 함수가 이를 유지해야 합니다.',
        ],
        bullets: [
          'struct vs class: C++에서 유일한 문법 차이는 기본 접근 지정자(struct는 public, class는 private)',
          '표현 불변식(Rep Invariant): private 멤버들 사이의 약속 — 외부 코드는 이를 몰라도 안전하게 인터페이스만 사용',
          '캡슐화 이점: 내부 자료구조를 배열에서 연결 리스트로 갈아엎어도 public 인터페이스만 유지하면 클라이언트 코드 수정 0줄',
        ],
      },
      {
        heading: '2. 생성자 초기화 리스트, const 멤버 함수 & 연산자 오버로딩',
        body: [
          '생성자에서 멤버 변수를 초기화할 때는 본문({ ... }) 안에서 대입(=)하지 말고, 반드시 콜론(:) 뒤의 멤버 초기화 리스트(Member Initializer List)를 써야 합니다. 본문에 대입하면 멤버가 먼저 기본 생성된 뒤 다시 대입되는 이중 작업이 일어나며, 특히 const 멤버, 참조 멤버(T&), 기본 생성자가 없는 클래스 멤버는 초기화 리스트 없이는 컴파일 자체가 불가능합니다. 주의할 점은 초기화 순서가 리스트에 적은 순서가 아니라 클래스에 선언된 멤버 순서라는 것입니다.',
          '객체 상태를 바꾸지 않는 getter나 출력 함수에는 매개변수 목록 뒤에 const를 붙여야 합니다(예: Suit get_suit() const;). 이는 숨겨진 this 포인터의 타입을 const Card* const로 만들어, const Card& 객체에서도 호출될 수 있게 보장합니다. P3 Euchre에서는 Card 비교를 위해 operator<, operator==와 출력용 비멤버 함수 operator<<(std::ostream& os, const Card& c)를 오버로딩합니다.',
        ],
        bullets: [
          '초기화 리스트 문법: Card(Rank r, Suit s) : rank(r), suit(s) {} (선언 순서대로 초기화됨!)',
          'const 멤버 함수: const 객체나 const 참조 위에서는 오직 const 멤버 함수만 호출 가능',
          'operator<< 규약: 좌항이 std::ostream이므로 반드시 비멤버 함수로 작성하고 std::ostream&를 반환해 체이닝(os << a << b) 지원',
        ],
      },
      {
        heading: '3. 상속(Inheritance), IS-A 관계와 객체 잘림(Object Slicing)',
        body: [
          'public 상속(class SimplePlayer : public Player)은 "파생 클래스는 기반 클래스의 일종이다(IS-A)"라는 인터페이스 계약을 모델링합니다. 파생 객체의 메모리 레이아웃은 앞부분에 기반 클래스 서브객체(Base Subobject)가 놓이고 그 뒤에 파생 클래스 고유 멤버가 붙는 형태입니다. 따라서 파생 객체가 생성될 때는 항상 기반 클래스 생성자가 먼저 실행되고, 소멸할 때는 정반대로 파생 소멸자 → 기반 소멸자 순서로 실행됩니다.',
          'C++에서 가장 치명적인 초보자 함정은 객체 잘림(Object Slicing)입니다. Derived d; Base b = d; 처럼 파생 객체를 기반 클래스 "값"으로 복사하거나 값 전달 함수 void play(Player p)에 넘기면, Base 크기만큼만 복사되고 Derived 고유 멤버와 vptr 정보가 통째로 잘려 나갑니다! 다형성을 쓰려면 반드시 기반 클래스 포인터(Player*) 또는 참조(Player&)로 다루어야 합니다.',
        ],
        bullets: [
          '생성/소멸 순서: 생성은 Base → Derived, 소멸은 Derived → Base (스택 해제 순서와 동일)',
          '접근 지정자: private(자신만), protected(자신 + 파생 클래스), public(모두)',
          'Object Slicing 방지: std::vector<Player> 대신 std::vector<Player*> (또는 스마트 포인터) 사용',
        ],
      },
      {
        heading: '4. 가상 함수(virtual), 동적 바인딩 & 추상 기반 클래스',
        body: [
          'C++에서 기본 멤버 함수 호출은 정적 바인딩(Static Binding)입니다. 즉 Base* ptr = new Derived(); 에서 비-가상 함수를 호출하면 런타임에 실제 객체가 Derived라도 포인터의 정적 타입(Base*)만 보고 Base의 함수를 호출합니다. 기반 함수 앞에 virtual 키워드를 붙이면 동적 바인딩(Dynamic Dispatch)이 활성화되어, 런타임에 객체 내부의 가상 함수 테이블(vtable)을 조회해 실제 동적 타입(Derived)의 오버라이드 함수를 실행합니다.',
          'P3 Euchre의 Player처럼 공통 인터페이스만 정의하고 직접 객체를 만들면 안 되는 기반 클래스에는 순수 가상 함수(virtual bool make_trump(...) const = 0;)를 선언합니다. 순수 가상 함수를 하나라도 가진 클래스는 추상 클래스(Abstract Base Class)가 되어 직접 인스턴스화(Player p;)가 컴파일 에러로 차단됩니다. 그리고 다형적 기반 클래스에는 반드시 virtual ~Base() = default; 가상 소멸자를 선언해야 delete base_ptr; 시 파생 클래스 소멸자까지 온전히 호출됩니다.',
        ],
        bullets: [
          '정적 타입(포인터/참조 선언 타입) vs 동적 타입(실제 메모리에 생성된 객체 타입)',
          'override 키워드: 파생 함수 뒤에 붙여두면 시그니처 오타(const 누락 등)를 컴파일 에러로 즉시 잡아줌',
          '순수 가상 함수(= 0): 추상 클래스 선언 — 모든 파생 클래스가 반드시 구현해야 하는 계약',
          '가상 소멸자 필수 규칙: virtual 함수가 하나라도 있는 기반 클래스는 무조건 virtual ~Base() 선언!',
        ],
      },
    ],
    comparisonTable: {
      title: 'C++ 바인딩·오버라이딩·다형성 메커니즘 5종 비교',
      headers: ['메커니즘', '결정 시점', '기반 키워드', '상속 필요', '핵심 동작 & EECS 280 예시'],
      rows: [
        ['정적 바인딩 (비-virtual)', '컴파일 타임', '없음', '선택', '포인터/참조의 정적 타입 기준 호출 (일반 getter)'],
        ['동적 바인딩 (virtual)', '런타임 (vtable)', 'virtual', '필수', '포인터/참조가 가리키는 실제 객체 타입 기준 호출'],
        ['순수 가상 함수', '런타임 (vtable)', 'virtual ... = 0', '필수', '인스턴스화 불가 추상 인터페이스 (P3 Player::play_card)'],
        ['함수 오버로딩', '컴파일 타임', '없음', '불필요', '같은 스코프, 같은 이름, 다른 매개변수 타입/개수'],
        ['함수 오버라이딩', '런타임', 'override (권장)', '필수', '파생 클래스에서 기반 virtual 함수와 정확히 같은 시그니처 재정의'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 정적 vs 동적 바인딩 & Object Slicing 출력 트레이싱',
        problem:
          '다음 클래스 정의와 main() 실행 시 출력 결과를 한 줄씩 추적하시오:\nstruct Base {\n  void f() const { std::cout << "B::f "; }\n  virtual void g() const { std::cout << "B::g "; }\n  virtual ~Base() = default;\n};\nstruct Derived : public Base {\n  void f() const { std::cout << "D::f "; }\n  void g() const override { std::cout << "D::g "; }\n};\nvoid by_val(Base b) { b.f(); b.g(); }\nvoid by_ref(const Base& b) { b.f(); b.g(); }\nint main() { Derived d; by_val(d); by_ref(d); }',
        steps: [
          'main()에서 Derived 객체 d가 스택에 생성된다. d의 정적 타입과 동적 타입은 모두 Derived이다.',
          'by_val(d) 호출: 매개변수가 Base b(값 전달)이므로 Object Slicing이 발생! b는 순수한 Base 객체로 새로 복사 생성된다(정적·동적 타입 모두 Base).',
          'by_val 내부: b.f()는 비-virtual → "B::f " 출력. b.g()는 virtual이지만 b의 동적 타입 자체가 Base로 잘렸으므로 → "B::g " 출력!',
          'by_ref(d) 호출: 매개변수가 const Base& b(참조 전달)이므로 Slicing 없음! b의 정적 타입은 Base&, 동적 타입은 Derived이다.',
          'by_ref 내부: b.f()는 비-virtual이므로 정적 타입(Base) 기준 → "B::f " 출력. b.g()는 virtual이므로 동적 타입(Derived) 기준 → "D::g " 출력!',
        ],
        answer: '최종 출력: B::f B::g B::f D::g',
      },
      {
        title: '예제 2: 생성자 초기화 리스트 순서 & const 멤버 함수 컴파일 체크',
        problem:
          'class Counter { const int limit; int count; public: Counter(int lim) : limit(lim), count(0) {} int get() const { return count; } void inc() { if (count < limit) ++count; } }; 에서 (1) 왜 limit를 본문에서 대입할 수 없는지, (2) const Counter c(10); 에서 c.get()과 c.inc()의 컴파일 가능 여부를 설명하시오.',
        steps: [
          'limit는 const int 멤버이므로 객체가 생성되는 순간 단 한 번 초기화되어야 하며, 생성자 본문 { limit = lim; }에 도달했을 때는 이미 초기화가 끝난 뒤의 "대입"이 되어 컴파일 에러가 발생한다.',
          '따라서 const 멤버(및 참조 멤버)는 반드시 콜론(:) 뒤 멤버 초기화 리스트 : limit(lim), count(0)로 초기화해야 한다.',
          'const Counter c(10); 선언으로 c는 수정 불가능한 상수 객체가 된다.',
          'c.get() 호출 시 get()은 뒤에 const가 붙은 const 멤버 함수(this가 const Counter* const)이므로 합법적으로 호출된다.',
          'c.inc() 호출 시 inc()는 비-const 멤버 함수(this가 Counter* const)이므로 const 객체 c의 주소를 넘길 수 없어 컴파일 에러가 발생한다.',
        ],
        answer: '(1) const 멤버는 초기화 리스트 필수  (2) c.get() 컴파일 성공, c.inc() 컴파일 에러',
      },
    ],
    codeExample: {
      title: 'EECS 280 P3 Euchre 스타일 추상 기반 클래스, Factory & 다형성',
      language: 'cpp',
      code: `#include <iostream>
#include <string>
#include <vector>

// 추상 기반 클래스 (Abstract Base Class)
class Player {
public:
    virtual const std::string& get_name() const = 0;
    virtual bool wants_trump(int round) const = 0;
    virtual ~Player() = default;  // 다형적 삭제를 위한 필수 가상 소멸자!
};

class SimplePlayer : public Player {
private:
    std::string name;
public:
    explicit SimplePlayer(const std::string& name_in) : name(name_in) {}

    const std::string& get_name() const override {
        return name;
    }

    bool wants_trump(int round) const override {
        return round == 2;  // 2라운드에 단순 주문 전략
    }
};

class AggressivePlayer : public Player {
private:
    std::string name;
public:
    explicit AggressivePlayer(const std::string& name_in) : name(name_in) {}

    const std::string& get_name() const override { return name; }
    bool wants_trump(int round) const override { return round >= 1; }
};

// P3 Player_factory 패턴: 구체 클래스 생성을 캡슐화해 기반 포인터 반환
Player* Player_factory(const std::string& name, const std::string& strategy) {
    if (strategy == "Simple")     return new SimplePlayer(name);
    if (strategy == "Aggressive") return new AggressivePlayer(name);
    return nullptr;
}

int main() {
    std::vector<Player*> table = {
        Player_factory("Alice", "Simple"),
        Player_factory("Bob", "Aggressive")
    };
    for (const Player* p : table) {
        std::cout << p->get_name() << " R1: " << p->wants_trump(1) << "\\n";
    }
    for (Player* p : table) { delete p; }  // 가상 소멸자 덕분에 안전 해제!
}`,
      walkthrough: [
        'Player는 순수 가상 함수(= 0)를 가지므로 직접 Player p;로 생성할 수 없고 오직 인터페이스 계약 역할만 수행합니다.',
        '기반 클래스에 virtual ~Player() = default;를 선언했기 때문에 main 마지막의 delete p;가 실제 SimplePlayer/AggressivePlayer 소멸자를 안전하게 호출합니다.',
        '파생 클래스 생성자는 explicit과 멤버 초기화 리스트 : name(name_in)를 사용하고, 재정의 함수마다 override를 붙여 시그니처 불일치를 원천 방지합니다.',
        'table은 Object Slicing을 피하기 위해 std::vector<Player>가 아닌 std::vector<Player*>로 저장하고, 루프에서 동적 바인딩으로 각 전략을 실행합니다.',
      ],
    },
    pitfalls: [
      '가상 소멸자 누락(P3 Valgrind 메모리 누수 단골!): 기반 포인터 Player* p = new SimplePlayer("A"); 를 delete p; 할 때 ~Player()가 virtual이 아니면 SimplePlayer의 std::string 멤버 소멸자가 호출되지 않아 메모리 누수 + UB가 발생합니다.',
      'std::vector<Base>에 Derived 객체 push_back: 컴파일은 통과하지만 Object Slicing으로 Derived의 오버라이드와 멤버가 전부 날아가 버립니다.',
      'override 키워드 생략으로 인한 함수 숨김(Name Hiding): 파생 클래스에서 wants_trump(int round) 뒤에 const를 깜빡 빼먹으면 기반의 const 함수를 오버라이드하지 않고 별개 함수를 만들어 동적 바인딩이 전혀 작동하지 않습니다.',
      '초기화 리스트 순서 착각: class A { int x; int y; A(int v) : y(v), x(y) {} }; 처럼 적으면 선언 순서상 x가 y보다 먼저 초기화되므로 x에는 초기화되지 않은 쓰레기 y 값이 들어갑니다!',
    ],
    practiceTask:
      '추상 기반 클래스 Shape(순수 가상 함수 double area() const = 0과 가상 소멸자 포함), 이를 상속받는 Rectangle(width, height)과 Circle(radius), 그리고 다형성을 활용해 모든 도형의 넓이 합을 구하는 double total_area(const std::vector<const Shape*>& shapes) 함수를 작성하시오.',
    practiceHint:
      'Shape에는 virtual ~Shape() = default;를 반드시 넣고, Rectangle과 Circle의 area()에는 const override를 모두 붙이세요. total_area는 Slicing 없이 const Shape*를 역참조해 s->area()를 합산하면 됩니다.',
    practiceSolution: `#include <vector>

class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() = default;
};

class Rectangle : public Shape {
private:
    double width;
    double height;
public:
    Rectangle(double w, double h) : width(w), height(h) {}
    double area() const override { return width * height; }
};

class Circle : public Shape {
private:
    double radius;
public:
    explicit Circle(double r) : radius(r) {}
    double area() const override { return 3.14159265358979 * radius * radius; }
};

double total_area(const std::vector<const Shape*>& shapes) {
    double sum = 0.0;
    for (const Shape* s : shapes) {
        sum += s->area();  // 동적 바인딩으로 실제 도형 넓이 계산
    }
    return sum;
}`,
    quizzes: [
      {
        question: 'Base* p = new Derived(); 에서 delete p; 를 실행할 때 Derived의 소멸자까지 정상 호출되려면 반드시 필요한 것은?',
        options: [
          'Derived의 소멸자 앞에 override를 붙인다.',
          'Base의 소멸자를 virtual로 선언한다.',
          'Derived의 생성자를 virtual로 선언한다.',
          'delete[] p; 를 사용한다.',
        ],
        answerIndex: 1,
        explanation:
          '기반 포인터를 통해 파생 객체를 delete할 때 동적 바인딩이 작동하려면 기반 클래스의 소멸자(~Base)가 반드시 virtual이어야 합니다. 그렇지 않으면 Undefined Behavior가 발생합니다.',
      },
      {
        question: '다음 중 컴파일 에러가 발생하는 코드는? (Abstract는 순수 가상 함수 virtual void run() = 0; 을 가진 클래스, Concrete는 이를 구현한 파생 클래스)',
        options: [
          'Abstract* ptr = new Concrete();',
          'Concrete c; Abstract& ref = c;',
          'Abstract a;',
          'std::vector<Abstract*> vec;',
        ],
        answerIndex: 2,
        explanation:
          '추상 클래스는 포인터(Abstract*)나 참조(Abstract&) 타입으로는 자유롭게 선언할 수 있지만, Abstract a; 처럼 직접 객체로 인스턴스화할 수는 없습니다.',
      },
      {
        question: '기반 클래스에 virtual void speak() const; 가 있는데, 파생 클래스에서 void speak() { ... } (const 누락, override 미기재)로 작성했다. Base* p = new Derived(); p->speak(); 의 결과는?',
        options: [
          '컴파일 에러가 발생한다.',
          'Derived::speak()가 동적 바인딩으로 호출된다.',
          '시그니처가 달라 오버라이드가 되지 않아 Base::speak()가 호출된다.',
          '런타임 세그멘테이션 폴트가 발생한다.',
        ],
        answerIndex: 2,
        explanation:
          'const 유무는 함수 시그니처의 일부입니다. 시그니처가 다르므로 오버라이드가 일어나지 않아 vtable의 Base::speak()가 그대로 호출됩니다. 파생 함수에 override를 붙였다면 컴파일러가 즉시 에러로 잡아줬을 것입니다.',
      },
      {
        question: 'class Pair { int a; int b; public: Pair(int x) : b(x), a(b + 1) {} }; 에서 Pair p(5); 를 생성할 때 일어나는 일은?',
        options: [
          'b가 5로 초기화되고, a가 6으로 초기화된다.',
          'a가 먼저 선언되어 초기화되지 않은 b를 읽으므로 Undefined Behavior가 발생한다.',
          '컴파일러가 자동으로 b를 먼저 초기화하도록 순서를 바꿔준다.',
          '초기화 리스트 순서 위반으로 무조건 컴파일 에러가 난다.',
        ],
        answerIndex: 1,
        explanation:
          'C++ 규격상 멤버 변수는 초기화 리스트에 적은 순서가 아니라 클래스 본문에 선언된 순서(a → b)대로 초기화됩니다. 따라서 a(b + 1) 시점에 b는 미초기화 쓰레기 값이므로 UB입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 공식 노트 — OOP & Polymorphism',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'LearnCpp.com — Inheritance & Virtual Functions',
        url: 'https://www.learncpp.com/',
        type: 'doc',
      },
      {
        label: 'cppreference — virtual function specifier',
        url: 'https://en.cppreference.com/w/cpp/language/virtual',
        type: 'doc',
      },
    ],
  },

  // ===================== um-280-3: Dynamic Memory & Big Three =====================
  'um-280-3': {
    summary:
      '동적 메모리 관리와 Big Three는 EECS 280에서 학생들의 체감 난이도가 급상승하는 구간이자, P4(Doubly Linked List)와 P5(BST)에서 Valgrind/AddressSanitizer "0 leaks, 0 errors"를 통과하기 위한 절대 필수 지식입니다. 힙 메모리의 수명을 new/delete로 정확히 짝짓는 원칙과, 컴파일러 기본 얕은 복사(Shallow Copy)가 왜 Aliasing·Memory Leak·Double Free를 일으키는지 메모리 그림으로 이해합니다. 이를 완벽히 해결하는 Big Three(소멸자, 복사 생성자, 자기 대입 방어가 포함된 복사 대입 연산자)와 RAII 패턴을 체화합니다.',
    sections: [
      {
        heading: '1. 힙(Heap) 메모리 수명과 new / delete 짝짓기 규칙',
        body: [
          '스택 변수는 함수가 끝나면 자동으로 사라지지만, 런타임에 크기가 정해지는 동적 배열이나 연결 리스트 노드는 Heap 영역에 할당해야 합니다. new T(...)는 힙에 T 크기만큼 메모리를 확보하고 생성자를 호출한 뒤 그 주소를 반환합니다. 반대로 delete ptr은 소멸자를 호출한 뒤 해당 메모리를 운영체제에 반납합니다.',
          '단일 객체는 new / delete로, 동적 배열은 반드시 new T[n] / delete[] ptr로 짝을 맞추어야 합니다. new[]로 할당한 배열을 일반 delete로 해제하면 첫 원소의 소멸자만 호출되거나 힙 메타데이터가 깨져 Undefined Behavior가 발생합니다. 또한 delete nullptr은 C++ 표준상 안전하게 아무 일도 하지 않지만(No-op), 이미 해제한 주소를 다시 해제(Double Free)하거나 해제 후 접근(Use-After-Free)하면 즉시 크래시나 보안 취약점이 됩니다.',
        ],
        bullets: [
          '짝짓기 절대 규칙: new ↔ delete,  new[] ↔ delete[] (절대 혼용 금지!)',
          '메모리 누수(Memory Leak): 힙 객체의 마지막 포인터가 덮어쓰이거나 스코프를 벗어나 delete할 길이 영영 사라진 상태',
          '댕글링 포인터 방지: delete 후 포인터가 계속 살아있다면 ptr = nullptr; 로 명시적 초기화',
          'delete nullptr은 항상 안전하므로, 해제 전에 불필요하게 if (ptr != nullptr)을 쓸 필요는 없으나 논리상 명확성을 위해 사용 가능',
        ],
      },
      {
        heading: '2. 얕은 복사(Shallow Copy)의 3대 재앙',
        body: [
          '클래스가 포인터 멤버(예: int* data)로 힙 메모리를 소유하고 있는데 개발자가 복사 생성자나 복사 대입 연산자를 직접 쓰지 않으면, 컴파일러는 모든 멤버를 비트 단위로 그대로 복사하는 기본(얕은) 복사를 자동 생성합니다. 즉 두 객체 a와 b의 포인터 멤버가 서로 다른 힙 배열이 아니라 "똑같은 힙 배열 주소"를 가리키게 됩니다.',
          '이 얕은 복사는 곧바로 3대 재앙을 연쇄적으로 일으킵니다: (1) Aliasing 버그(b를 수정했는데 a의 데이터가 망가짐), (2) Memory Leak(c = a 대입 시 c가 원래 들고 있던 힙 배열 주소를 delete 없이 덮어써 영구 누수), (3) Double Free(스코프 종료 시 b의 소멸자가 힙 배열을 해제한 뒤 a의 소멸자가 같은 주소를 또 해제해 프로그램 폭파).',
        ],
        bullets: [
          '얕은 복사(Shallow Copy): 포인터 주소값만 복사 → 두 객체가 같은 힙 자원을 공유(Aliasing)',
          '깊은 복사(Deep Copy): 새 힙 메모리를 할당하고 안의 원소들을 하나씩 복제 → 두 객체가 완전히 독립',
          '주의: T b = a; 와 T b(a); 그리고 값 전달/값 반환은 모두 "복사 생성자" 호출! 이미 존재하는 객체에 b = a; 할 때만 "복사 대입 연산자" 호출',
        ],
      },
      {
        heading: '3. The Big Three와 자기 대입(Self-Assignment) 방어',
        body: [
          'EECS 280의 황금률 "Rule of Three(Big Three)"는 클래스가 동적 메모리(또는 파일 핸들 등 자원)를 직접 관리한다면 반드시 (1) 소멸자(~T), (2) 복사 생성자(T(const T& other)), (3) 복사 대입 연산자(T& operator=(const T& rhs)) 세 가지를 모두 직접 구현해야 한다는 원칙입니다.',
          '복사 생성자는 아직 아무 자원도 없는 "새 객체"를 초기화하므로 기존 메모리를 해제할 필요가 없고 바로 새 메모리를 할당해 깊은 복사를 수행합니다. 반면 복사 대입 연산자는 이미 힙 메모리를 들고 있는 기존 객체에 덮어쓰므로 반드시 4단계를 지켜야 합니다: ① 자기 대입 검사(if (this == &rhs) return *this;), ② 기존 동적 메모리 해제, ③ rhs의 데이터를 새 메모리에 깊은 복사, ④ 연쇄 대입(a = b = c)을 위해 return *this.',
          '만약 ① 자기 대입 검사를 빼먹으면 a = a; (또는 *p1 = *p2; 에서 p1 == p2인 경우) 실행 시 ②에서 자신의 메모리를 먼저 delete해 버린 뒤 ③에서 방금 지운 자기 메모리(rhs.data)를 읽는 Use-After-Free 대참사가 벌어집니다.',
        ],
        bullets: [
          '소멸자 ~T(): 객체가 소유한 모든 힙 메모리 해제 (delete[] data 또는 노드 순회 delete)',
          '복사 생성자 T(const T& other): 새 객체 생성 + 모든 멤버 초기화 + 깊은 복사 수행',
          '복사 대입 연산자 T& operator=(const T& rhs): if (this == &rhs) return *this; → 해제 → 깊은 복사 → return *this;',
          '공통 로직 중복 제거 팁: P4 List처럼 copy_all()과 pop_all() 헬퍼를 두면 Big Three가 각각 3~5줄로 극도로 깔끔해짐',
        ],
      },
      {
        heading: '4. RAII 패턴, Copy-and-Swap & Valgrind/ASan 디버깅',
        body: [
          'RAII(Resource Acquisition Is Initialization)는 C++ 메모리 안전의 핵심 철학입니다. 자원(힙 메모리, 파일, 락)을 반드시 클래스 객체의 수명에 묶어, 생성자에서 자원을 획득하고 소멸자에서 무조건 해제하도록 설계합니다. 이렇게 하면 함수 중간에 return하거나 예외(Exception)가 발생해도 스택 풀기(Stack Unwinding) 과정에서 소멸자가 자동 실행되어 메모리 누수가 원천 차단됩니다.',
          '복사 대입 연산자를 더 우아하고 예외 안전(Exception-Safe)하게 작성하는 기법이 Copy-and-Swap 관용구입니다: T& operator=(T rhs) 처럼 인자를 값으로 받아 복사 생성자로 임시 복사본을 만든 뒤, this와 rhs의 포인터들을 std::swap으로 맞바꾸고 리턴하면 함수 종료 시 rhs 소멸자가 옛 메모리를 자동 정리해 줍니다(자기 대입도 자연스럽게 안전!). 개발 중에는 반드시 Valgrind 또는 컴파일러 플래그 -fsanitize=address,undefined(ASan/UBSan)로 모든 테스트를 돌려 에러 0건을 확인해야 합니다.',
        ],
        bullets: [
          'RAII 핵심: "맨손(raw) new/delete를 비즈니스 로직에 흩뿌리지 말고, 컨테이너/클래스 내부에 가두어 소멸자가 자동 해제하게 하라"',
          'Valgrind "definitely lost": new한 메모리를 delete하지 않고 포인터를 잃어버림 (Memory Leak)',
          'Valgrind "Invalid read / write": 배열 범위 초과, 해제된 메모리 접근(Use-After-Free), 미초기화 포인터 역참조',
          'Valgrind "Mismatched free() / delete / delete []": new[]와 delete를 잘못 짝지음',
        ],
      },
    ],
    comparisonTable: {
      title: 'Big Three 특수 멤버 함수 & 복사 방식 5종 비교',
      headers: ['함수 / 방식', '호출되는 대표 문장', '기존 자원 해제', '자기 대입 검사', '반환 타입 / 핵심 역할'],
      rows: [
        ['소멸자 (~T)', '스코프 종료, delete ptr', '필수 (O)', '불필요', '반환 타입 없음 — 소유 힙 자원 반납'],
        ['복사 생성자 T(const T&)', 'T b = a; / T b(a); / 값 전달', '불필요 (새 객체)', '불필요', '반환 타입 없음 — 새 힙에 깊은 복사'],
        ['복사 대입 operator=', 'b = a; (둘 다 기존 객체)', '필수 (O)', '필수 (this==&rhs)', 'T& (return *this) — 해제 후 깊은 복사'],
        ['Copy-and-Swap 대입', 'b = a; (인자를 T rhs 값 전달)', 'rhs 소멸자 자동', '자연스럽게 안전', 'T& — 복사 생성자+swap+소멸자 재활용'],
        ['컴파일러 기본 복사', 'Big Three 미구현 시 자동', '안 함 (Leak!)', '안 함', '포인터 주소만 복사 (Aliasing + Double Free)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Big Three 미구현 시 발생하는 3대 메모리 재앙 트레이싱',
        problem:
          '소멸자(~Buf는 delete[] data 실행)만 작성하고 복사 생성자와 operator=를 구현하지 않은 Buf 클래스가 있다. 다음 블록 실행 시 힙에서 벌어지는 일을 단계별로 추적하시오:\n{ Buf a(3); Buf b = a; Buf c(2); c = a; }',
        steps: [
          'Buf a(3); ⇒ 힙 주소 0x500에 int[3] 할당. a.data = 0x500.',
          'Buf b = a; ⇒ 복사 생성자가 없으므로 컴파일러 기본 얕은 복사 실행! b.data = 0x500 (a와 같은 배열 공유 = Aliasing!).',
          'Buf c(2); ⇒ 힙 주소 0x600에 int[2] 할당. c.data = 0x600.',
          'c = a; ⇒ 기본 얕은 대입 실행! c.data가 0x500으로 덮어쓰이면서 원래 가리키던 0x600 배열은 아무 포인터도 가리키지 않아 영구 Memory Leak 발생!',
          '블록 종료(역순 소멸 c → b → a): ~c()가 0x500을 delete[]로 해제. 직후 ~b()가 이미 해제된 0x500을 또 delete[] 시도 → Double Free 크래시(UB)! (~a()까지 총 3중 해제)',
        ],
        answer: 'Aliasing(a, b, c 모두 0x500 공유) + Memory Leak(0x600 영구 누수) + Double/Triple Free(0x500 중복 해제 크래시)',
      },
      {
        title: '예제 2: operator=에서 자기 대입 방어가 없을 때의 버그 트레이싱',
        problem:
          '다음 잘못된 operator=에 대해 a = a; (또는 Buf* p = &a; *p = a;)가 실행될 때 발생하는 정확한 메모리 오류를 추적하시오:\nBuf& operator=(const Buf& rhs) {\n  delete[] data;\n  size = rhs.size;\n  data = new int[size];\n  for (int i = 0; i < size; ++i) data[i] = rhs.data[i];\n  return *this;\n}',
        steps: [
          '호출 시 this와 &rhs가 똑같은 객체 a를 가리킨다(this == &rhs). 따라서 data와 rhs.data는 동일한 멤버 변수(예: 0x500)이다.',
          '첫 줄 delete[] data; 가 실행되면 0x500의 메모리가 즉시 해제된다. 이때 rhs.data도 같은 멤버이므로 rhs.data 역시 방금 해제된 댕글링 포인터가 된다!',
          'data = new int[size]; 가 새 힙 주소(예: 0x700)를 data에 저장한다. 그런데 rhs.data가 곧 this->data이므로, rhs.data마저 방금 할당한 미초기화 쓰레기 배열 0x700으로 덮어쓰인다!',
          '루프에서 data[i] = rhs.data[i]; 는 원래 원소들을 복사하는 대신 미초기화 쓰레기 값을 자기 자신에게 복사한다(Uninitialized Read + 원본 데이터 완전 증발!).',
          '해결책: 함수 맨 첫 줄에 if (this == &rhs) { return *this; } 를 추가하면 자기 대입 시 아무 손상 없이 즉시 반환된다.',
        ],
        answer: '자기 대입 검사 누락으로 원본 데이터가 즉시 삭제되고 미초기화 메모리를 읽는 치명적 버그 발생 → 첫 줄에 if (this == &rhs) return *this; 필수',
      },
    ],
    codeExample: {
      title: 'EECS 280 스타일 동적 컨테이너 DynamicArray — 완벽한 Big Three 구현',
      language: 'cpp',
      code: `#include <cassert>
#include <iostream>

class DynamicArray {
private:
    int* data;
    int num_elts;
    int capacity;

    void grow() {
        int new_cap = (capacity == 0) ? 2 : capacity * 2;
        int* new_data = new int[new_cap];
        for (int i = 0; i < num_elts; ++i) {
            new_data[i] = data[i];
        }
        delete[] data;       // 기존 힙 배열 해제 (누수 방지)
        data = new_data;
        capacity = new_cap;
    }

public:
    DynamicArray() : data(new int[2]), num_elts(0), capacity(2) {}

    // 1. 소멸자 (Destructor)
    ~DynamicArray() {
        delete[] data;
    }

    // 2. 복사 생성자 (Copy Constructor - 깊은 복사)
    DynamicArray(const DynamicArray& other)
        : data(new int[other.capacity]),
          num_elts(other.num_elts),
          capacity(other.capacity) {
        for (int i = 0; i < num_elts; ++i) {
            data[i] = other.data[i];
        }
    }

    // 3. 복사 대입 연산자 (Copy Assignment - 자기 대입 방어 + 깊은 복사)
    DynamicArray& operator=(const DynamicArray& rhs) {
        if (this == &rhs) {
            return *this;
        }
        delete[] data;
        num_elts = rhs.num_elts;
        capacity = rhs.capacity;
        data = new int[capacity];
        for (int i = 0; i < num_elts; ++i) {
            data[i] = rhs.data[i];
        }
        return *this;
    }

    void push_back(int val) {
        if (num_elts == capacity) grow();
        data[num_elts++] = val;
    }

    int size() const { return num_elts; }
    int& operator[](int idx) { assert(idx >= 0 && idx < num_elts); return data[idx]; }
};`,
      walkthrough: [
        'grow()는 용량이 가득 찼을 때 2배 크기의 새 배열을 할당하고 원소를 옮긴 뒤, 반드시 기존 data를 delete[]로 해제해 누수를 막습니다.',
        '복사 생성자는 초기화 리스트에서 other.capacity만큼 새 힙 배열을 할당한 뒤 num_elts개 원소를 일일이 복사해 완벽히 독립된 객체를 만듭니다.',
        '복사 대입 연산자는 ① if (this == &rhs) return *this; ② delete[] data; ③ 새 힙 할당 & 복사 ④ return *this; 4단계 표준 패턴을 정확히 따릅니다.',
        '모든 new[]가 정확히 대응하는 delete[]로 닫혀 있어, 어떤 복사·대입·확장 시나리오에서도 Valgrind 0 leaks / 0 errors를 보장합니다.',
      ],
    },
    pitfalls: [
      'DynamicArray b = a; 를 복사 대입 연산자(operator=) 호출로 착각하는 실수: 선언과 동시에 =을 쓰는 것은 무조건 복사 생성자 호출입니다. operator=는 이미 존재하는 b에 b = a; 할 때만 불립니다.',
      '복사 생성자나 operator=에서 일부 멤버 변수(예: num_elts나 capacity, 또는 P4 List의 elts_size/first/last) 복사를 빼먹는 실수: 원소만 복사하고 size를 안 옮기면 미초기화 쓰레기 크기가 남습니다.',
      'new[]와 delete 혼용: int* a = new int[10]; delete a; 는 컴파일 경고가 안 뜰 수도 있지만 Valgrind에서 즉시 "Mismatched free() / delete / delete []" 감점 에러가 뜹니다.',
      '연결 리스트의 operator=에서 기존 노드들을 지우지 않고 copy_all(rhs)만 호출하는 실수: 기존 노드들이 전부 힙에 떠다니며 Valgrind "definitely lost" 누수 에러가 발생합니다.',
    ],
    practiceTask:
      '힙에 널 종단 문자열(char* buf)과 길이(int len)를 저장하는 StringBuf 클래스의 Big Three(소멸자, 복사 생성자, 복사 대입 연산자)를 작성하시오. (주의: buf는 항상 len + 1 바이트로 할당되어 마지막에 \'\\0\'을 저장해야 한다.)',
    practiceHint:
      '복사 생성자와 대입 연산자 모두 new char[other.len + 1]을 할당하고 0부터 len까지(널 문자 포함!) 복사해야 합니다. 대입 연산자 맨 앞의 자기 대입 검사와 기존 delete[] buf;를 잊지 마세요.',
    practiceSolution: `class StringBuf {
private:
    char* buf;
    int len;
public:
    ~StringBuf() {
        delete[] buf;
    }

    StringBuf(const StringBuf& other)
        : buf(new char[other.len + 1]), len(other.len) {
        for (int i = 0; i <= len; ++i) {  // '\\0'까지 포함해 복사
            buf[i] = other.buf[i];
        }
    }

    StringBuf& operator=(const StringBuf& rhs) {
        if (this == &rhs) {
            return *this;
        }
        delete[] buf;
        len = rhs.len;
        buf = new char[len + 1];
        for (int i = 0; i <= len; ++i) {
            buf[i] = rhs.buf[i];
        }
        return *this;
    }
};`,
    quizzes: [
      {
        question: '다음 코드에서 복사 생성자(Copy Constructor)와 복사 대입 연산자(Copy Assignment)는 각각 몇 번 호출되는가?\nBox a;\nBox b = a;\nBox c(b);\nc = a;',
        options: [
          '복사 생성자 1회, 복사 대입 2회',
          '복사 생성자 2회, 복사 대입 1회',
          '복사 생성자 3회, 복사 대입 0회',
          '복사 생성자 0회, 복사 대입 3회',
        ],
        answerIndex: 1,
        explanation:
          'Box b = a; 와 Box c(b); 는 둘 다 새 객체를 초기화하므로 복사 생성자(2회)가 호출됩니다. 이미 생성된 c에 덮어쓰는 c = a; 만 복사 대입 연산자(1회)를 호출합니다.',
      },
      {
        question: 'Valgrind 실행 결과 "Mismatched free() / delete / delete []" 경고가 발생했다. 가장 가능성이 높은 원인은?',
        options: [
          '메모리를 할당만 하고 해제하지 않았다.',
          'new int[10]으로 할당한 배열을 delete[]가 아닌 delete로 해제했다.',
          'nullptr을 delete했다.',
          '지역 스택 변수의 주소를 반환했다.',
        ],
        answerIndex: 1,
        explanation:
          'new[]로 할당한 메모리는 반드시 delete[]로 해제해야 합니다. 일반 delete를 쓰면 Valgrind가 Mismatched free/delete/delete[] 오류를 보고합니다.',
      },
      {
        question: 'DynamicArray의 복사 대입 연산자 반환 타입이 void가 아니라 DynamicArray& (return *this)인 주된 이유는?',
        options: [
          '복사 생성자와의 문법적 충돌을 피하기 위해',
          '메모리 누수를 방지하기 위해',
          'a = b = c; 같은 연쇄 대입(Chained Assignment)을 불필요한 복사 없이 지원하기 위해',
          'C++ 문법상 void를 반환하면 컴파일 에러가 나기 때문에',
        ],
        answerIndex: 2,
        explanation:
          'C++의 대입 연산자는 우결합(a = (b = c))으로 동작합니다. operator=가 *this의 참조(T&)를 반환해야 b = c의 결과를 다시 a에 대입하는 표준 관용구가 추가 복사 없이 동작합니다.',
      },
      {
        question: 'Copy-and-Swap 관용구로 T& operator=(T rhs) { std::swap(data, rhs.data); std::swap(sz, rhs.sz); return *this; } 를 작성했을 때의 장점으로 옳지 않은 것은?',
        options: [
          '매개변수 rhs를 값으로 받으며 기존 복사 생성자를 재사용하므로 코드 중복이 줄어든다.',
          '함수 종료 시 rhs 소멸자가 옛날 자원을 자동 해제해 준다.',
          '자기 대입(a = a)에서도 데이터 손상 없이 안전하게 동작한다.',
          '복사 생성자나 소멸자를 전혀 구현하지 않아도 된다.',
        ],
        answerIndex: 3,
        explanation:
          'Copy-and-Swap은 올바르게 구현된 복사 생성자와 소멸자에 의존해 대입 연산자를 단순화하는 기법이므로, 복사 생성자와 소멸자는 여전히 반드시 직접 구현해야 합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 공식 노트 — Dynamic Memory & Big Three',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'cppreference — The Rule of Three / Five / Zero',
        url: 'https://en.cppreference.com/w/cpp/language/rule_of_three',
        type: 'doc',
      },
      {
        label: 'LearnCpp.com — Dynamic Memory & Copy Constructors',
        url: 'https://www.learncpp.com/',
        type: 'doc',
      },
    ],
  },

  // ===================== um-280-4: Linked Lists, Templates, Iterators & Functors =====================
  'um-280-4': {
    summary:
      '이중 연결 리스트(Doubly Linked List), C++ 템플릿, 커스텀 이터레이터, 그리고 펑터(Functor)는 EECS 280 P4(Web / Text Editor Buffer)의 심장이자 현대 C++ STL 설계 철학의 정수입니다. 배열과 달리 비연속 힙 노드들을 prev/next 포인터로 연결해 양 끝 삽입·삭제를 O(1)에 처리하는 법과 4가지 경계 케이스를 완벽히 다룹니다. 또한 자료구조와 알고리즘을 분리하는 "제네릭 프로그래밍(Templates + Iterators + Comparators)"을 익혀 어떤 타입 T에도 동작하는 재사용 가능한 컨테이너를 구축합니다.',
    sections: [
      {
        heading: '1. 이중 연결 리스트(Doubly Linked List)의 구조와 4대 경계 케이스',
        body: [
          '동적 배열은 임의 인덱스 접근이 O(1)이지만, 맨 앞이나 중간에 원소를 삽입·삭제하면 뒤 원소를 전부 밀어야 해 O(n)이 걸립니다. 반면 이중 연결 리스트(List<T>)는 각 Node가 datum, prev, next 포인터를 갖고 리스트 객체가 first와 last(및 elts_size)를 유지함으로써, 맨 앞·맨 뒤·알고 있는 위치에서의 삽입과 삭제를 모두 O(1)에 수행합니다.',
          '연결 리스트 구현에서 버그의 90%는 4가지 경계 케이스(Edge Cases)를 빼먹어서 생깁니다: (1) 빈 리스트(first == nullptr && last == nullptr), (2) 원소가 1개인 리스트(first == last != nullptr), (3) 맨 앞 노드(node == first), (4) 맨 뒤 노드(node == last). 항상 연산 전후에 "first->prev == nullptr, last->next == nullptr, 빈 리스트면 first == last == nullptr"이라는 표현 불변식이 유지되는지 손으로 그림을 그려 확인해야 합니다.',
        ],
        bullets: [
          'List 불변식: 비어있으면 first == nullptr && last == nullptr; 원소 1개면 first == last && first->prev == nullptr && first->next == nullptr',
          '삽입/삭제 포인터 재배선 순서: 새 노드의 prev/next를 먼저 연결한 뒤 기존 이웃들의 포인터를 갱신해야 주소 유실 방지',
          '삭제 시 주의: delete victim; 실행 전에 반드시 victim->prev와 victim->next를 지역 변수에 저장하거나 연결 완료 후 마지막에 delete',
        ],
      },
      {
        heading: '2. C++ 템플릿(Templates)과 컴파일 타임 인스턴스화',
        body: [
          'IntList, DoubleList, StringList를 매번 복붙하는 대신 template <typename T> class List 를 작성하면, 컴파일러가 사용자가 List<int>나 List<std::string>을 쓰는 시점에 맞춰 타입 T를 치환한 전용 코드를 자동 생성(Template Instantiation)합니다. 이를 제네릭 프로그래밍(Generic Programming)이라 하며, 런타임 오버헤드(vtable 등)가 0인 정적 다형성(Static Polymorphism)을 제공합니다.',
          '초보자가 가장 많이 겪는 링커 에러는 템플릿 클래스의 선언을 List.hpp에, 구현을 List.cpp에 나누어 적을 때 발생합니다. 템플릿은 실제 타입 T가 결정되는 호출 지점(.cpp 파일)에서 전체 구현 코드를 볼 수 있어야 인스턴스화가 가능하므로, 템플릿 함수와 템플릿 클래스의 멤버 정의는 반드시 헤더 파일(.hpp) 안에 함께 작성해야 합니다.',
        ],
        bullets: [
          '함수 템플릿: template <typename T> T max_val(const T& a, const T& b) { return a < b ? b : a; }',
          '클래스 템플릿: List<int>와 List<double>은 컴파일 타임에 완전히 별개의 두 클래스로 생성됨',
          '헤더 포함 규칙: 템플릿 구현은 .cpp가 아닌 .hpp 파일에 직접 작성 (분리 컴파일 시 undefined reference 링커 에러)',
          'Duck Typing 특성: 템플릿 내부에서 a < b를 쓰면, 실제로 호출될 때 T가 operator<를 지원하기만 하면 컴파일 성공',
        ],
      },
      {
        heading: '3. 이터레이터 패턴(Iterator Pattern)과 추상화',
        body: [
          '배열은 포인터 ++ptr로 순회할 수 있지만, 연결 리스트는 노드들이 힙 여기저기에 흩어져 있어 포인터 산술이 통하지 않습니다. 그렇다고 Node*를 public으로 노출하면 캡슐화가 깨지고 사용자가 노드를 임의로 delete할 위험이 생깁니다. 이 딜레마를 해결하는 디자인 패턴이 바로 이터레이터(Iterator)입니다.',
          'List<T>::Iterator는 내부에 Node* node_ptr을 숨기고 포인터처럼 보이는 공통 연산자(* 역참조, ++ 전진, -- 후진, == / != 비교)만 오버로딩합니다. 덕분에 알고리즘 함수는 컨테이너가 배열인지, 연결 리스트인지, 트리인지 전혀 몰라도 [begin, end) 이터레이터 쌍만으로 동일하게 동작할 수 있습니다. EECS 280 P4에서는 end() 이터레이터(node_ptr == nullptr)에서도 --it로 마지막 원소(last)로 돌아올 수 있도록 Iterator가 const List* list_ptr과 Node* node_ptr 두 포인터를 함께 들고 있는 설계를 사용합니다.',
        ],
        bullets: [
          '표준 이터레이터 인터페이스: *it (T& 반환), ++it (Iterator& 반환), it++ (복사본 Iterator 반환), == / !=',
          '전위 vs 후위 증가: Iterator& operator++() (전위, 복사 없음) vs Iterator operator++(int) (후위, 더미 int 인자, 복사 발생)',
          'friend class List: List의 insert/erase만 Iterator의 private node_ptr에 접근할 수 있도록 허용',
          'Range-based for 루프(for (auto& x : list)): 컴파일러가 내부적으로 begin(), end(), !=, ++, *를 자동 호출!',
        ],
      },
      {
        heading: '4. 펑터(Functors)와 Comparator 기반 제네릭 알고리즘',
        body: [
          '함수 호출 연산자 operator()를 오버로딩한 클래스의 객체를 펑터(Functor, Function Object)라 합니다. 일반 함수 포인터와 달리 펑터는 멤버 변수를 통해 "상태(State)"를 저장할 수 있고(예: 기준값 threshold를 기억하는 GreaterThan(10)), 컴파일러가 operator() 호출을 쉽게 인라인(Inline) 최적화할 수 있어 C++ STL에서 널리 쓰입니다.',
          'EECS 280 P5와 STL 정렬/탐색 컨테이너는 기본 템플릿 인자로 template <typename T, typename Compare = std::less<T>> 처럼 Comparator 펑터를 받습니다. 이때 코드 내부에서는 < 나 == 를 직접 쓰지 말고 오직 less(a, b) 하나만 사용해야 합니다. 두 원소가 동등함(Equivalence)은 !less(a, b) && !less(b, a)로 판별하며, 이를 통해 사용자가 원하는 어떤 정렬 기준(내림차순, 대소문자 무시 문자열 비교 등)도 컨테이너 코드 수정 없이 주입할 수 있습니다.',
        ],
        bullets: [
          '펑터 정의: struct GreaterThan { int t; bool operator()(int x) const { return x > t; } };',
          'Comparator 동등성 공식: a와 b가 같음 ⇔ !less(a, b) && !less(b, a) (Strict Weak Ordering)',
          '일반 함수 포인터 대비 장점: 상태(멤버 변수) 보관 가능 + 템플릿 인라인 최적화로 더 빠름',
          'C++11 람다(Lambda): [threshold](int x) { return x > threshold; } 는 컴파일러가 익명 펑터 클래스를 자동 생성하는 문법적 설탕',
        ],
      },
    ],
    comparisonTable: {
      title: '동적 배열(vector) vs 단일 연결 리스트 vs 이중 연결 리스트(EECS 280 P4) 비교',
      headers: ['연산 / 특성', '동적 배열 (DynamicArray)', '단일 연결 리스트', '이중 연결 리스트 (List<T>)'],
      rows: [
        ['임의 인덱스 접근 (arr[i])', 'O(1)', 'O(n)', 'O(n) (인덱싱 미지원)'],
        ['맨 앞 삽입 / 삭제', 'O(n) (전체 이동)', 'O(1)', 'O(1)'],
        ['맨 뒤 삽입 / 삭제', '분할 상환 O(1) / O(1)', '삽입 O(1)* / 삭제 O(n)', 'O(1) / O(1) (last->prev 활용)'],
        ['주어진 Iterator 위치 삭제', 'O(n)', 'O(n) (이전 노드 탐색 필요)', 'O(1) (prev 포인터 직접 접근)'],
        ['메모리 오버헤드 & 캐시', '낮음 / 연속 메모리(캐시 최고)', '노드당 포인터 1개 / 비연속', '노드당 포인터 2개 / 비연속'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 이중 연결 리스트 erase(Iterator i) 4가지 경계 케이스 추적',
        problem:
          'first와 last를 유지하는 이중 연결 리스트에서 유효한 이터레이터 i가 가리키는 노드 victim = i.node_ptr을 삭제하고 다음 노드를 가리키는 이터레이터를 반환하는 erase(Iterator i)의 4가지 경우를 포인터 변화로 추적하시오.',
        steps: [
          '먼저 삭제 후 반환할 다음 위치 Node* next_node = victim->next; 를 미리 저장해 둔다(delete 후에는 victim->next 접근 금지!).',
          'Case 1 (유일한 노드: victim == first && victim == last): 리스트가 완전히 비게 되므로 first = nullptr; last = nullptr; 로 갱신한다.',
          'Case 2 (맨 앞 노드: victim == first && victim != last): first = victim->next; 로 옮기고 새 첫 노드의 prev를 끊는다(first->prev = nullptr;).',
          'Case 3 (맨 뒤 노드: victim == last && victim != first): last = victim->prev; 로 옮기고 새 마지막 노드의 next를 끊는다(last->next = nullptr;).',
          'Case 4 (중간 노드): 양쪽 이웃을 서로 직접 연결한다: victim->prev->next = victim->next; victim->next->prev = victim->prev;.',
          '공통 마무리: delete victim; --elts_size; return Iterator(this, next_node); (반환된 이터레이터로 루프 순회 이어가기 가능).',
        ],
        answer: '4가지 경계 케이스를 빠짐없이 분기한 뒤 마지막에 delete victim 수행 → 모든 불변식 유지 및 Valgrind 0 errors',
      },
      {
        title: '예제 2: 전위 증가(++it) vs 후위 증가(it++) 및 end()에서 --it 트레이싱',
        problem:
          '리스트 [10, 20]에서 Iterator it = list.end(); 일 때 (1) --it가 어떻게 20을 가리키는지, (2) Iterator old = it--; 와 Iterator cur = --it; 의 반환값 차이를 추적하시오.',
        steps: [
          'list.end()는 Iterator(this, nullptr)를 반환한다(list_ptr = &list, node_ptr = nullptr).',
          'operator--() 내부: 만약 node_ptr == nullptr이면(past-the-end 상태), node_ptr = list_ptr->last; 로 이동시킨다! 따라서 --it 실행 후 it는 20 노드를 가리킨다.',
          '후위 감소 operator--(int)는 ① 현재 상태 복사본 Iterator copy = *this; 저장, ② --(*this) 호출해 자신은 10 노드로 이동, ③ 옛날 복사본 copy(20 가리킴)를 값으로 반환한다.',
          '따라서 Iterator old = it--; 실행 후 old는 20을, it는 10을 가리킨다.',
          '전위 연산자(++it, --it)는 복사본을 만들지 않고 *this를 참조(Iterator&)로 반환하므로, 루프에서는 항상 it++보다 ++it를 쓰는 것이 성능상 유리하다.',
        ],
        answer: 'end()에서 --it는 list_ptr->last(20)로 이동; 후위는 이동 전 복사본 반환, 전위는 이동 후 자기 자신 참조 반환',
      },
    ],
    codeExample: {
      title: '템플릿 List<T>, 중첩 Iterator & 상태 보유 펑터(Functor) 제네릭 탐색',
      language: 'cpp',
      code: `#include <cassert>
#include <iostream>

template <typename T>
class List {
private:
    struct Node {
        T datum;
        Node* prev;
        Node* next;
    };
    Node* first = nullptr;
    Node* last = nullptr;

public:
    class Iterator {
        friend class List;
    private:
        Node* node_ptr;
        explicit Iterator(Node* p) : node_ptr(p) {}
    public:
        Iterator() : node_ptr(nullptr) {}
        T& operator*() const { assert(node_ptr); return node_ptr->datum; }
        Iterator& operator++() { assert(node_ptr); node_ptr = node_ptr->next; return *this; }
        bool operator==(const Iterator& rhs) const { return node_ptr == rhs.node_ptr; }
        bool operator!=(const Iterator& rhs) const { return node_ptr != rhs.node_ptr; }
    };

    ~List() { while (first) { Node* tmp = first; first = first->next; delete tmp; } }

    void push_back(const T& val) {
        Node* n = new Node{val, last, nullptr};
        if (!first) { first = last = n; }
        else        { last->next = n; last = n; }
    }

    Iterator begin() const { return Iterator(first); }
    Iterator end()   const { return Iterator(nullptr); }
};

// 상태(threshold)를 저장하는 펑터 (Functor)
struct GreaterThan {
    int threshold;
    bool operator()(int x) const { return x > threshold; }
};

// 어떤 컨테이너의 Iterator와 어떤 Predicate 펑터에도 동작하는 제네릭 함수
template <typename Iter, typename Pred>
Iter find_if_custom(Iter first, Iter last, Pred pred) {
    for (Iter it = first; it != last; ++it) {
        if (pred(*it)) return it;
    }
    return last;
}

int main() {
    List<int> nums;
    nums.push_back(3); nums.push_back(12); nums.push_back(7);
    auto it = find_if_custom(nums.begin(), nums.end(), GreaterThan{10});
    if (it != nums.end()) std::cout << "Found: " << *it << "\\n";
}`,
      walkthrough: [
        'List<T>는 내부 Node 구조체를 private으로 숨기고, 외부에는 중첩 클래스 Iterator를 통해 안전하게 원소에 접근하게 합니다.',
        'Iterator는 friend class List 선언을 통해 List의 begin()/end()/insert()/erase()만 private 생성자와 node_ptr을 쓸 수 있게 캡슐화합니다.',
        'push_back은 빈 리스트(!first)와 비어있지 않은 리스트 두 경우를 깔끔하게 분기해 first와 last 불변식을 유지합니다.',
        'find_if_custom은 배열 포인터(int*)든 List<int>::Iterator든 std::vector<int>::iterator든 !=, ++, *만 지원하면 모두 동작하는 진정한 STL 스타일 제네릭 알고리즘입니다.',
      ],
    },
    pitfalls: [
      '템플릿 구현을 .cpp 파일에 분리해 발생하는 링커 에러: 템플릿 클래스 List<T>의 모든 멤버 함수는 List.hpp 안에 정의해야 합니다.',
      '빈 리스트에 첫 원소를 넣거나 마지막 남은 1개 원소를 삭제할 때 first/last 중 하나만 갱신하는 실수: 원소 1개 삭제 후 last가 여전히 해제된 노드를 가리키면 다음 push_back에서 Use-After-Free가 터집니다.',
      '리스트를 순회하면서 현재 이터레이터를 erase한 뒤 ++it를 호출하는 실수(Iterator Invalidation): 삭제된 노드의 next를 읽으면 UB이므로 반드시 it = list.erase(it); 로 반환된 새 이터레이터를 받아야 합니다.',
      'Comparator가 주어졌는데 내부에서 a == b나 a > b를 직접 사용하는 실수: 사용자 정의 타입이 operator==를 정의하지 않았을 수 있으므로 오직 less(a, b)와 !less(a, b) && !less(b, a)만 사용해야 합니다.',
    ],
    practiceTask:
      '템플릿 함수 template <typename Iter, typename Pred> int count_matching(Iter begin, Iter end, Pred pred)와 정수 k의 배수인지 판별하는 펑터 struct IsMultipleOf를 작성하시오.',
    practiceHint:
      'count_matching은 begin != end까지 ++it로 순회하며 pred(*it)가 참일 때마다 count를 증가시키세요. IsMultipleOf는 int divisor 멤버와 bool operator()(int x) const { return x % divisor == 0; } 를 가지면 됩니다.',
    practiceSolution: `struct IsMultipleOf {
    int divisor;
    explicit IsMultipleOf(int d) : divisor(d) {}
    bool operator()(int x) const {
        return x % divisor == 0;
    }
};

template <typename Iter, typename Pred>
int count_matching(Iter begin, Iter end, Pred pred) {
    int count = 0;
    for (Iter it = begin; it != end; ++it) {
        if (pred(*it)) {
            ++count;
        }
    }
    return count;
}

// 사용 예시:
// int arr[] = {3, 4, 6, 9, 10};
// int n = count_matching(arr, arr + 5, IsMultipleOf(3)); // 결과: 3 (3, 6, 9)`,
    quizzes: [
      {
        question: 'C++ 클래스 템플릿 List<T>의 멤버 함수 구현을 List.cpp로 분리하고 main.cpp에서 List<int>를 사용할 때 주로 발생하는 오류는?',
        options: [
          '구문 에러(Syntax Error)',
          '링커 에러(Undefined Reference)',
          '런타임 세그멘테이션 폴트',
          '스택 오버플로우',
        ],
        answerIndex: 1,
        explanation:
          'main.cpp를 컴파일할 때 List<int> 인스턴스화에 필요한 구현 코드가 헤더에 없으면 컴파일은 통과하더라도 링크 단계에서 실제 생성된 List<int> 심볼을 찾지 못해 Undefined Reference 링커 에러가 발생합니다.',
      },
      {
        question: '커스텀 Iterator 클래스에서 후위 증가 연산자(it++)의 올바른 시그니처와 동작은?',
        options: [
          'Iterator& operator++() — 이동 후 *this 반환',
          'Iterator& operator++(int) — 이동 후 *this 반환',
          'Iterator operator++(int) — 이동 전 복사본 저장 → 이동 → 복사본 반환',
          'void operator++(Iterator& it) — 이동만 수행',
        ],
        answerIndex: 2,
        explanation:
          'C++ 문법상 후위 연산자는 전위와 구분하기 위해 사용하지 않는 더미 int 매개변수를 받으며, 증가 이전의 상태 복사본을 값(Iterator)으로 반환해야 합니다.',
      },
      {
        question: 'Comparator 펑터 Compare less만 주어졌을 때, 두 값 a와 b에 대해 "a >= b"를 오직 less 호출만으로 정확히 표현한 식은?',
        options: ['!less(a, b)', 'less(b, a)', '!less(b, a)', 'less(a, b) || less(b, a)'],
        answerIndex: 0,
        explanation:
          'less(a, b)가 "a < b"를 의미하므로 그 부정인 !less(a, b)가 정확히 "a >= b"입니다. (참고: a > b는 less(b, a), a == b는 !less(a, b) && !less(b, a)입니다.)',
      },
      {
        question: '이중 연결 리스트의 모든 원소 중 홀수를 삭제하는 다음 루프의 버그와 올바른 수정법은?\nfor (auto it = lst.begin(); it != lst.end(); ++it) { if (*it % 2 != 0) lst.erase(it); }',
        options: [
          '버그 없음 — 안전하게 모든 홀수를 삭제한다.',
          'end()가 매번 변하므로 lst.end()를 미리 변수에 저장해야 한다.',
          '++it 대신 it++를 쓰면 해결된다.',
          'erase(it)로 현재 노드가 해제된 직후 ++it가 해제된 노드의 next를 읽어 UB 발생 → it = lst.erase(it)로 분기 수정해야 함',
        ],
        answerIndex: 3,
        explanation:
          'erase(it)는 it가 가리키는 노드를 delete하므로 it는 즉시 무효화(Invalidated)됩니다. 삭제 시에는 it = lst.erase(it);로 다음 유효 이터레이터를 받고, 삭제하지 않을 때만 ++it를 실행해야 합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 공식 노트 — Linked Lists, Templates & Iterators',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'cppreference — C++ Iterator Library',
        url: 'https://en.cppreference.com/w/cpp/iterator',
        type: 'doc',
      },
      {
        label: 'LearnCpp.com — Function & Class Templates',
        url: 'https://www.learncpp.com/',
        type: 'doc',
      },
    ],
  },

  // ===================== um-280-5: Recursion, BST & Unit Testing =====================
  'um-280-5': {
    summary:
      '재귀(Recursion), 이진 탐색 트리(BST), 그리고 체계적인 단위 테스트(Unit Testing)는 EECS 280의 대미를 장식하는 P5(Machine Learning / Piazza 게시글 분류기 — BinarySearchTree<T, Compare> & Map<K, V> 직접 구현)의 핵심입니다. 복잡한 트리 연산을 "재귀적 믿음의 도약(Recursive Leap of Faith)"으로 몇 줄 만에 우아하게 작성하는 법, BST 정렬 불변식의 숨은 함정, 전위/중위/후위 순회의 정확한 용도 구분, 그리고 버그가 숨어 있는 구현을 잡아내는 엣지 케이스 중심 단위 테스트 전략을 마스터합니다.',
    sections: [
      {
        heading: '1. 재귀적 사고(Recursive Leap of Faith)와 꼬리 재귀 vs 트리 재귀',
        body: [
          '재귀 함수를 작성할 때 모든 호출 스택을 머릿속으로 끝까지 따라가려 하면 금세 과부하가 걸립니다. 대신 수학적 귀납법과 완전히 동일한 "재귀적 믿음의 도약(Recursive Leap of Faith)"을 적용하세요: (1) 가장 단순한 기저 사례(Base Case, 예: node == nullptr)의 답을 정확히 처리하고, (2) 더 작은 부분 문제(node->left, node->right)에 대한 재귀 호출이 올바른 답을 반환한다고 믿은(IH!) 상태에서, (3) 그 결과들을 조합해 현재 문제의 답을 만듭니다.',
          '재귀는 호출 형태에 따라 선형 재귀(Linear Recursion, 호출 1회), 꼬리 재귀(Tail Recursion, 함수 맨 마지막 동작이 오직 재귀 호출 자체여서 반복문으로 쉽게 변환 가능), 그리고 트리 재귀(Tree Recursion, 좌·우 두 서브트리를 모두 호출 — 호출 스택 깊이는 트리의 높이 h에 비례하여 균형 시 O(log n), 편향 시 O(n))로 구분됩니다.',
        ],
        bullets: [
          '재귀 설계 3원칙: ① 명확한 Base Case, ② 반드시 Base Case에 가까워지는 축소(Progress), ③ Leap of Faith 조합',
          '꼬리 재귀(Tail Recursion): 반환 직전 추가 연산이 없음 (예: return find_impl(node->left, val, less);) — O(1) 스택 최적화 가능',
          'EECS 280 _impl 패턴: public 멤버 함수(find)는 루트만 넘겨 private static 재귀 헬퍼(find_impl(Node*, ...))에 위임',
        ],
      },
      {
        heading: '2. 이진 탐색 트리(BST) 불변식과 직계 자식 비교의 함정',
        body: [
          '이진 탐색 트리(Binary Search Tree)의 정렬 불변식(Sorting Invariant)은 "모든 노드 v에 대해, v의 왼쪽 서브트리 전체의 모든 원소는 v보다 작고, 오른쪽 서브트리 전체의 모든 원소는 v보다 크다"입니다(EECS 280 P5에서는 중복 원소를 허용하지 않음). 이 불변식 덕분에 매 단계마다 탐색 공간의 절반을 버릴 수 있어, 균형 잡힌 BST의 탐색·삽입이 O(log n)에 동작합니다.',
          'EECS 280 P5에서 가장 유명한 함정은 check_sorting_invariant를 작성할 때 단순히 "node->left->datum < node->datum && node->datum < node->right->datum"만 재귀 검사하는 것입니다! 루트가 10, 왼쪽 자식이 5, 5의 오른쪽 자식이 12인 트리는 모든 노드가 직계 자식 조건을 만족하지만, 12가 루트 10의 왼쪽 서브트리에 있으므로 잘못된 BST입니다. 올바른 검증은 각 노드의 왼쪽 서브트리 최댓값 < node->datum < 오른쪽 서브트리 최솟값을 확인하거나, 허용 범위 (min_bound, max_bound)를 아래로 내려보내야 합니다.',
        ],
        bullets: [
          'BST 정렬 불변식(Comparator less 기준): ∀x ∈ Left(v), less(x, v)  ∧  ∀y ∈ Right(v), less(v, y)',
          'BST 높이 규약(EECS 280 P5 주의!): 빈 트리(nullptr)의 높이는 0, 루트 1개 트리의 높이는 1 (1 + max(h(L), h(R)))',
          '평균 vs 최악 시간복잡도: 균형 트리 O(log n), 정렬된 데이터를 순서대로 삽입한 편향(Skewed/Stick) 트리 O(n)',
        ],
      },
      {
        heading: '3. 3대 트리 순회(Pre / In / Post-order)와 BST 핵심 연산',
        body: [
          '이진 트리의 모든 노드를 방문하는 순서는 현재 노드(N)를 왼쪽(L)·오른쪽(R) 서브트리 대비 언제 처리하느냐에 따라 전위(Pre-order: N-L-R), 중위(In-order: L-N-R), 후위(Post-order: L-R-N)로 나뉩니다. 세 순회 모두 모든 노드를 정확히 한 번 방문하므로 시간복잡도는 O(n)이지만, 쓰임새가 완전히 다릅니다.',
          'BST에서 중위 순회(In-order)는 놀랍게도 모든 원소를 오름차순으로 정렬해 출력합니다! 전위 순회(Pre-order)는 부모 노드를 먼저 만들어야 자식을 붙일 수 있는 트리 깊은 복사(copy_nodes_impl)에 쓰입니다. 후위 순회(Post-order)는 자식 노드를 먼저 해제해야 부모의 left/right 포인터를 안전하게 읽고 마지막에 부모를 지울 수 있는 트리 파괴(destroy_nodes_impl)에 반드시 사용해야 합니다.',
        ],
        bullets: [
          'Pre-order (N → L → R): 트리 깊은 복사(copy_nodes_impl), 트리 직렬화(구조 복원용 저장)',
          'In-order (L → N → R): BST 원소를 오름차순(정렬 순서)으로 출력, BST 유효성 검사',
          'Post-order (L → R → N): 트리 메모리 해제(destroy_nodes_impl), 높이/크기/수식 트리 계산',
          'min_greater_than(val): val보다 큰 노드 중 최솟값 탐색 — node > val이면 왼쪽에서 더 작은 후보를 찾고, 없으면 현재 node가 정답!',
        ],
      },
      {
        heading: '4. EECS 280 단위 테스트(Unit Testing)와 버그 탐지 전략',
        body: [
          'EECS 280의 모든 프로젝트(특히 P4/P5)는 학생이 작성한 테스트 파일(BinarySearchTree_tests.cpp)을 교수님이 준비한 여러 개의 "의도적으로 버그를 심은 구현(Buggy Implementations)"에 돌려, 내 테스트가 모든 버그 구현을 실패(Catch)시키면서 정상 구현은 통과시키는지를 직접 채점합니다.',
          '좋은 단위 테스트는 단순히 무작위 숫자를 몇 개 넣어보는 것이 아니라, 체계적으로 동등 분할과 경계값(Boundary / Edge Cases)을 공략합니다: 빈 컨테이너(size=0), 원소 1개(루트=리프), 편향 트리(오름차순/내림차순 삽입), 복사 생성자/대입 연산자 후 원본 수정(얕은 복사 탐지), 커스텀 Comparator(std::greater<int>), 그리고 min_greater_than의 경계값(정확히 같은 키, 최댓값보다 큰 키, 최솟값보다 작은 키)을 빠짐없이 검증해야 합니다.',
        ],
        bullets: [
          '필수 엣지 케이스 5종: 빈 트리(empty), 단일 노드, 좌/우 편향(Stick) 트리, 완전 균형 트리, 깊은 복사 독립성',
          'min_greater_than 킬러 테스트: 트리에 존재하는 값 x를 넘길 때 x 자체가 아니라 엄격히 큰(strictly greater) 다음 원소를 주는지 확인!',
          'check_sorting_invariant 킬러 테스트: 직계 자식 조건은 통과하지만 조상 조건을 깨는 트리(10 → L:5 → R:12)로 얕은 검증 버그 포착',
          '디버거(GDB/LLDB) 활용: 세그폴트 시 backtrace(bt)로 크래시 지점과 재귀 호출 깊이를 즉시 확인',
        ],
      },
    ],
    comparisonTable: {
      title: '이진 탐색 트리 3대 순회 및 핵심 재귀 연산 비교',
      headers: ['연산 / 순회', '방문 순서', 'BST에서의 의미 / 결과', '필수 구현 용도', '시간 / 공간 복잡도'],
      rows: [
        ['전위 순회 (Pre-order)', 'Node → Left → Right', '루트부터 위→아래 구조 기록', 'copy_nodes_impl (깊은 복사)', 'O(n) / O(h) 스택'],
        ['중위 순회 (In-order)', 'Left → Node → Right', '오름차순 정렬된 원소 나열', '정렬 출력, 이터레이터 순회 순서', 'O(n) / O(h) 스택'],
        ['후위 순회 (Post-order)', 'Left → Right → Node', '리프부터 아래→위 상향 계산', 'destroy_nodes_impl (안전 해제)', 'O(n) / O(h) 스택'],
        ['find / insert', '단일 경로 하강', 'less 비교로 좌 또는 우 분기', '탐색 및 리프 위치 삽입', 'O(h) (균형 O(log n), 편향 O(n))'],
        ['min_greater_than', '단일 경로 하강 + 백트래킹', 'val보다 엄격히 큰 최솟값(Upper Bound)', 'P5 BST 핵심 쿼리 & 이터레이터 ++', 'O(h) (균형 O(log n), 편향 O(n))'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: BST 정렬 불변식 함정 트리 판별 (10 → L:5 → R:12)',
        problem:
          '루트가 10, 10의 왼쪽 자식이 5, 10의 오른쪽 자식이 15, 그리고 5의 오른쪽 자식이 12인 이진 트리가 주어졌다. (1) 단순 직계 자식 비교가 왜 오판하는지 보이고, (2) 올바른 범위 기반 검증이 어떻게 12에서 위반을 잡아내는지 추적하시오.',
        steps: [
          '직계 자식 비교 체크: 노드 10(5 < 10 < 15 → 통과), 노드 5(오른쪽 자식 12 > 5 → 통과), 노드 12(리프 → 통과), 노드 15(리프 → 통과). 즉 직계 비교는 잘못되게 true를 반환한다!',
          '하지만 중위 순회해 보면 5, 12, 10, 15로 정렬이 깨져 있다. 또한 루트에서 find(12)를 실행하면 12 > 10이므로 오른쪽(15)으로 내려가 12를 영영 찾지 못한다!',
          '[올바른 범위 기반 검증] 각 호출에 허용 구간 (min_node, max_node)를 전달한다. 루트 10은 (-∞, +∞)로 시작 → 통과.',
          '왼쪽 자식 5로 내려갈 때 상한을 10으로 좁힌다: 허용 구간 (-∞, 10). 5 < 10 → 통과.',
          '5의 오른쪽 자식 12로 내려갈 때 하한을 5로 올리고 상한 10은 유지한다: 허용 구간 (5, 10). 이때 12 < 10이 거짓이므로 즉시 false를 반환해 불변식 위반을 정확히 포착한다!',
        ],
        answer: '12가 루트 10의 왼쪽 서브트리에 있어 BST 불변식 위반 → (min, max) 범위 전달(또는 서브트리 min/max 비교)로 정확히 탐지',
      },
      {
        title: '예제 2: min_greater_than_impl(root, val) 재귀 트레이싱',
        problem:
          'BST에 루트 10, 왼쪽 서브트리 {5 (L:2, R:7)}, 오른쪽 서브트리 {15 (L:12, R:20)}이 저장되어 있다. val = 7일 때 min_greater_than_impl(root, 7, less)의 호출과 반환 과정을 단계별로 추적하시오.',
        steps: [
          '호출 1: node = 10, val = 7. less(7, 10)가 참(7 < 10)이므로 10은 유효한 후보이다! 더 작은 후보가 왼쪽에 있을 수 있으므로 min_greater_than_impl(5, 7)을 재귀 호출한다.',
          '호출 2: node = 5, val = 7. less(7, 5)가 거짓(5 ≤ 7)이므로 5와 그 왼쪽 서브트리(2)는 모두 7 이하라 절대 답이 될 수 없다. 오른쪽 자식 min_greater_than_impl(7, 7)을 호출한다.',
          '호출 3: node = 7, val = 7. less(7, 7)은 거짓(엄격히 커야 하므로 7은 탈락!). 오른쪽 자식 min_greater_than_impl(nullptr, 7)을 호출한다.',
          '호출 4: node = nullptr (기저 사례) → 후보 없음(nullptr) 반환.',
          '백트래킹 복귀: 호출 3 → nullptr 반환, 호출 2 → nullptr 반환. 호출 1(node = 10)에서 왼쪽 서브트리 결과가 nullptr이므로, 보류해 두었던 현재 노드 10이 최종 정답으로 반환된다!',
        ],
        answer: 'val = 7보다 엄격히 큰 최솟값 노드 10 반환 (만약 val = 6이었다면 호출 3에서 7이 반환되어 10 대신 7 선택)',
      },
    ],
    codeExample: {
      title: 'EECS 280 P5 스타일 BinarySearchTree<T, Compare> 핵심 재귀 헬퍼 구현',
      language: 'cpp',
      code: `#include <functional>
#include <iostream>

template <typename T, typename Compare = std::less<T>>
class BinarySearchTree {
private:
    struct Node {
        T datum;
        Node* left;
        Node* right;
    };
    Node* root = nullptr;
    Compare less;

    // 1. 삽입 (리프 자리에 새 노드 생성 후 연결)
    static Node* insert_impl(Node* node, const T& item, Compare less) {
        if (!node) return new Node{item, nullptr, nullptr};
        if (less(item, node->datum)) {
            node->left = insert_impl(node->left, item, less);
        } else if (less(node->datum, item)) {
            node->right = insert_impl(node->right, item, less);
        }
        return node;  // 중복 원소는 무시
    }

    // 2. 후위 순회 파괴 (반드시 자식 먼저 삭제 후 부모 삭제!)
    static void destroy_nodes_impl(Node* node) {
        if (!node) return;
        destroy_nodes_impl(node->left);
        destroy_nodes_impl(node->right);
        delete node;
    }

    // 3. min_greater_than: val보다 엄격히 큰 최솟값 노드 탐색
    static const Node* min_greater_than_impl(const Node* node, const T& val, Compare less) {
        if (!node) return nullptr;
        if (!less(val, node->datum)) {  // node->datum <= val 이면 오른쪽만 탐색
            return min_greater_than_impl(node->right, val, less);
        }
        const Node* left_cand = min_greater_than_impl(node->left, val, less);
        return left_cand ? left_cand : node;
    }

    // 4. 중위 순회 (BST 오름차순 출력)
    static void inorder_impl(const Node* node, std::ostream& os) {
        if (!node) return;
        inorder_impl(node->left, os);
        os << node->datum << " ";
        inorder_impl(node->right, os);
    }

public:
    ~BinarySearchTree() { destroy_nodes_impl(root); }
    void insert(const T& item) { root = insert_impl(root, item, less); }
    const T* min_greater_than(const T& val) const {
        const Node* res = min_greater_than_impl(root, val, less);
        return res ? &res->datum : nullptr;
    }
    void print_sorted(std::ostream& os) const { inorder_impl(root, os); }
};`,
      walkthrough: [
        '모든 비교는 < 나 == 대신 템플릿 매개변수 Compare less만 사용하므로, std::greater<int>나 커스텀 펑터를 넘겨도 완벽히 동작합니다.',
        'insert_impl은 nullptr에 도달했을 때 새 노드를 생성해 반환하고, 호출자가 node->left = ...로 다시 연결하는 깔끔한 재귀 패턴을 사용합니다.',
        'destroy_nodes_impl은 반드시 후위 순회(좌 → 우 → delete node)로 작성해 Use-After-Free를 원천 차단합니다.',
        'min_greater_than_impl은 !less(val, node->datum)일 때 오른쪽으로 내려가고, less(val, node->datum)일 때는 왼쪽 서브트리에서 더 나은 후보를 먼저 찾은 뒤 없으면(nullptr) 현재 node를 반환합니다.',
      ],
    },
    pitfalls: [
      'destroy_nodes_impl을 전위 순회로 작성하는 치명적 실수: delete node; 를 먼저 실행한 뒤 node->left에 접근하면 즉시 Use-After-Free(Valgrind Invalid read)가 발생합니다. 반드시 후위 순회로 삭제하세요.',
      'EECS 280 height() 정의 혼동: 일부 교과서는 빈 트리 높이를 -1, 단일 노드 높이를 0으로 정의하지만, EECS 280 P5 스펙에서는 빈 트리 height = 0, 단일 노드 height = 1입니다!',
      'insert_impl에서 Node* 매개변수를 값으로 받고 새 노드를 반환해 부모에 대입하지 않는 실수: void insert(Node* n) 안에서 n = new Node{...}; 해도 지역 포인터 복사본만 바뀌고 실제 트리는 여전히 nullptr로 남아 메모리 누수만 생깁니다.',
      '단위 테스트에서 빈 트리(empty)와 단일 노드 트리를 빠뜨리는 실수: empty(), size(), height(), min_element(), max_element(), check_sorting_invariant()가 빈 트리에서 크래시 나지 않고 정확한 값을 주는지 반드시 테스트해야 합니다.',
    ],
    practiceTask:
      'BinarySearchTree의 재귀 헬퍼 두 개를 작성하시오: (1) EECS 280 규약(빈 트리 = 0, 단일 노드 = 1)을 따르는 static int height_impl(const Node* node), (2) 전위 순회로 트리 전체를 깊은 복사하는 static Node* copy_nodes_impl(const Node* node). 그리고 P5에서 학생들의 버그를 잡아낼 핵심 단위 테스트 케이스 4가지를 적으시오.',
    practiceHint:
      'height_impl은 !node이면 0, 아니면 1 + std::max(height_impl(node->left), height_impl(node->right))입니다. copy_nodes_impl은 !node이면 nullptr, 아니면 new Node{node->datum, copy_nodes_impl(node->left), copy_nodes_impl(node->right)} 한 줄로 깔끔하게 완성됩니다.',
    practiceSolution: `#include <algorithm>

// (1) 높이 계산 (빈 트리 = 0, 단일 노드 = 1)
static int height_impl(const Node* node) {
    if (!node) {
        return 0;
    }
    return 1 + std::max(height_impl(node->left), height_impl(node->right));
}

// (2) 트리 깊은 복사 (Pre-order)
static Node* copy_nodes_impl(const Node* node) {
    if (!node) {
        return nullptr;
    }
    return new Node{
        node->datum,
        copy_nodes_impl(node->left),
        copy_nodes_impl(node->right)
    };
}

/* (3) 핵심 단위 테스트 케이스 4종 (P5 Buggy Implementation 포착용):
 * 1. 빈 트리 & 단일 노드 테스트: empty(), size()==0/1, height()==0/1, min/max==end(), check_sorting_invariant()==true
 * 2. 편향(Skewed) 트리 테스트: 1, 2, 3, 4, 5 순서 삽입 시 height()==5, find/min/max 정확성
 * 3. 조상 불변식 위반 테스트: 10->L:5->R:12 구조로 check_sorting_invariant()가 false 반환하는지 확인
 * 4. 깊은 복사 & min_greater_than 경계 테스트: 복사본 수정 시 원본 불변 확인, 기존 키/최댓값/최솟값 미만 쿼리 검증
 */`,
    quizzes: [
      {
        question: '이진 탐색 트리(BST)의 모든 노드를 힙에서 메모리 누수나 Use-After-Free 없이 해제하는 destroy_nodes_impl에 반드시 사용해야 하는 순회 방식은?',
        options: ['전위 순회 (Pre-order)', '중위 순회 (In-order)', '후위 순회 (Post-order)', '어떤 순회를 써도 상관없다'],
        answerIndex: 2,
        explanation:
          '부모 노드를 delete하면 그 안의 left, right 포인터에 더 이상 합법적으로 접근할 수 없습니다. 따라서 왼쪽 자식과 오른쪽 자식을 모두 해제한 뒤 마지막에 부모를 delete하는 후위 순회(Post-order)가 필수입니다.',
      },
      {
        question: '정수 5, 2, 8, 1, 3, 9를 이 순서대로 빈 BST에 삽입했을 때, EECS 280 규약(빈 트리 높이 0)에 따른 트리의 높이와 중위 순회 출력은?',
        options: [
          '높이 2 / 출력: 1 2 3 5 8 9',
          '높이 3 / 출력: 1 2 3 5 8 9',
          '높이 3 / 출력: 5 2 1 3 8 9',
          '높이 4 / 출력: 1 3 2 9 8 5',
        ],
        answerIndex: 1,
        explanation:
          '루트 5(깊이1) → 2, 8(깊이2) → 1, 3, 9(깊이3)가 되어 총 높이는 3입니다. BST의 중위 순회(L-N-R)는 항상 오름차순인 1 2 3 5 8 9를 출력합니다.',
      },
      {
        question: '다음 중 "모든 노드가 직계 왼쪽 자식 < 자신 < 직계 오른쪽 자식을 만족하지만, 전체 BST 정렬 불변식은 위반하는" 반례 트리는?',
        options: [
          '루트 10, L: 5 (L: 2, R: 7), R: 15',
          '루트 10, L: 12, R: 15',
          '루트 10, L: 5, R: 8',
          '루트 10, L: 5 (L: 2, R: 11), R: 15',
        ],
        answerIndex: 3,
        explanation:
          '보기 4에서 노드 5의 오른쪽 자식 11은 5 < 11이므로 직계 자식 조건은 통과하지만, 루트 10의 왼쪽 서브트리에 10보다 큰 11이 들어 있어 전체 BST 정렬 불변식을 깨뜨립니다.',
      },
      {
        question: 'BST에 원소 {2, 5, 7, 10, 15}가 들어 있을 때 min_greater_than(10)과 min_greater_than(15)의 반환 결과로 옳은 것은?',
        options: [
          '15 와 nullptr (end)',
          '10 과 15',
          '7 과 nullptr (end)',
          '15 와 15',
        ],
        answerIndex: 0,
        explanation:
          'min_greater_than(val)은 val보다 "엄격히 큰(strictly greater)" 원소 중 최솟값을 찾습니다. 10보다 엄격히 큰 최솟값은 15이며, 15보다 큰 원소는 트리에 없으므로 nullptr(end 이터레이터)을 반환합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 공식 노트 — Recursion, BST & Unit Testing',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'VisuAlgo — Binary Search Tree 인터랙티브 시각화',
        url: 'https://visualgo.net/en/bst',
        type: 'interactive',
      },
      {
        label: 'cppreference — std::map (BST 기반 연관 컨테이너 레퍼런스)',
        url: 'https://en.cppreference.com/w/cpp/container/map',
        type: 'doc',
      },
    ],
  },
};
