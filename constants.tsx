
import React from 'react';
import type { NavItem, Unit, VocabularyItem, SpeakingTask, GrammarTask, WritingTask, ListeningTask, TestYourselfData, MockTest, ReadingTask } from './types';
import { HomeIcon, FlashcardIcon, AiTutorIcon, ClipboardCheckIcon } from './components/common/Icon';
import { GrammarTaskType, WritingTaskType } from './types';

// Import Section Components
import VocabularySection from './components/VocabularySection';
import GrammarSection from './components/GrammarSection';
import ReadingSection from './components/ReadingSection';
import ListeningSection from './components/ListeningSection';
import WritingSection from './components/WritingSection';
import SpeakingSection from './components/SpeakingSection';
import TestYourself from './components/TestYourself';


export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Dashboard', icon: <HomeIcon /> },
  { id: 'flashcards', label: 'Flashcards', icon: <FlashcardIcon /> },
  { id: 'ai-tutor', label: 'AI Speaking Tutor', icon: <AiTutorIcon /> },
  { id: 'mock-tests', label: 'Mock Tests', icon: <ClipboardCheckIcon /> },
];

export const UNITS: Unit[] = [
  {
    id: 'unit1',
    title: 'Unit 1',
    topic: 'Family Life',
    bannerUrl: 'https://picsum.photos/seed/family/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
      { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
  {
    id: 'unit2',
    title: 'Unit 2',
    topic: 'Humans and the Environment',
    bannerUrl: 'https://picsum.photos/seed/nature/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
      { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
  {
    id: 'unit3',
    title: 'Unit 3',
    topic: 'Music',
    bannerUrl: 'https://picsum.photos/seed/music/1200/300',
    sections: [
       { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
       { id: 'grammar', title: 'Grammar', component: GrammarSection },
       { id: 'reading', title: 'Reading', component: ReadingSection },
       { id: 'listening', title: 'Listening', component: ListeningSection },
       { id: 'writing', title: 'Writing', component: WritingSection },
       { id: 'speaking', title: 'Speaking', component: SpeakingSection },
       { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
   {
    id: 'unit4',
    title: 'Unit 4',
    topic: 'For a Better Community',
    bannerUrl: 'https://picsum.photos/seed/community/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
      { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
  {
    id: 'unit5',
    title: 'Unit 5',
    topic: 'Inventions',
    bannerUrl: 'https://picsum.photos/seed/inventions/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
       { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
  {
    id: 'unit6',
    title: 'Unit 6',
    topic: 'Gender Equality',
    bannerUrl: 'https://picsum.photos/seed/equality/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
      { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
  {
    id: 'unit7',
    title: 'Unit 7',
    topic: 'Vietnam and International Organisations',
    bannerUrl: 'https://picsum.photos/seed/vietnam/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
      { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
  {
    id: 'unit8',
    title: 'Unit 8',
    topic: 'New ways to learn',
    bannerUrl: 'https://picsum.photos/seed/learning/1200/300',
    sections: [
      { id: 'vocab', title: 'Vocabulary', component: VocabularySection },
      { id: 'grammar', title: 'Grammar', component: GrammarSection },
      { id: 'reading', title: 'Reading', component: ReadingSection },
      { id: 'listening', title: 'Listening', component: ListeningSection },
      { id: 'writing', title: 'Writing', component: WritingSection },
      { id: 'speaking', title: 'Speaking', component: SpeakingSection },
      { id: 'test', title: 'Test Yourself', component: TestYourself },
    ],
  },
];

// --- START OF UNIT 1 DATA ---
const VOCABULARY_DATA_UNIT_1: VocabularyItem[] = [
    { word: 'household chores', pronunciation: '/ˈhaʊs.hoʊld tʃɔːrz/', partOfSpeech: 'n. phr.', definition: 'Tasks done regularly at home, like cleaning and cooking.', example: 'Everyone in our family shares the household chores to keep the house tidy.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/household_chores.mp3' },
    { word: 'responsibility', pronunciation: '/rɪˌspɑːn.səˈbɪl.ə.t̬i/', partOfSpeech: 'n.', definition: 'A duty or task that you are expected or required to do.', example: 'It is my responsibility to take out the rubbish every evening.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/responsibility.mp3' },
    { word: 'laundry', pronunciation: '/ˈlɑːn.dri/', partOfSpeech: 'n.', definition: 'The clothes, towels, and sheets that need to be washed.', example: 'I usually help my mom do the laundry on weekends.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/laundry.mp3' },
    { word: 'groceries', pronunciation: '/ˈɡroʊ.sər.iz/', partOfSpeech: 'n.', definition: 'The food and supplies that you buy regularly for your home.', example: 'My father usually shops for groceries on Saturdays at the supermarket.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/groceries.mp3' },
    { word: 'nuclear family', pronunciation: '/ˌnuː.kliː.ɚ ˈfæm.əl.i/', partOfSpeech: 'n. phr.', definition: 'A family unit consisting of two parents and their children.', example: 'The nuclear family is a common family structure in many modern societies.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/nuclear_family.mp3' },
    { word: 'extended family', pronunciation: '/ɪkˌsten.dɪd ˈfæm.əl.i/', partOfSpeech: 'n. phr.', definition: 'A family that includes grandparents, aunts, uncles, and cousins living nearby or in the same household.', example: 'During holidays, our entire extended family gathers at my grandparents\' house.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/extended_family.mp3' },
    { word: 'breadwinner', pronunciation: '/ˈbredˌwɪn.ɚ/', partOfSpeech: 'n.', definition: 'The member of a family who earns the money that the family needs.', example: 'In many families today, both parents work and act as breadwinners.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/breadwinner.mp3' },
    { word: 'homemaker', pronunciation: '/ˈhoʊmˌmeɪ.kɚ/', partOfSpeech: 'n.', definition: 'A person who manages the home and does not work outside of it.', example: 'My aunt chose to be a homemaker to focus on raising her children.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/homemaker.mp3' },
    { word: 'generation gap', pronunciation: '/ˌdʒen.əˈreɪ.ʃən ɡæp/', partOfSpeech: 'n. phr.', definition: 'A difference in attitudes and behavior between younger and older generations.', example: 'The generation gap can sometimes make it hard for parents and children to understand each other.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/generation_gap.mp3' },
    { word: 'share', pronunciation: '/ʃer/', partOfSpeech: 'v.', definition: 'To divide something between two or more people.', example: 'We share the housework equally in our family to make it fair.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/share.mp3' },
    { word: 'tidy up', pronunciation: '/ˌtaɪ.di ˈʌp/', partOfSpeech: 'phr. v.', definition: 'To make a place look neat by putting things in order.', example: 'You should tidy up your room before you go out to play.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/tidy_up.mp3' },
    { word: 'take care of', pronunciation: '/teɪk ker əv/', partOfSpeech: 'phr. v.', definition: 'To look after someone or something.', example: 'My older sister helps take care of our younger brother after school.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/take_care_of.mp3' },
    { word: 'support', pronunciation: '/səˈpɔːrt/', partOfSpeech: 'v.', definition: 'To help or encourage someone or something to succeed.', example: 'My parents always support my dream of becoming a doctor.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/support.mp3' },
    { word: 'bond', pronunciation: '/bɑːnd/', partOfSpeech: 'n.', definition: 'A close connection joining two or more people.', example: 'There is a strong bond between the mother and her child.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/bond.mp3' },
    { word: 'conflict', pronunciation: '/ˈkɑːn.flɪkt/', partOfSpeech: 'n.', definition: 'A serious disagreement between people with opposing opinions.', example: 'They had a conflict over who should do the dishes, but they resolved it peacefully.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/conflict.mp3' },
    { word: 'harmony', pronunciation: '/ˈhɑːr.mə.ni/', partOfSpeech: 'n.', definition: 'A situation in which people are peaceful and agree with each other.', example: 'We should try to live in harmony with our family members.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/harmony.mp3' },
    { word: 'sibling', pronunciation: '/ˈsɪb.lɪŋ/', partOfSpeech: 'n.', definition: 'A brother or sister.', example: 'I have two siblings: one older brother and one younger sister.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/sibling.mp3' },
    { word: 'upbringing', pronunciation: '/ˈʌpˌbrɪŋ.ɪŋ/', partOfSpeech: 'n.', definition: 'The way a child is cared for and taught how to behave while growing up.', example: 'She had a happy upbringing in a loving family.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/upbringing.mp3' },
    { word: 'discipline', pronunciation: '/ˈdɪs.ə.plɪn/', partOfSpeech: 'n.', definition: 'The practice of training people to obey rules and control their behavior.', example: 'Good discipline is important for children to learn self-control.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/discipline.mp3' },
    { word: 'relationship', pronunciation: '/rɪˈleɪ.ʃən.ʃɪp/', partOfSpeech: 'n.', definition: 'The way in which two or more people are connected and behave towards each other.', example: 'He has a very good relationship with his parents.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/relationship.mp3' },
    { word: 'prepare', pronunciation: '/prɪˈper/', partOfSpeech: 'v.', definition: 'To get something ready.', example: 'My mom prepares a big meal for our family every Sunday.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/prepare.mp3' },
    { word: 'iron', pronunciation: '/ˈaɪ.ɚn/', partOfSpeech: 'v.', definition: 'To make clothes smooth with a hot iron.', example: 'My dad helps to iron the clothes after they are washed.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/iron.mp3' },
    { word: 'routine', pronunciation: '/ruːˈtiːn/', partOfSpeech: 'n.', definition: 'A usual or fixed way of doing things.', example: 'Our family has a morning routine to get ready for school and work.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/routine.mp3' },
    { word: 'values', pronunciation: '/ˈvæl.juːz/', partOfSpeech: 'n.', definition: 'The beliefs people have about what is right and wrong and what is most important in life.', example: 'My parents taught me important family values like honesty and respect.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/values.mp3' },
    { word: 'gather', pronunciation: '/ˈɡæð.ɚ/', partOfSpeech: 'v.', definition: 'To come together in a group.', example: 'We always gather in the living room after dinner to talk.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/gather.mp3' }
];
const GRAMMAR_DATA_UNIT_1: GrammarTask[] = [
    { 
        id: 'g-u1-1', type: GrammarTaskType.MCQ, title: 'Task 1: Present Simple & Adverbs', 
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.', 
        content: [
            { id: 'q1', question: 'My father usually ______ home from work at 6 p.m.', options: ['A. come', 'B. comes', 'C. is coming', 'D. came'], correctAnswer: 'B. comes' },
            { id: 'q2', question: 'We ______ visit our grandparents on weekends, about twice a month.', options: ['A. always', 'B. never', 'C. sometimes', 'D. rarely'], correctAnswer: 'C. sometimes' },
            { id: 'q3', question: '______ your mother help you with your homework?', options: ['A. Do', 'B. Does', 'C. Is', 'D. Are'], correctAnswer: 'B. Does' },
            { id: 'q4', question: 'I ______ late for school because I always wake up early.', options: ['A. am never', 'B. never am', 'C. do never be', 'D. be never'], correctAnswer: 'A. am never' },
            { id: 'q5', question: 'The Earth ______ around the Sun.', options: ['A. go', 'B. is going', 'C. goes', 'D. went'], correctAnswer: 'C. goes' },
            { id: 'q6', question: 'He ______ television in the evening.', options: ['A. watch often', 'B. watches often', 'C. often watches', 'D. is often watching'], correctAnswer: 'C. often watches' },
            { id: 'q7', question: 'They ______ to the gym; they prefer to exercise outdoors.', options: ['A. don\'t usually go', 'B. aren\'t usually going', 'C. not usually go', 'D. doesn\'t usually go'], correctAnswer: 'A. don\'t usually go' },
            { id: 'q8', question: 'How often ______ you take out the rubbish?', options: ['A. are', 'B. does', 'C. is', 'D. do'], correctAnswer: 'D. do' },
            { id: 'q9', question: 'My sister is a great cook. She ______ delicious cakes.', options: ['A. make always', 'B. always makes', 'C. is always making', 'D. makes always'], correctAnswer: 'B. always makes' },
            { id: 'q10', question: 'Water ______ at 100 degrees Celsius.', options: ['A. boils', 'B. boil', 'C. is boiling', 'D. boiled'], correctAnswer: 'A. boils' }
        ]
    },
    { 
        id: 'g-u1-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Modals of Obligation', 
        instruction: 'Rewrite the sentences using the modal verb in brackets without changing the meaning.', 
        content: [
            { id: 's1', original: 'It is necessary for you to finish your homework. (must)', correctAnswer: 'You must finish your homework.' },
            { id: 's2', original: 'It’s a good idea to help your parents with chores. (should)', correctAnswer: 'You should help your parents with chores.' },
            { id: 's3', original: 'We have a rule to wear uniforms at school. (have to)', correctAnswer: 'We have to wear uniforms at school.' },
            { id: 's4', original: 'It is not necessary for you to wash the car. (don’t have to)', correctAnswer: 'You don’t have to wash the car.' },
            { id: 's5', original: 'My advice is to talk to your parents about it. (should)', correctAnswer: 'You should talk to your parents about it.' },
            { id: 's6', original: 'It is forbidden to use your phone in class. (mustn\'t)', correctAnswer: 'You mustn\'t use your phone in class.' },
            { id: 's7', original: 'Is it necessary for me to attend the meeting? (Do I)', correctAnswer: 'Do I have to attend the meeting?' },
            { id: 's8', original: 'It’s not a good idea to stay up too late. (shouldn\'t)', correctAnswer: 'You shouldn\'t stay up too late.' },
            { id: 's9', original: 'The rule is that all employees arrive by 9 a.m. (must)', correctAnswer: 'All employees must arrive by 9 a.m.' },
            { id: 's10', original: 'It isn\'t required to bring a gift. (needn\'t)', correctAnswer: 'You needn\'t bring a gift.' }
        ]
    },
    { 
        id: 'g-u1-3', type: GrammarTaskType.CORRECT, title: 'Task 3: Correct the Mistakes', 
        instruction: 'Find and correct the five mistakes in the paragraph.', 
        content: {
            paragraph: "In my family, everyone share the housework. My father often cook dinner because he get home early. My mother don’t have to do everything herself. I usually am responsible for tidying up my room. We believes that sharing chores makes our family happier.",
            mistakes: [
                { id: 'm1', incorrect: 'share', correct: 'shares' },
                { id: 'm2', incorrect: 'cook', correct: 'cooks' },
                { id: 'm3', incorrect: 'get', correct: 'gets' },
                { id: 'm4', incorrect: 'don’t', correct: 'doesn’t' },
                { id: 'm5', incorrect: 'believes', correct: 'believe' }
            ]
        }
    }
];
const READING_DATA_UNIT_1: ReadingTask[] = [
    { 
        id: 'r-u1-1', title: 'Sharing Household Chores', 
        passage: 'In many families today, both parents work outside the home. This means that sharing household chores is more important than ever. When family members share responsibilities, it creates a positive atmosphere and reduces stress. Children who help with chores learn important life skills and become more responsible. For example, a child who helps cook dinner learns about food preparation and safety. A teenager who does their own laundry learns to be independent. Sharing chores is not just about cleaning; it’s about working together as a team, showing respect for each other, and strengthening the family bond. Everyone benefits when the work is divided fairly.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What is the main idea of the passage?', options: ['A. Parents should work less.', 'B. Sharing chores is beneficial for families.', 'C. Children should not do chores.', 'D. Only teenagers should do laundry.'], correctAnswer: 'B. Sharing chores is beneficial for families.' },
            { id: 'q2', type: 'MCQ', question: 'According to the passage, what do children learn from doing chores?', options: ['A. How to earn money.', 'B. Life skills and responsibility.', 'C. How to be lazy.', 'D. How to avoid work.'], correctAnswer: 'B. Life skills and responsibility.' },
            { id: 'q3', type: 'MCQ', question: 'The word "independent" in the passage is closest in meaning to:', options: ['A. reliant', 'B. self-sufficient', 'C. happy', 'D. skillful'], correctAnswer: 'B. self-sufficient' },
            { id: 'q4', type: 'MCQ', question: 'Why is sharing chores more important today?', options: ['A. Because houses are bigger.', 'B. Because children have more free time.', 'C. Because both parents often work.', 'D. Because cleaning products are expensive.'], correctAnswer: 'C. Because both parents often work.' },
            { id: 'q5', type: 'TF', question: 'Sharing chores only helps to keep the house clean.', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'Doing laundry can help a teenager become more independent.', correctAnswer: 'True' },
            { id: 'q7', type: 'TF', question: 'Sharing responsibilities can increase stress in a family.', correctAnswer: 'False' },
            { id: 'q8', type: 'TF', question: 'Working together on chores helps strengthen family connections.', correctAnswer: 'True' }
        ]
    },
    { 
        id: 'r-u1-2', title: 'A Weekend with My Family', 
        passage: 'Last weekend, my family decided to have a "no-tech" day. We turned off our phones, computers, and the TV. In the morning, we all cooked breakfast together. My dad, who is usually very busy with work, taught me how to make his special pancakes. After that, we went to the park. We played badminton and talked for hours. It was much better than just sitting at home and looking at our screens. In the evening, we played board games, and my sister won. I realized how much I had missed simply talking and laughing with my parents and my sister without any digital distractions. It was a wonderful day that brought our family closer.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What did the family do on their "no-tech" day?', options: ['A. They watched movies all day.', 'B. They played online games together.', 'C. They spent quality time together without devices.', 'D. They visited their relatives.'], correctAnswer: 'C. They spent quality time together without devices.' },
            { id: 'q2', type: 'MCQ', question: 'What did the author learn from this experience?', options: ['A. That technology is always bad.', 'B. That board games are boring.', 'C. The importance of family connection without distractions.', 'D. That his father is a bad cook.'], correctAnswer: 'C. The importance of family connection without distractions.' },
            { id: 'q3', type: 'MCQ', question: 'Who taught the author to make pancakes?', options: ['A. His mother', 'B. His sister', 'C. His father', 'D. He taught himself'], correctAnswer: 'C. His father' },
            { id: 'q4', type: 'MCQ', question: 'The phrase "digital distractions" refers to:', options: ['A. board games and books', 'B. parks and nature', 'C. family conversations', 'D. phones, computers, and TV'], correctAnswer: 'D. phones, computers, and TV' },
            { id: 'q5', type: 'TF', question: 'The family spent the entire day indoors.', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'The author\'s sister won the board game in the evening.', correctAnswer: 'True' },
            { id: 'q7', type: 'TF', question: 'The author\'s father is not usually busy with work.', correctAnswer: 'False' },
            { id: 'q8', type: 'TF', question: 'The "no-tech" day made the family feel more distant.', correctAnswer: 'False' }
        ]
    }
];
const LISTENING_DATA_UNIT_1: ListeningTask[] = [
    {
        id: 'l-u1-1',
        title: 'Task 1: Talking About Chores at Home',
        instruction: 'Listen to the conversation and decide if the statements are True (T) or False (F), or choose the correct answer (A, B, C, or D).',
        transcript: 'Anna: Hi, Minh! You look tired. \n Minh: Yeah, I spent my weekend helping my parents with the housework. We did a big clean-up. \n Anna: That’s great! What did you do? \n Minh: I was responsible for tidying up my room and the living room. My dad cleaned the kitchen, and my mom did all the laundry. It was a lot of work, but the house looks so nice now. \n Anna: I agree. In my family, we also share chores. I usually wash the dishes after meals. \n Minh: It’s good that we help our parents. It makes our family bond stronger.',
        questions: [
            { id: 'l1q1', type: 'TF', question: 'Minh helped clean the house last weekend.', correctAnswer: 'True' },
            { id: 'l1q2', type: 'TF', question: 'Minh’s mother cleaned the kitchen.', correctAnswer: 'False' },
            { id: 'l1q3', type: 'TF', question: 'Anna washes the dishes in her family.', correctAnswer: 'True' },
            { id: 'l1q4', type: 'TF', question: 'Minh thinks sharing chores is not important.', correctAnswer: 'False' },
            { id: 'l1q5', type: 'MCQ', question: 'What was Minh responsible for?', options: ['A. Doing the laundry', 'B. Tidying up rooms', 'C. Cooking meals', 'D. Washing the dishes'], correctAnswer: 'B. Tidying up rooms' },
            { id: 'l1q6', type: 'MCQ', question: 'Who did the laundry in Minh\'s family?', options: ['A. Minh', 'B. His dad', 'C. His mom', 'D. His sister'], correctAnswer: 'C. His mom' },
            { id: 'l1q7', type: 'MCQ', question: 'How does Minh feel about the house after the clean-up?', options: ['A. It is still messy.', 'B. It looks a little better.', 'C. It looks very nice.', 'D. It is too clean.'], correctAnswer: 'C. It looks very nice.' },
            { id: 'l1q8', type: 'MCQ', question: 'What do both Anna and Minh agree on?', options: ['A. Housework is boring.', 'B. Helping parents with chores is good.', 'C. Children should not do chores.', 'D. Weekends are for relaxing only.'], correctAnswer: 'B. Helping parents with chores is good.' },
        ]
    },
    {
        id: 'l-u1-2',
        title: 'Task 2: Balancing Work and Family Life',
        instruction: 'Listen to a radio talk about balancing work and family life and answer the questions.',
        transcript: 'Welcome to "Modern Family Talk". Today, we’re discussing how to balance work and family life. In many families, both parents work, which can be stressful. A key tip is to create a shared family calendar. This helps everyone know what’s happening, from school events to work meetings. Secondly, it’s important to spend quality time together, even if it’s just for 30 minutes each day without phones or TV. This could be cooking together or simply talking about your day. Finally, remember that sharing responsibilities for household chores is crucial. It not only reduces the workload but also teaches children about teamwork. A balanced family is a happy family.',
        questions: [
            { id: 'l2q1', type: 'TF', question: 'The talk suggests that only one parent should work.', correctAnswer: 'False' },
            { id: 'l2q2', type: 'TF', question: 'A family calendar can help manage schedules.', correctAnswer: 'True' },
            { id: 'l2q3', type: 'TF', question: 'Quality time means watching TV together.', correctAnswer: 'False' },
            { id: 'l2q4', type: 'TF', question: 'Sharing chores teaches children about teamwork.', correctAnswer: 'True' },
            { id: 'l2q5', type: 'MCQ', question: 'What is the main topic of the radio talk?', options: ['A. How to find a good job', 'B. How to balance work and family', 'C. How to cook for a family', 'D. The importance of school events'], correctAnswer: 'B. How to balance work and family' },
            { id: 'l2q6', type: 'MCQ', question: 'What is mentioned as a way to spend quality time?', options: ['A. Playing video games', 'B. Checking emails', 'C. Talking about your day', 'D. Watching a movie alone'], correctAnswer: 'C. Talking about your day' },
            { id: 'l2q7', type: 'MCQ', question: 'What is the benefit of sharing household chores?', options: ['A. It makes children tired.', 'B. It costs more money.', 'C. It causes more arguments.', 'D. It reduces the workload.'], correctAnswer: 'D. It reduces the workload.' },
            { id: 'l2q8', type: 'MCQ', question: 'According to the talk, a happy family is a ______ family.', options: ['A. rich', 'B. busy', 'C. balanced', 'D. modern'], correctAnswer: 'C. balanced' },
        ]
    }
];
const WRITING_DATA_UNIT_1: WritingTask[] = [
    {
        id: 'w-u1-1', type: WritingTaskType.ORDER, title: 'Task 1: Ordering Activity',
        instruction: 'Reorder the sentences to form a complete paragraph about family responsibilities.',
        content: [
            'A. This teaches us to be responsible from a young age.',
            'B. In my family, we believe that everyone should contribute to the housework.',
            'C. As a result, our home is always a clean and happy place.',
            'D. For example, my brother takes out the rubbish while I wash the dishes.',
            'E. My parents handle the cooking and shopping for groceries.'
        ],
        modelAnswer: ['B', 'E', 'D', 'A', 'C']
    },
    {
        id: 'w-u1-2', type: WritingTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using the modal verbs correctly (must, should, have to).',
        content: [
            { original: 'It is necessary for you to clean your room.', rewrite: 'You must clean your room.' },
            { original: 'It’s a good idea for us to help our parents.', rewrite: 'We should help our parents.' },
            { original: 'The rule is that students wear a uniform.', rewrite: 'Students have to wear a uniform.' },
            { original: 'It is not necessary for him to cook dinner tonight.', rewrite: 'He doesn\'t have to cook dinner tonight.' },
            { original: 'My advice is that you listen to your grandparents.', rewrite: 'You should listen to your grandparents.' },
            { original: 'It is forbidden to make noise after 10 p.m.', rewrite: 'You mustn\'t make noise after 10 p.m.' },
            { original: 'Is it required for her to join the meeting?', rewrite: 'Does she have to join the meeting?' },
            { original: 'It’s not a good idea for them to argue over small things.', rewrite: 'They shouldn\'t argue over small things.' },
            { original: 'The law says you need to wear a helmet.', rewrite: 'You must wear a helmet.' },
            { original: 'It isn’t necessary to buy a ticket for children.', rewrite: 'You don\'t have to buy a ticket for children.' }
        ]
    },
    {
        id: 'w-u1-3', type: WritingTaskType.PARAGRAPH, title: 'Task 3: Paragraph Writing',
        instruction: 'Write a 150-word paragraph on “How My Family Shares Responsibilities.”',
        content: {
            prompt: 'Describe how your family divides household chores and why you think it is important.',
            guidelines: [
                'Introduce your family and the idea of sharing chores.',
                'Give specific examples of who does what.',
                'Explain the benefits of sharing responsibilities.',
                'Conclude with your feelings about this arrangement.'
            ]
        },
        modelAnswer: 'In my family, sharing responsibilities is an important value that helps keep our home running smoothly. We all take turns doing different household chores. For instance, my father is usually in charge of cooking dinner, as he is a great cook. My mother manages the laundry and shops for groceries for the week. As for me and my brother, we have our own duties. I am responsible for washing the dishes after every meal, and my brother has to take out the rubbish and keep the living room tidy. This system helps us appreciate the effort it takes to maintain a home. Moreover, it teaches us teamwork and makes us more responsible individuals. I believe this cooperation strengthens our family bond and makes our home a happier place for everyone.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_1: SpeakingTask[] = [
    {
        id: 's-u1-1',
        title: 'Task 1: Daily Routines and Chores',
        instruction: 'Talk with the AI tutor about your family’s daily routine and who does what.',
        suggestedPrompts: [
            "Who usually cooks in your family?",
            "What chores do you do every day?",
            "Does your father help with housework?",
            "How often do you do the laundry?",
            "What is your favorite chore to do? Why?",
            "Is there a chore you dislike? Why?",
            "How do you think sharing chores helps a family?",
            "Describe your family's morning routine.",
            "Do you think roles in the family are changing today?",
            "What’s one new responsibility you’d like to take on at home?"
        ],
        systemInstruction: 'You are an English tutor. Ask the student about their family and the chores they do at home. Use simple present and adverbs of frequency. Keep the conversation natural and encouraging. Ask follow-up questions like "How do you feel about that?" or "What other chores do you do?". Give short, positive feedback after their responses.'
    },
    {
        id: 's-u1-2',
        title: 'Task 2: Sharing Household Chores',
        instruction: 'Discuss your opinion with the AI tutor about whether household chores should be shared equally among family members.',
        suggestedPrompts: [
            "Do you believe family members should share chores equally?",
            "Why is it important to share housework?",
            "What happens if one person does all the chores?",
            "Should children have responsibilities at home?",
            "At what age should children start doing chores?",
            "Do you think boys and girls should do the same types of chores?",
            "How can sharing chores make a family stronger?",
            "What advice would you give to a family that argues about chores?",
            "In your opinion, what is the most difficult chore?",
            "How can technology help with household chores?"
        ],
        systemInstruction: 'You are an English tutor discussing opinions on sharing housework. Use modal verbs like "should," "must," and "have to." Encourage the student to explain their reasons. Ask questions like "Why do you think so?" or "Can you give me an example?". Offer short feedback like "That\'s a great point!" or "Interesting perspective."'
    }
];
const TEST_YOURSELF_DATA_UNIT_1: TestYourselfData = {
    vocabulary: [
        { id: 't1v1', part: 'Vocabulary', type: 'MCQ', question: 'The tasks you do regularly at home like cleaning and cooking are called ______. ', options: ['A. homework', 'B. household chores', 'C. projects', 'D. duties'], correctAnswer: 'B. household chores' },
        { id: 't1v2', part: 'Vocabulary', type: 'MCQ', question: 'My grandfather, grandmother, uncles, and aunts are all part of my ______. ', options: ['A. nuclear family', 'B. extended family', 'C. close friends', 'D. neighbors'], correctAnswer: 'B. extended family' },
        { id: 't1v3', part: 'Vocabulary', type: 'MCQ', question: 'The person who earns money to support the family is the ______. ', options: ['A. homemaker', 'B. child', 'C. breadwinner', 'D. sibling'], correctAnswer: 'C. breadwinner' },
        { id: 't1v4', part: 'Vocabulary', type: 'MCQ', question: 'A brother or sister is your ______. ', options: ['A. parent', 'B. cousin', 'C. sibling', 'D. uncle'], correctAnswer: 'C. sibling' },
        { id: 't1v5', part: 'Vocabulary', type: 'MCQ', question: 'My dad helps to ______ the clothes with a hot iron to make them smooth.', options: ['A. wash', 'B. dry', 'C. iron', 'D. fold'], correctAnswer: 'C. iron' },
        { id: 't1v6', part: 'Vocabulary', type: 'MCQ', question: 'It’s important to live in ______ with your family members and avoid arguments.', options: ['A. conflict', 'B. harmony', 'C. distance', 'D. silence'], correctAnswer: 'B. harmony' },
        { id: 't1v7', part: 'Vocabulary', type: 'MCQ', question: 'The different views between parents and children are known as the ______.', options: ['A. family bond', 'B. generation gap', 'C. daily routine', 'D. family values'], correctAnswer: 'B. generation gap' },
        { id: 't1v8', part: 'Vocabulary', type: 'MCQ', question: 'After dinner, my main ______ is to wash the dishes.', options: ['A. hobby', 'B. entertainment', 'C. responsibility', 'D. choice'], correctAnswer: 'C. responsibility' }
    ],
    grammar: [
        { id: 't1g1', part: 'Grammar', type: 'MCQ', question: 'She ______ her room on Saturdays.', options: ['A. never tidies up', 'B. tidies never up', 'C. never tidies up', 'D. is never tidying up'], correctAnswer: 'C. never tidies up' },
        { id: 't1g2', part: 'Grammar', type: 'MCQ', question: '______ your parents usually shop for groceries together?', options: ['A. Do', 'B. Does', 'C. Are', 'D. Is'], correctAnswer: 'A. Do' },
        { id: 't1g3', part: 'Grammar', type: 'MCQ', question: 'You ______ be late for the family dinner; it’s a very special occasion.', options: ['A. don’t have to', 'B. mustn’t', 'C. shouldn’t', 'D. have to'], correctAnswer: 'B. mustn’t' },
        { id: 't1g4', part: 'Grammar', type: 'MCQ', question: 'He ______ help his father in the garden sometimes.', options: ['A. help', 'B. is helping', 'C. helps', 'D. are helping'], correctAnswer: 'C. helps' },
        { id: 't1g5', part: 'Grammar', type: 'MCQ', question: 'It’s just a suggestion. You ______ follow my advice.', options: ['A. must', 'B. have to', 'C. don’t have to', 'D. mustn’t'], correctAnswer: 'C. don’t have to' },
        { id: 't1g6', part: 'Grammar', type: 'MCQ', question: 'We ______ respect our elders. It’s a good thing to do.', options: ['A. must', 'B. should', 'C. have to', 'D. mustn’t'], correctAnswer: 'B. should' },
        { id: 't1g7', part: 'Grammar', type: 'MCQ', question: 'The sun ______ in the east.', options: ['A. rise', 'B. is rising', 'C. rises', 'D. has risen'], correctAnswer: 'C. rises' },
        { id: 't1g8', part: 'Grammar', type: 'MCQ', question: 'I ______ do the laundry today; my sister already did it.', options: ['A. must', 'B. should', 'C. don’t have to', 'D. have to'], correctAnswer: 'C. don’t have to' },
        { id: 't1g9', part: 'Grammar', type: 'MCQ', question: 'How often ______ your family eat out?', options: ['A. is', 'B. are', 'C. do', 'D. does'], correctAnswer: 'D. does' },
        { id: 't1g10', part: 'Grammar', type: 'MCQ', question: 'You ______ talk on the phone while driving. It\'s the law.', options: ['A. should', 'B. shouldn\'t', 'C. mustn’t', 'D. don’t have to'], correctAnswer: 'C. mustn’t' }
    ],
    listening: {
        transcript: 'Welcome to our show "Family First". Today, we’re talking about helping hands at home. It’s often said that children should focus only on their studies, but is that true? Research shows that children who participate in household chores are often more responsible and independent. Simple tasks like setting the table or tidying up their toys teach them valuable life skills. It also helps them understand that they are part of a team. Parents should assign chores that are appropriate for their child’s age. For instance, a young child can help put away groceries, while a teenager can be responsible for cooking a simple meal once a week. This cooperation makes the family stronger.',
        questions: [
            { id: 't1l1', part: 'Listening', type: 'TF', question: 'The speaker believes children should only study.', correctAnswer: 'False' },
            { id: 't1l2', part: 'Listening', type: 'TF', question: 'Doing chores can make children more responsible.', correctAnswer: 'True' },
            { id: 't1l3', part: 'Listening', type: 'TF', question: 'Parents should give teenagers very difficult chores.', correctAnswer: 'False' },
            { id: 't1l4', part: 'Listening', type: 'TF', question: 'Sharing chores can strengthen the family.', correctAnswer: 'True' },
            { id: 't1l5', part: 'Listening', type: 'MCQ', question: 'What is the main topic of the show?', options: ['A. How to study well', 'B. The benefits of children doing chores', 'C. Cooking for teenagers', 'D. How to be independent'], correctAnswer: 'B. The benefits of children doing chores' },
            { id: 't1l6', part: 'Listening', type: 'MCQ', question: 'According to the speaker, what do chores teach children?', options: ['A. How to earn money', 'B. How to be lazy', 'C. Valuable life skills', 'D. How to argue with parents'], correctAnswer: 'C. Valuable life skills' },
            { id: 't1l7', part: 'Listening', type: 'MCQ', question: 'What is an example of a chore for a teenager?', options: ['A. Setting the table', 'B. Tidying up toys', 'C. Putting away groceries', 'D. Cooking a simple meal'], correctAnswer: 'D. Cooking a simple meal' },
            { id: 't1l8', part: 'Listening', type: 'MCQ', question: 'The speaker says chores should be ______ for a child’s age.', options: ['A. appropriate', 'B. the same', 'C. difficult', 'D. fun'], correctAnswer: 'A. appropriate' }
        ]
    },
    writing: [
        { id: 't1w1', part: 'Writing', type: 'COMPLETE', question: 'If you want to have a strong family bond, you should ______. ', correctAnswer: 'spend more quality time together' },
        { id: 't1w2', part: 'Writing', type: 'REWRITE', question: 'It is necessary for all members to share the housework. (All members...)', correctAnswer: 'All members must share the housework.' },
        { id: 't1w3', part: 'Writing', type: 'COMPLETE', question: 'My main responsibility at home is ______. ', correctAnswer: 'to keep my room clean and tidy' },
        { id: 't1w4', part: 'Writing', type: 'WRITE', question: 'Write 3–4 sentences about the household chores you do to help your family.' }
    ],
    closingMessage: '🎉 Great job! You’ve completed Test Yourself – Unit 1: Family Life. Remember: A happy family is one that shares love — and the chores!'
};
// --- END OF UNIT 1 DATA ---

// --- START OF UNIT 2 DATA ---
const VOCABULARY_DATA_UNIT_2: VocabularyItem[] = [
    { word: 'pollution', pronunciation: '/pəˈluː.ʃən/', partOfSpeech: 'n.', definition: 'The process of making air, water, or land dirty and dangerous.', example: 'Air pollution from factories is a serious threat to our health.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/pollution.mp3' },
    { word: 'environment', pronunciation: '/ɪnˈvaɪ.rən.mənt/', partOfSpeech: 'n.', definition: 'The air, water, and land in or on which people, animals, and plants live.', example: 'We must work together to protect the environment for future generations.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/environment.mp3' },
    { word: 'recycle', pronunciation: '/ˌriːˈsaɪ.kəl/', partOfSpeech: 'v.', definition: 'To collect and treat rubbish in order to produce useful materials that can be used again.', example: 'You should always recycle plastic bottles, cans, and paper.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/recycle.mp3' },
    { word: 'conserve', pronunciation: '/kənˈsɝːv/', partOfSpeech: 'v.', definition: 'To protect something and prevent it from being changed or destroyed.', example: 'It is important to conserve water, especially during dry seasons.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/conserve.mp3' },
    { word: 'protect', pronunciation: '/prəˈtekt/', partOfSpeech: 'v.', definition: 'To keep someone or something safe from injury, damage, or loss.', example: 'We need to protect endangered animals from extinction.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/protect.mp3' },
    { word: 'climate change', pronunciation: '/ˈklaɪ.mət tʃeɪndʒ/', partOfSpeech: 'n. phr.', definition: 'The way the Earth’s weather is changing.', example: 'Climate change is causing more extreme weather events like floods and droughts.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/climate_change.mp3' },
    { word: 'renewable energy', pronunciation: '/rɪˌnuː.ə.bəl ˈen.ɚ.dʒi/', partOfSpeech: 'n. phr.', definition: 'Energy from sources that are not depleted when used, such as wind or solar power.', example: 'Using renewable energy like solar power helps reduce air pollution.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/renewable_energy.mp3' },
    { word: 'reduce', pronunciation: '/rɪˈduːs/', partOfSpeech: 'v.', definition: 'To make something smaller in size, amount, degree, etc.', example: 'We can help the environment by reducing the amount of plastic we use.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/reduce.mp3' },
    { word: 'reuse', pronunciation: '/ˌriːˈjuːz/', partOfSpeech: 'v.', definition: 'To use something again.', example: 'Instead of throwing away glass jars, you can reuse them for storage.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/reuse.mp3' },
    { word: 'ecosystem', pronunciation: '/ˈiː.koʊˌsɪs.təm/', partOfSpeech: 'n.', definition: 'All the living things in an area and the way they affect each other and the environment.', example: 'Pollution can seriously damage the local ecosystem.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/ecosystem.mp3' },
    { word: 'deforestation', pronunciation: '/diːˌfɔːr.əˈsteɪ.ʃən/', partOfSpeech: 'n.', definition: 'The cutting down of trees in a large area, or the destruction of forests by people.', example: 'Deforestation is a major cause of climate change.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/deforestation.mp3' },
    { word: 'conservation', pronunciation: '/ˌkɑːn.sɚˈveɪ.ʃən/', partOfSpeech: 'n.', definition: 'The protection of animals, plants, and natural resources.', example: 'Wildlife conservation is essential to save endangered species.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/conservation.mp3' },
    { word: 'sustainable', pronunciation: '/səˈsteɪ.nə.bəl/', partOfSpeech: 'adj.', definition: 'Causing little or no damage to the environment and therefore able to continue for a long time.', example: 'We need to find sustainable ways of living that do not harm the planet.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/sustainable.mp3' },
    { word: 'impact', pronunciation: '/ˈɪm.pækt/', partOfSpeech: 'n.', definition: 'The powerful effect that something has on a situation or person.', example: 'Human activities have a significant impact on the environment.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/impact.mp3' },
    { word: 'waste', pronunciation: '/weɪst/', partOfSpeech: 'n.', definition: 'Unwanted matter or material of any type, often that which is left after useful substances or parts have been removed.', example: 'We should try to produce less plastic waste.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/waste.mp3' },
    { word: 'biodiversity', pronunciation: '/ˌbaɪ.oʊ.dɪˈvɝː.sə.t̬i/', partOfSpeech: 'n.', definition: 'The number and types of plants and animals that exist in a particular area.', example: 'Rainforests are known for their rich biodiversity.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/biodiversity.mp3' },
    { word: 'emission', pronunciation: '/iˈmɪʃ.ən/', partOfSpeech: 'n.', definition: 'An amount of gas, heat, light, etc. that is sent out.', example: 'Cars produce harmful emissions that pollute the air.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/emission.mp3' },
    { word: 'habitat', pronunciation: '/ˈhæb.ə.tæt/', partOfSpeech: 'n.', definition: 'The natural environment in which an animal or plant usually lives.', example: 'The destruction of forests means many animals lose their natural habitat.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/habitat.mp3' },
    { word: 'organic', pronunciation: '/ɔːrˈɡæn.ɪk/', partOfSpeech: 'adj.', definition: 'Not using artificial chemicals in the growing of plants and animals for food.', example: 'Organic farming is better for the environment.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/organic.mp3' },
    { word: 'awareness', pronunciation: '/əˈwer.nəs/', partOfSpeech: 'n.', definition: 'Knowledge that something exists, or understanding of a situation or subject.', example: 'We need to raise public awareness of environmental issues.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/awareness.mp3' },
    { word: 'toxic', pronunciation: '/ˈtɑːk.sɪk/', partOfSpeech: 'adj.', definition: 'Poisonous.', example: 'Factories should not release toxic waste into rivers.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/toxic.mp3' },
    { word: 'greenhouse effect', pronunciation: '/ˈɡriːn.haʊs ɪˌfekt/', partOfSpeech: 'n. phr.', definition: 'An increase in the amount of carbon dioxide and other gases in the atmosphere, that is believed to be the cause of a gradual warming of the surface of the Earth.', example: 'The greenhouse effect is a major factor in global warming.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/greenhouse_effect.mp3' },
    { word: 'endangered species', pronunciation: '/ɪnˌdeɪn.dʒɚd ˈspiː.ʃiːz/', partOfSpeech: 'n. phr.', definition: 'A type of animal or plant that might stop existing because there are only a few of that type alive.', example: 'The giant panda is an endangered species.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/endangered_species.mp3' },
    { word: 'carbon footprint', pronunciation: '/ˌkɑːr.bən ˈfʊt.prɪnt/', partOfSpeech: 'n. phr.', definition: 'A measurement of the amount of carbon dioxide that a person\'s activities produce.', example: 'We can reduce our carbon footprint by flying less.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/carbon_footprint.mp3' },
    { word: 'acid rain', pronunciation: '/ˌæs.ɪd ˈreɪn/', partOfSpeech: 'n. phr.', definition: 'Rain that contains harmful chemicals because of smoke from factories.', example: 'Acid rain can damage forests and lakes.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/acid_rain.mp3' },
];
const GRAMMAR_DATA_UNIT_2: GrammarTask[] = [
    { 
        id: 'g-u2-1', type: GrammarTaskType.MCQ, title: 'Task 1: Conditionals & Modals', 
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.', 
        content: [
            { id: 'q1', question: 'If we ______ plastic, we will help the environment.', options: ['A. recycle', 'B. recycled', 'C. will recycle', 'D. would recycle'], correctAnswer: 'A. recycle' },
            { id: 'q2', question: 'If I ______ you, I would use a reusable water bottle.', options: ['A. am', 'B. was', 'C. were', 'D. would be'], correctAnswer: 'C. were' },
            { id: 'q3', question: 'You ______ throw rubbish on the street. It’s wrong.', options: ['A. should', 'B. shouldn\'t', 'C. must', 'D. might'], correctAnswer: 'B. shouldn\'t' },
            { id: 'q4', question: 'What would you do if you ______ a lot of money?', options: ['A. have', 'B. will have', 'C. had', 'D. would have'], correctAnswer: 'C. had' },
            { id: 'q5', question: 'We ______ protect our planet before it’s too late.', options: ['A. must', 'B. might', 'C. would', 'D. shouldn\'t'], correctAnswer: 'A. must' },
            { id: 'q6', question: 'The air would be cleaner if people ______ their cars less.', options: ['A. use', 'B. will use', 'C. used', 'D. would use'], correctAnswer: 'C. used' },
            { id: 'q7', question: 'If you see litter on the ground, you ______ pick it up.', options: ['A. have to', 'B. must', 'C. should', 'D. might'], correctAnswer: 'C. should' },
            { id: 'q8', question: 'Factories must treat their waste ______. ', options: ['A. careful', 'B. carefulness', 'C. carefully', 'D. care'], correctAnswer: 'C. carefully' },
            { id: 'q9', question: 'Pollution is a ______ problem in many cities.', options: ['A. serious', 'B. seriously', 'C. seriousness', 'D. series'], correctAnswer: 'A. serious' },
            { id: 'q10', question: 'If everyone ______ an effort, we could solve this problem.', options: ['A. make', 'B. makes', 'C. made', 'D. will make'], correctAnswer: 'C. made' }
        ]
    },
    { 
        id: 'g-u2-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Sentence Rewriting', 
        instruction: 'Rewrite the sentences using the given words without changing the meaning.', 
        content: [
            { id: 's1', original: 'We don’t have renewable energy, so we pollute the air. (If...)', correctAnswer: 'If we had renewable energy, we wouldn\'t pollute the air.' },
            { id: 's2', original: 'I advise you to save water. (You should...)', correctAnswer: 'You should save water.' },
            { id: 's3', original: 'He speaks quietly. (He is a...)', correctAnswer: 'He is a quiet speaker.' },
            { id: 's4', original: 'Let’s plant more trees to help the environment. (If we...)', correctAnswer: 'If we plant more trees, we will help the environment.' },
            { id: 's5', original: 'It is necessary to stop deforestation. (We must...)', correctAnswer: 'We must stop deforestation.' },
            { id: 's6', original: 'I’m not a bird, so I can’t fly. (If I...)', correctAnswer: 'If I were a bird, I could fly.' },
            { id: 's7', original: 'The problem is serious. We need to act now. (The problem is so...)', correctAnswer: 'The problem is so serious that we need to act now.' },
            { id: 's8', original: 'Turn off the lights when you leave. (You should...)', correctAnswer: 'You should turn off the lights when you leave.' },
            { id: 's9', original: 'She drives her car carefully. (She is a...)', correctAnswer: 'She is a careful driver.' },
            { id: 's10', original: 'We don’t recycle, so there is a lot of waste. (If we...)', correctAnswer: 'If we recycled, there wouldn\'t be a lot of waste.' }
        ]
    },
    { 
        id: 'g-u2-3', type: GrammarTaskType.CORRECT, title: 'Task 3: Correct the Mistakes', 
        instruction: 'Find and correct the five mistakes in the paragraph.', 
        content: {
            paragraph: "Protecting the environment is a global challenge. If we will continue to pollute, the planet will suffer. We should to work together to find solutions. For example, if everyone recycle, it would make a big difference. We must act responsible to save our Earth for the future.",
            mistakes: [
                { id: 'm1', incorrect: 'will continue', correct: 'continue' },
                { id: 'm2', incorrect: 'should to work', correct: 'should work' },
                { id: 'm3', incorrect: 'recycle', correct: 'recycled' },
                { id: 'm4', incorrect: 'responsible', correct: 'responsibly' },
                { id: 'm5', incorrect: 'save', correct: 'saved' } // tricky one, or "if everyone recycles, it will make..."
            ]
        }
    }
];
const READING_DATA_UNIT_2: ReadingTask[] = [
    { 
        id: 'r-u2-1', title: 'The Impact of Plastic Waste on Oceans', 
        passage: 'Plastic waste is one of the biggest environmental threats to our oceans. Every year, millions of tons of plastic enter the sea, harming marine life and ecosystems. Sea animals like turtles and birds often mistake small pieces of plastic for food, which can be fatal. Plastic also breaks down into tiny particles called microplastics, which contaminate the water and are consumed by fish. This means plastic can even end up in the food we eat. To solve this problem, we must reduce our use of single-use plastics like bags, straws, and bottles. We also need to improve our recycling systems and participate in beach clean-up activities. Everyone has a role to play in keeping our oceans clean and healthy.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What is the main topic of the passage?', options: ['A. The benefits of recycling', 'B. The problem of plastic in oceans', 'C. The life of sea turtles', 'D. How to clean a beach'], correctAnswer: 'B. The problem of plastic in oceans' },
            { id: 'q2', type: 'MCQ', question: 'How does plastic harm sea animals?', options: ['A. It makes the water warmer.', 'B. It helps them find food.', 'C. They mistake it for food and eat it.', 'D. It makes them stronger.'], correctAnswer: 'C. They mistake it for food and eat it.' },
            { id: 'q3', type: 'MCQ', question: 'What are microplastics?', options: ['A. A type of large plastic bottle', 'B. Tiny particles of plastic', 'C. A type of fish food', 'D. A cleaning material'], correctAnswer: 'B. Tiny particles of plastic' },
            { id: 'q4', type: 'MCQ', question: 'Which is NOT mentioned as a solution?', options: ['A. Reducing use of single-use plastics', 'B. Improving recycling systems', 'C. Joining beach clean-ups', 'D. Building more factories'], correctAnswer: 'D. Building more factories' },
            { id: 'q5', type: 'TF', question: 'Plastic waste is not a serious problem for the environment.', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'Microplastics can enter the human food chain.', correctAnswer: 'True' },
            { id: 'q7', type: 'TF', question: 'Only governments can solve the problem of plastic pollution.', correctAnswer: 'False' },
            { id: 'q8', type: 'TF', question: 'Single-use plastics are things like plastic bags and straws.', correctAnswer: 'True' }
        ]
    },
    { 
        id: 'r-u2-2', title: 'A School Project That Changed the City', 
        passage: 'Last year, students at Green Valley High School started a project called "A Greener City." They were worried about the amount of rubbish in their local park. First, they organised a clean-up day and collected over 50 bags of waste. Then, they decided to do more. They asked local businesses to donate money to buy recycling bins for the park. They also created posters to raise awareness about the importance of not littering. The project was a huge success. The park is now much cleaner, and people are more careful about throwing away their rubbish. The students showed that young people can make a real impact on their community and the environment.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What was the students\' main concern?', options: ['A. There were not enough trees in the park.', 'B. There was too much rubbish in the park.', 'C. Local businesses were not helping.', 'D. They had too much homework.'], correctAnswer: 'B. There was too much rubbish in the park.' },
            { id: 'q2', type: 'MCQ', question: 'What did the students do first?', options: ['A. They created posters.', 'B. They asked for donations.', 'C. They organised a clean-up day.', 'D. They bought recycling bins.'], correctAnswer: 'C. They organised a clean-up day.' },
            { id: 'q3', type: 'MCQ', question: 'How did they get recycling bins?', options: ['A. They made them.', 'B. The school bought them.', 'C. They got donations from local businesses.', 'D. They found them in the park.'], correctAnswer: 'C. They got donations from local businesses.' },
            { id: 'q4', type: 'MCQ', question: 'What does the success of the project show?', options: ['A. That adults don\'t care about the environment.', 'B. That cleaning is easy work.', 'C. That young people can make a positive impact.', 'D. That parks are always dirty.'], correctAnswer: 'C. That young people can make a positive impact.' },
            { id: 'q5', type: 'TF', question: 'The project was called "Clean Parks Now".', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'The students collected less than 20 bags of waste.', correctAnswer: 'False' },
            { id: 'q7', type: 'TF', question: 'The students used posters to raise awareness.', correctAnswer: 'True' },
            { id: 'q8', type: 'TF', question: 'The park did not change after the project.', correctAnswer: 'False' }
        ]
    }
];
const LISTENING_DATA_UNIT_2: ListeningTask[] = [
    {
        id: 'l-u2-1',
        title: 'Task 1: A Community Clean-Up Day',
        instruction: 'Listen to a conversation between Liam and Chloe about a community clean-up event and choose the correct answer (A, B, C, or D).',
        transcript: 'Chloe: Hi Liam! You look happy. What did you do over the weekend? \n Liam: Hi Chloe! I joined the community clean-up day at the park. It was fantastic. \n Chloe: Oh, I heard about that! Was it successful? \n Liam: Absolutely. More than fifty volunteers participated. We collected nearly twenty bags of rubbish, mostly plastic bottles and food wrappers. \n Chloe: Twenty bags? That\'s a lot of waste. It’s sad that people litter so much. \n Liam: It is. But it was great to see everyone working together. The organisers also gave a short talk about the importance of reducing single-use plastics. They suggested using reusable water bottles and coffee cups. \n Chloe: That\'s a great idea. Did you just clean the main park area? \n Liam: No, we also cleaned the area around the small lake. It looks so much better now. The local council is even planning to add more recycling bins because of the event\'s success. \n Chloe: That\'s wonderful news! I\'ll definitely join next time. It sounds like a meaningful way to spend a day. \n Liam: You should! It feels good to make a positive impact on our local environment.',
        questions: [
            { id: 'l2q1', type: 'MCQ', question: 'What did Liam do over the weekend?', options: ['A. He went camping.', 'B. He visited his family.', 'C. He participated in a clean-up event.', 'D. He studied for an exam.'], correctAnswer: 'C. He participated in a clean-up event.' },
            { id: 'l2q2', type: 'MCQ', question: 'How many volunteers took part in the event?', options: ['A. About twenty', 'B. Less than fifty', 'C. More than fifty', 'D. Exactly fifty'], correctAnswer: 'C. More than fifty' },
            { id: 'l2q3', type: 'MCQ', question: 'What kind of rubbish was mostly collected?', options: ['A. Old newspapers', 'B. Plastic bottles and wrappers', 'C. Glass jars', 'D. Garden waste'], correctAnswer: 'B. Plastic bottles and wrappers' },
            { id: 'l2q4', type: 'MCQ', question: 'What was the topic of the talk given by the organisers?', options: ['A. How to plant trees', 'B. The history of the park', 'C. Reducing the use of single-use plastics', 'D. The benefits of exercise'], correctAnswer: 'C. Reducing the use of single-use plastics' },
            { id: 'l2q5', type: 'MCQ', question: 'What did the organisers suggest using?', options: ['A. More plastic bags', 'B. Paper plates', 'C. Disposable gloves', 'D. Reusable bottles and cups'], correctAnswer: 'D. Reusable bottles and cups' },
            { id: 'l2q6', type: 'MCQ', question: 'Which area, besides the main park, did the volunteers clean?', options: ['A. The car park', 'B. The nearby streets', 'C. The area around the lake', 'D. The playground'], correctAnswer: 'C. The area around the lake' },
            { id: 'l2q7', type: 'MCQ', question: 'What is the local council planning to do?', options: ['A. Plant more flowers', 'B. Install more recycling bins', 'C. Build a new fountain', 'D. Close the park for repairs'], correctAnswer: 'B. Install more recycling bins' },
            { id: 'l2q8', type: 'MCQ', question: 'How did Liam feel about the event?', options: ['A. He felt tired and bored.', 'B. He felt it was a waste of time.', 'C. He felt it was a positive and meaningful experience.', 'D. He felt disappointed with the results.'], correctAnswer: 'C. He felt it was a positive and meaningful experience.' },
        ]
    },
    {
        id: 'l-u2-2',
        title: 'Task 2: Protecting Our Rainforests',
        instruction: 'Listen to a short report about rainforests and fill in each blank with ONE WORD.',
        transcript: 'Rainforests are often called the \'lungs of our planet\' because they produce a significant amount of the world\'s oxygen. They are home to millions of species of plants and animals, making them incredibly important for biodiversity. Unfortunately, these vital ecosystems are under threat from deforestation. Every minute, huge areas of rainforest are destroyed for farming, mining, and logging. This destruction not only leads to the extinction of many species but also contributes to climate change. When trees are cut down and burned, they release large amounts of carbon dioxide into the atmosphere. We must take urgent action to conserve these precious habitats. Supporting companies that use sustainable resources and raising awareness about the issue are two ways we can all help protect our world\'s rainforests.',
        questions: [
            { id: 'l2g1', type: 'GAP_FILL', question: 'Rainforests produce a significant amount of the world\'s _____.', correctAnswer: 'oxygen' },
            { id: 'l2g2', type: 'GAP_FILL', question: 'They are very important for the planet\'s _____.', correctAnswer: 'biodiversity' },
            { id: 'l2g3', type: 'GAP_FILL', question: 'Rainforests are threatened by _____.', correctAnswer: 'deforestation' },
            { id: 'l2g4', type: 'GAP_FILL', question: 'Large areas are destroyed for farming, mining, and _____.', correctAnswer: 'logging' },
            { id: 'l2g5', type: 'GAP_FILL', question: 'The loss of these forests can lead to the _____ of many species.', correctAnswer: 'extinction' },
            { id: 'l2g6', type: 'GAP_FILL', question: 'Burning trees releases a lot of carbon _____ into the atmosphere.', correctAnswer: 'dioxide' },
            { id: 'l2g7', type: 'GAP_FILL', question: 'We must take urgent _____ to conserve these habitats.', correctAnswer: 'action' },
            { id: 'l2g8', type: 'GAP_FILL', question: 'We can help by supporting companies that use _____ resources.', correctAnswer: 'sustainable' },
        ]
    }
];
const WRITING_DATA_UNIT_2: WritingTask[] = [
    {
        id: 'w-u2-1', type: WritingTaskType.ORDER, title: 'Task 1: Ordering Activity',
        instruction: 'Reorder the sentences to form a paragraph about saving energy.',
        content: [
            'A. Secondly, we should unplug electronic devices when we are not using them.',
            'B. If we do these things, we can help protect the environment.',
            'C. There are many simple ways to save energy at home.',
            'D. For example, we should turn off the lights when we leave a room.',
            'E. It is important because it reduces our carbon footprint.'
        ],
        modelAnswer: ['C', 'E', 'D', 'A', 'B']
    },
    {
        id: 'w-u2-2', type: WritingTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using conditional structures.',
        content: [
            { original: 'We pollute the river, so the fish die. (If...)', rewrite: 'If we pollute the river, the fish will die.' },
            { original: 'I don’t have a bike, so I can’t cycle to school. (If...)', rewrite: 'If I had a bike, I could cycle to school.' },
            { original: 'People throw away too much plastic. The oceans are polluted. (If...)', rewrite: 'If people didn’t throw away too much plastic, the oceans wouldn’t be polluted.' },
            { original: 'Plant more trees. The air will be fresher. (If...)', rewrite: 'If we plant more trees, the air will be fresher.' },
            { original: 'He isn’t here, so he can’t help us. (If...)', rewrite: 'If he were here, he could help us.' },
            { original: 'Stop cutting down trees. We will protect the forests. (If...)', rewrite: 'If we stop cutting down trees, we will protect the forests.' },
            { original: 'The weather is not nice, so we can’t go for a picnic. (If...)', rewrite: 'If the weather were nice, we could go for a picnic.' },
            { original: 'Use renewable energy. We will reduce emissions. (If...)', rewrite: 'If we use renewable energy, we will reduce emissions.' },
            { original: 'I am busy, so I cannot join the clean-up event. (If...)', rewrite: 'If I were not busy, I could join the clean-up event.' },
            { original: 'Recycle your waste. You will help save resources. (If...)', rewrite: 'If you recycle your waste, you will help save resources.' }
        ]
    },
    {
        id: 'w-u2-3', type: WritingTaskType.PARAGRAPH, title: 'Task 3: Paragraph Writing',
        instruction: 'Write a 150-word paragraph on “How We Can Protect the Environment.”',
        content: {
            prompt: 'Describe some simple actions that students can take to help protect the environment.',
            guidelines: [
                'Start with a topic sentence about the importance of environmental protection.',
                'Give at least three examples of actions (e.g., reduce, reuse, recycle).',
                'Explain how these actions help.',
                'Conclude with a final thought about collective responsibility.'
            ]
        },
        modelAnswer: 'Protecting the environment is a crucial responsibility for everyone, and students can play an important role. Firstly, we can follow the "3Rs" principle: reduce, reuse, and recycle. For instance, we can reduce our plastic consumption by using reusable water bottles and bags. We can reuse items like glass jars for storage instead of throwing them away. Moreover, recycling paper, plastic, and cans helps conserve natural resources and save energy. Secondly, we can save energy by turning off lights and electronic devices when not in use. This simple habit reduces our carbon footprint. Finally, participating in activities like tree planting or school clean-up campaigns can make a direct positive impact on our local community. In conclusion, if every student takes these small steps, our collective efforts can make a big difference in creating a healthier planet.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_2: SpeakingTask[] = [
    {
        id: 's-u2-1',
        title: 'Task 1: Environmental Problems',
        instruction: 'Talk with the AI tutor about environmental problems in your community.',
        suggestedPrompts: [
            "What is the biggest environmental problem in your city or town?",
            "What causes this problem?",
            "How does this problem affect people's lives?",
            "What can students like you do to help solve it?",
            "Have you ever joined a clean-up activity?",
            "What happens if we don’t solve this problem?",
            "Who do you think is most responsible for protecting the environment?",
            "What is your opinion on plastic bags?",
            "Do you think our government is doing enough to protect the environment?",
            "If you could make one environmental law, what would it be?"
        ],
        systemInstruction: 'You are an English tutor discussing environmental issues. Encourage the student to use vocabulary related to the environment and to express their opinions. Ask for examples and solutions. Use conditional sentences like "What would happen if...". Give short feedback like "That\'s a very important point." or "What do you think we should do about that?".'
    },
    {
        id: 's-u2-2',
        title: 'Task 2: Living a Greener Life',
        instruction: 'Discuss with the AI tutor different ways to live a more environmentally friendly life.',
        suggestedPrompts: [
            "What do you do every day to protect the environment?",
            "How can we reduce the amount of water we use?",
            "Is recycling important in your family?",
            "What are some examples of renewable energy?",
            "Do you prefer to use public transport or a private vehicle? Why?",
            "What does it mean to have a small 'carbon footprint'?",
            "How can schools encourage students to be greener?",
            "What are the benefits of buying local products?",
            "Do you think technology can help us solve environmental problems?",
            "If you could give one piece of advice to everyone about living sustainably, what would it be?"
        ],
        systemInstruction: 'You are an English tutor discussing sustainable living. Your goal is to get the student to talk about their habits and ideas for a greener lifestyle. Use vocabulary like "reduce," "reuse," "recycle," and "conserve." Prompt them to use modal verbs for advice (should, must). Offer encouraging feedback like "That\'s a great idea!" or "I agree, that\'s a very effective way to help."'
    }
];
const TEST_YOURSELF_DATA_UNIT_2: TestYourselfData = {
    vocabulary: [
        { id: 't2v1', part: 'Vocabulary', type: 'MCQ', question: 'The process of making air, water, or land dirty is called ______. ', options: ['A. conservation', 'B. pollution', 'C. protection', 'D. recycling'], correctAnswer: 'B. pollution' },
        { id: 't2v2', part: 'Vocabulary', type: 'MCQ', question: 'To save or protect something from being damaged or wasted is to ______. ', options: ['A. destroy', 'B. conserve', 'C. impact', 'D. waste'], correctAnswer: 'B. conserve' },
        { id: 't2v3', part: 'Vocabulary', type: 'MCQ', question: 'Solar and wind power are examples of ______. ', options: ['A. fossil fuels', 'B. renewable energy', 'C. toxic waste', 'D. acid rain'], correctAnswer: 'B. renewable energy' },
        { id: 't2v4', part: 'Vocabulary', type: 'MCQ', question: 'The natural home of an animal or plant is its ______. ', options: ['A. ecosystem', 'B. community', 'C. habitat', 'D. environment'], correctAnswer: 'C. habitat' },
        { id: 't2v5', part: 'Vocabulary', type: 'MCQ', question: 'We should ______ our use of single-use plastic bags.', options: ['A. increase', 'B. reduce', 'C. develop', 'D. keep'], correctAnswer: 'B. reduce' },
        { id: 't2v6', part: 'Vocabulary', type: 'MCQ', 'question': 'Cutting down trees in a large area is known as ______. ', options: ['A. pollution', 'B. conservation', 'C. deforestation', 'D. emission'], correctAnswer: 'C. deforestation' },
        { id: 't2v7', part: 'Vocabulary', type: 'MCQ', question: 'We need to raise public ______ about environmental problems.', options: ['A. action', 'B. awareness', 'C. law', 'D. project'], correctAnswer: 'B. awareness' },
        { id: 't2v8', part: 'Vocabulary', type: 'MCQ', question: 'Many factories release ______ chemicals into the rivers.', options: ['A. organic', 'B. safe', 'C. toxic', 'D. clean'], correctAnswer: 'C. toxic' }
    ],
    grammar: [
        { id: 't2g1', part: 'Grammar', type: 'MCQ', question: 'If I ______ a millionaire, I would donate a lot of money to protect wildlife.', options: ['A. am', 'B. will be', 'C. were', 'D. have been'], correctAnswer: 'C. were' },
        { id: 't2g2', part: 'Grammar', type: 'MCQ', question: 'You ______ drop litter in the park. It is prohibited.', options: ['A. should', 'B. mustn’t', 'C. don’t have to', 'D. might not'], correctAnswer: 'B. mustn’t' },
        { id: 't2g3', part: 'Grammar', type: 'MCQ', question: 'If we ______ more, we will save a lot of resources.', options: ['A. recycled', 'B. would recycle', 'C. recycle', 'D. had recycled'], correctAnswer: 'C. recycle' },
        { id: 't2g4', part: 'Grammar', type: 'MCQ', question: 'The government should take ______ action to solve this problem.', options: ['A. immediate', 'B. immediately', 'C. immediacy', 'D. mediated'], correctAnswer: 'A. immediate' },
        { id: 't2g5', part: 'Grammar', type: 'MCQ', question: 'What ______ you do if you saw someone throwing rubbish into the river?', options: ['A. do', 'B. will', 'C. did', 'D. would'], correctAnswer: 'D. would' },
        { id: 't2g6', part: 'Grammar', type: 'MCQ', question: 'The plan to build a new road was not ______ friendly.', options: ['A. environment', 'B. environmental', 'C. environmentally', 'D. environmentalist'], correctAnswer: 'C. environmentally' },
        { id: 't2g7', part: 'Grammar', type: 'MCQ', question: 'We ______ all try to reduce our carbon footprint.', options: ['A. should', 'B. shouldn’t', 'C. have', 'D. would'], correctAnswer: 'A. should' },
        { id: 't2g8', part: 'Grammar', type: 'MCQ', question: 'If I ______ the president, I would invest more in renewable energy.', options: ['A. am', 'B. was', 'C. were', 'D. will be'], correctAnswer: 'C. were' },
        { id: 't2g9', part: 'Grammar', type: 'MCQ', question: 'He explained the issue very ______. ', options: ['A. clear', 'B. clearness', 'C. clearly', 'D. cleared'], correctAnswer: 'C. clearly' },
        { id: 't2g10', part: 'Grammar', type: 'MCQ', question: 'If air pollution gets worse, people ______ have more health problems.', options: ['A. would', 'B. will', 'C. could', 'D. had'], correctAnswer: 'B. will' }
    ],
    listening: {
        transcript: 'Hello and welcome to "Young Eco Warriors". Today we are joined by Lan, a student who started a "No Plastic Straw" campaign in her school. Lan, welcome. Can you tell us why you started this campaign? \n Lan: Hello. I was shocked when I learned that plastic straws are a major source of ocean pollution and harm sea animals. I thought, if we stopped using them, we could make a difference. \n Interviewer: So what did you do? \n Lan: We made posters and gave presentations in classes about the problem. We also encouraged the school cafeteria to offer paper straws instead. Many students supported us. We learned that if you have a good idea, you should speak up and take action.',
        questions: [
            { id: 't2l1', part: 'Listening', type: 'TF', question: 'Lan is a teacher.', correctAnswer: 'False' },
            { id: 't2l2', part: 'Listening', type: 'TF', question: 'The campaign was about recycling bottles.', correctAnswer: 'False' },
            { id: 't2l3', part: 'Listening', type: 'TF', question: 'The school cafeteria agreed to offer paper straws.', correctAnswer: 'True' },
            { id: 't2l4', part: 'Listening', type: 'TF', question: 'Lan believes young people cannot make a difference.', correctAnswer: 'False' },
            { id: 't2l5', part: 'Listening', type: 'MCQ', question: 'What is the name of the show?', options: ['A. Green School', 'B. Young Eco Warriors', 'C. Plastic Problems', 'D. Student Talk'], correctAnswer: 'B. Young Eco Warriors' },
            { id: 't2l6', part: 'Listening', type: 'MCQ', question: 'Why did Lan start the campaign?', options: ['A. Because her teacher told her to.', 'B. Because plastic straws harm sea animals.', 'C. Because she wanted to win a prize.', 'D. Because paper straws are cheaper.'], correctAnswer: 'B. Because plastic straws harm sea animals.' },
            { id: 't2l7', part: 'Listening', type: 'MCQ', question: 'How did they spread their message?', options: ['A. By writing a book', 'B. By making a film', 'C. By giving presentations', 'D. By sending letters'], correctAnswer: 'C. By giving presentations' },
            { id: 't2l8', part: 'Listening', type: 'MCQ', question: 'What did Lan learn from her experience?', options: ['A. That campaigns are difficult.', 'B. That nobody cares about the environment.', 'C. That you should take action for good ideas.', 'D. That posters are not effective.'], correctAnswer: 'C. That you should take action for good ideas.' }
        ]
    },
    writing: [
        { id: 't2w1', part: 'Writing', type: 'COMPLETE', question: 'If I were you, I would ______. ', correctAnswer: 'join the tree-planting day' },
        { id: 't2w2', part: 'Writing', type: 'REWRITE', question: 'We must protect the environment. (It is necessary...)', correctAnswer: 'It is necessary for us to protect the environment.' },
        { id: 't2w3', part: 'Writing', type: 'COMPLETE', question: 'If we use less electricity, we will ______. ', correctAnswer: 'save money and help the planet' },
        { id: 't2w4', part: 'Writing', type: 'WRITE', question: 'Write 3–4 sentences about what you would do to make your school greener.' }
    ],
    closingMessage: '🌍 Great work! You’ve completed Test Yourself – Unit 2: Humans and the Environment. Remember: Every small action counts when it comes to protecting our planet!'
};
// --- END OF UNIT 2 DATA ---


// --- START OF UNIT 3 DATA ---
const VOCABULARY_DATA_UNIT_3: VocabularyItem[] = [
    { word: 'melody', pronunciation: '/ˈmel.ə.di/', partOfSpeech: 'n.', definition: 'A sequence of musical notes that is pleasant to hear.', example: 'The song has a beautiful melody that is easy to remember.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/melody.mp3' },
    { word: 'rhythm', pronunciation: '/ˈrɪð.əm/', partOfSpeech: 'n.', definition: 'A strong, regular repeated pattern of movement or sound.', example: 'The drum provides a steady rhythm for the dancers.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/rhythm.mp3' },
    { word: 'lyrics', pronunciation: '/ˈlɪr.ɪks/', partOfSpeech: 'n.', definition: 'The words of a song.', example: 'I love the lyrics of this song; they are so meaningful.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/lyrics.mp3' },
    { word: 'instrument', pronunciation: '/ˈɪn.strə.mənt/', partOfSpeech: 'n.', definition: 'An object that is used for producing musical sounds, for example a piano or a drum.', example: 'The guitar is my favorite musical instrument.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/instrument.mp3' },
    { word: 'compose', pronunciation: '/kəmˈpoʊz/', partOfSpeech: 'v.', definition: 'To write music.', example: 'Beethoven continued to compose music even after he became deaf.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/compose.mp3' },
    { word: 'concert', pronunciation: '/ˈkɑːn.sɚt/', partOfSpeech: 'n.', definition: 'A performance of music by one or more musicians or singers.', example: 'We went to a rock concert last night and it was amazing.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/concert.mp3' },
    { word: 'audience', pronunciation: '/ˈɑː.di.əns/', partOfSpeech: 'n.', definition: 'The group of people who have gathered to watch or listen to something (a play, concert, somebody speaking, etc.).', example: 'The audience clapped loudly at the end of the performance.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/audience.mp3' },
    { word: 'performance', pronunciation: '/pɚˈfɔːr.məns/', partOfSpeech: 'n.', definition: 'The act of entertaining other people by dancing, singing, acting, or playing music.', example: 'Her performance on the violin was brilliant.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/performance.mp3' },
    { word: 'genre', pronunciation: '/ˈʒɑːn.rə/', partOfSpeech: 'n.', definition: 'A particular style of art, writing, music, etc., which has its own special features.', example: 'Pop, rock, and jazz are different genres of music.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/genre.mp3' },
    { word: 'catchy', pronunciation: '/ˈkætʃ.i/', partOfSpeech: 'adj.', definition: '(of a tune or song) pleasing and easy to remember.', example: 'It\'s a catchy song with a simple melody that you can\'t get out of your head.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/catchy.mp3' },
    { word: 'emotional', pronunciation: '/ɪˈmoʊ.ʃən.əl/', partOfSpeech: 'adj.', definition: 'Relating to emotions and feelings.', example: 'Ballads are often very emotional songs about love and loss.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/emotional.mp3' },
    { word: 'inspire', pronunciation: '/ɪnˈspaɪr/', partOfSpeech: 'v.', definition: 'To give someone an idea or a feeling, making them want to do something.', example: 'His success story can inspire many young musicians.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/inspire.mp3' },
    { word: 'talented', pronunciation: '/ˈtæl.ən.t̬ɪd/', partOfSpeech: 'adj.', definition: 'Having a natural ability to do something well.', example: 'She is a talented singer who can play the piano as well.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/talented.mp3' },
    { word: 'passion', pronunciation: '/ˈpæʃ.ən/', partOfSpeech: 'n.', definition: 'A very strong feeling of love, enthusiasm, or desire for something.', example: 'He has a great passion for classical music.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/passion.mp3' },
    { word: 'band', pronunciation: '/bænd/', partOfSpeech: 'n.', definition: 'A group of musicians who play music together.', example: 'My brother plays the drums in a rock band.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/band.mp3' },
    { word: 'album', pronunciation: '/ˈæl.bəm/', partOfSpeech: 'n.', definition: 'A collection of songs released as a single item on a CD, record, or for download.', example: 'The band has just released their new album.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/album.mp3' },
    { word: 'vocalist', pronunciation: '/ˈvoʊ.kəl.ɪst/', partOfSpeech: 'n.', definition: 'A person who sings, especially with a pop band.', example: 'The lead vocalist of the band has an amazing voice.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/vocalist.mp3' },
    { word: 'beat', pronunciation: '/biːt/', partOfSpeech: 'n.', definition: 'The main rhythm of a piece of music.', example: 'This song has a fast beat that makes you want to dance.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/beat.mp3' },
    { word: 'live', pronunciation: '/laɪv/', partOfSpeech: 'adj.', definition: '(of a performance) given in front of an audience, not recorded.', example: 'I prefer listening to live music because of the atmosphere.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/live.mp3' },
    { word: 'hit', pronunciation: '/hɪt/', partOfSpeech: 'n.', definition: 'A very successful song, film, show, etc.', example: 'That song was a huge hit all over the world last year.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/hit.mp3' }
];
const GRAMMAR_DATA_UNIT_3: GrammarTask[] = [
    { 
        id: 'g-u3-1', type: GrammarTaskType.MCQ, title: 'Task 1: Verb Patterns', 
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.', 
        content: [
            { id: 'q1', question: 'I enjoy ______ to classical music in the evening.', options: ['A. to listen', 'B. listening', 'C. listen', 'D. listened'], correctAnswer: 'B. listening' },
            { id: 'q2', question: 'She decided ______ the piano.', options: ['A. to learn', 'B. learning', 'C. learn', 'D. for learning'], correctAnswer: 'A. to learn' },
            { id: 'q3', question: 'He is good at ______ songs.', options: ['A. to compose', 'B. compose', 'C. composing', 'D. composed'], correctAnswer: 'C. composing' },
            { id: 'q4', question: 'My parents don\'t let me ______ to late-night concerts.', options: ['A. to go', 'B. going', 'C. go', 'D. went'], correctAnswer: 'C. go' },
            { id: 'q5', question: 'We are looking forward to ______ their live performance.', options: ['A. see', 'B. seeing', 'C. to see', 'D. saw'], correctAnswer: 'B. seeing' },
            { id: 'q6', question: 'Would you mind ______ down the music? It\'s too loud.', options: ['A. to turn', 'B. turning', 'C. turn', 'D. turned'], correctAnswer: 'B. turning' },
            { id: 'q7', question: 'The teacher made us ______ a song in front of the class.', options: ['A. sing', 'B. to sing', 'C. singing', 'D. sung'], correctAnswer: 'A. sing' },
            { id: 'q8', question: 'I can\'t help ______ along to this catchy song.', options: ['A. to sing', 'B. singing', 'C. sing', 'D. sang'], correctAnswer: 'B. singing' },
            { id: 'q9', question: 'They practice ______ their instruments every day.', options: ['A. to play', 'B. playing', 'C. play', 'D. played'], correctAnswer: 'B. playing' },
            { id: 'q10', question: 'He promised ______ me to the concert.', options: ['A. to take', 'B. taking', 'C. take', 'D. took'], correctAnswer: 'A. to take' }
        ]
    },
    { 
        id: 'g-u3-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Gerund or Infinitive?', 
        instruction: 'Complete the sentences with the correct form of the verb in brackets (gerund or infinitive).', 
        content: [
            { id: 's1', original: 'I want (go) ______ to the music festival next month.', correctAnswer: 'to go' },
            { id: 's2', original: 'She suggested (watch) ______ a musical tonight.', correctAnswer: 'watching' },
            { id: 's3', original: 'He avoids (listen) ______ to pop music.', correctAnswer: 'listening' },
            { id: 's4', original: 'They hope (release) ______ their new album soon.', correctAnswer: 'to release' },
            { id: 's5', original: 'I don’t feel like (do) ______ anything tonight.', correctAnswer: 'doing' },
            { id: 's6', original: 'Remember (buy) ______ the tickets for the show.', correctAnswer: 'to buy' },
            { id: 's7', original: 'We have finished (rehearse) ______ for the performance.', correctAnswer: 'rehearsing' },
            { id: 's8', original: 'The singer refused (answer) ______ the question.', correctAnswer: 'to answer' },
            { id: 's9', original: 'It’s no use (complain) ______ about the loud music now.', correctAnswer: 'complaining' },
            { id: 's10', original: 'I learned (play) ______ the guitar when I was ten.', correctAnswer: 'to play' }
        ]
    },
     {
        id: 'g-u3-3',
        type: GrammarTaskType.MCQ,
        title: 'Task 3: AI Generated Quiz - Verb Patterns',
        instruction: 'Test your knowledge of verb patterns (gerunds and infinitives) with this AI-generated quiz.',
        content: [], // This will be filled by the GrammarQuiz component
        promptTopic: "Gerunds and Infinitives (e.g., enjoy doing, decide to do, make someone do)",
        explanation: "Some verbs are followed by a <b>gerund (-ing)</b>, like 'enjoy', 'finish', 'mind'. Other verbs are followed by a <b>to-infinitive</b>, like 'decide', 'want', 'promise'. A few verbs, like 'let' and 'make', are followed by a <b>bare infinitive</b> (without 'to')."
    }
];
const READING_DATA_UNIT_3: ReadingTask[] = [
    { 
        id: 'r-u3-1', title: 'The Power of Music', 
        passage: 'Music is a universal language that connects people from different cultures and backgrounds. It has the power to change our mood, inspire our creativity, and even help us heal. When we listen to upbeat music, it can make us feel happy and energetic. On the other hand, a slow, sad song might help us express feelings of sorrow. Scientists have found that listening to music can reduce stress and anxiety by lowering cortisol levels in the body. Furthermore, learning to play a musical instrument has many benefits. It can improve memory, concentration, and coordination. Music is not just entertainment; it is an essential part of the human experience that enriches our lives in countless ways.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What is the main idea of the passage?', options: ['A. Music is only for entertainment.', 'B. Playing an instrument is very difficult.', 'C. Music has many positive effects on people.', 'D. Different cultures have different music.'], correctAnswer: 'C. Music has many positive effects on people.' },
            { id: 'q2', type: 'MCQ', question: 'According to the passage, what can upbeat music do?', options: ['A. Make us feel sad', 'B. Make us feel happy and energetic', 'C. Help us sleep', 'D. Reduce our memory'], correctAnswer: 'B. Make us feel happy and energetic' },
            { id: 'q3', type: 'MCQ', question: 'The word "universal" in the passage means:', options: ['A. common to everyone', 'B. difficult to understand', 'C. related to space', 'D. modern and new'], correctAnswer: 'A. common to everyone' },
            { id: 'q4', type: 'MCQ', question: 'Which is NOT mentioned as a benefit of playing an instrument?', options: ['A. Improved memory', 'B. Better concentration', 'C. Becoming famous', 'D. Better coordination'], correctAnswer: 'C. Becoming famous' },
            { id: 'q5', type: 'TF', question: 'Music can help reduce stress.', correctAnswer: 'True' },
            { id: 'q6', type: 'TF', question: 'Slow music can only make people feel happy.', correctAnswer: 'False' },
            { id: 'q7', type: 'TF', question: 'Music is described as a form of language.', correctAnswer: 'True' },
            { id: 'q8', type: 'TF', question: 'The passage suggests that music has no effect on our bodies.', correctAnswer: 'False' }
        ]
    },
    { 
        id: 'r-u3-2', title: 'The Rise of a Pop Star', 
        passage: 'Taylor Swift started her career as a teenage country singer but has since become one of the biggest pop stars in the world. Born in Pennsylvania, she began writing songs at a young age. Her family moved to Nashville to help her pursue her passion for music. Her early albums, with their honest and personal lyrics about teenage life and love, quickly made her popular among young audiences. Over the years, she has experimented with different music genres, moving from country to pop and even alternative rock. She is known for her incredible songwriting talent and her ability to connect with her fans, whom she calls "Swifties". Her concerts are famous for their spectacular performances and the strong sense of community among the audience. Taylor Swift’s journey shows how talent, hard work, and a genuine connection with fans can lead to amazing success.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'How did Taylor Swift begin her music career?', options: ['A. As a pop singer', 'B. As a rock musician', 'C. As a country singer', 'D. As a music producer'], correctAnswer: 'C. As a country singer' },
            { id: 'q2', type: 'MCQ', question: 'What are her early songs often about?', options: ['A. Politics and history', 'B. Science and nature', 'C. Teenage life and love', 'D. Traveling the world'], correctAnswer: 'C. Teenage life and love' },
            { id: 'q3', type: 'MCQ', question: 'Why did her family move to Nashville?', options: ['A. For a new job', 'B. To be closer to relatives', 'C. To help her music career', 'D. Because they liked the city'], correctAnswer: 'C. To help her music career' },
            { id: 'q4', type: 'MCQ', question: 'What is mentioned as a key reason for her success?', options: ['A. Her famous family', 'B. Her connection with her fans', 'C. Her acting career', 'D. Her fashion style'], correctAnswer: 'B. Her connection with her fans' },
            { id: 'q5', type: 'TF', question: 'Taylor Swift has only ever performed one genre of music.', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'Her fans are known as "Swifties".', correctAnswer: 'True' },
            { id: 'q7', type: 'TF', question: 'She was not a songwriter at the beginning of her career.', correctAnswer: 'False' },
            { id: 'q8', type: 'TF', question: 'Her concerts are known for being small and simple.', correctAnswer: 'False' }
        ]
    }
];
const LISTENING_DATA_UNIT_3: ListeningTask[] = [
    {
        id: 'l-u3-1',
        title: 'Task 1: Favorite Music Genres',
        instruction: 'Listen to a conversation between two friends, Sarah and Mark, about music. Then, choose the correct answer (A, B, C, or D).',
        transcript: 'Sarah: Hey Mark, what are you listening to? \nMark: Oh, hi Sarah. It’s the new album from The Wanderers. They’re my favorite rock band. \nSarah: Rock music? I’m more into pop. I love catchy melodies and songs I can dance to. \nMark: I like pop music too, but rock has so much energy. I love the sound of the electric guitar. What about you? Do you play any instruments? \nSarah: I’m learning to play the piano. I enjoy playing classical music, but I also try to play some pop songs. It’s hard but fun. \nMark: That’s cool! I’ve always wanted to learn the drums. Maybe I’ll start taking lessons. \nSarah: You should! It’s never too late to start. We could even start a band! \nMark: Haha, maybe one day!',
        questions: [
            { id: 'l3q1', type: 'MCQ', question: 'What is Mark\'s favorite music genre?', options: ['A. Pop', 'B. Classical', 'C. Rock', 'D. Jazz'], correctAnswer: 'C. Rock' },
            { id: 'l3q2', type: 'MCQ', question: 'What kind of music does Sarah prefer?', options: ['A. Music with a lot of energy', 'B. Music that is slow and sad', 'C. Music that is catchy and good for dancing', 'D. Music without lyrics'], correctAnswer: 'C. Music that is catchy and good for dancing' },
            { id: 'l3q3', type: 'MCQ', question: 'What instrument is Sarah learning to play?', options: ['A. The guitar', 'B. The drums', 'C. The violin', 'D. The piano'], correctAnswer: 'D. The piano' },
            { id: 'l3q4', type: 'MCQ', question: 'What instrument does Mark want to learn?', options: ['A. The piano', 'B. The drums', 'C. The electric guitar', 'D. The bass'], correctAnswer: 'B. The drums' },
            { id: 'l3q5', type: 'TF', question: 'Mark is listening to a classical music album.', correctAnswer: 'False' },
            { id: 'l3q6', type: 'TF', question: 'Sarah dislikes pop music.', correctAnswer: 'False' },
            { id: 'l3q7', type: 'TF', question: 'Sarah finds playing the piano easy.', correctAnswer: 'False' },
            { id: 'l3q8', type: 'TF', question: 'Mark is already taking drum lessons.', correctAnswer: 'False' }
        ]
    },
    {
        id: 'l-u3-2',
        title: 'Task 2: Benefits of Learning an Instrument',
        instruction: 'Listen to a short report about the benefits of learning a musical instrument. Decide if the statements are True (T) or False (F).',
        transcript: 'Many people think learning a musical instrument is just a hobby, but it offers many benefits for the brain. Research shows that musicians often have better memories than non-musicians. The process of learning to read music and play an instrument stimulates the brain and improves cognitive skills. It also teaches discipline and patience, as mastering an instrument takes years of practice. Furthermore, playing music with others, in a band or orchestra, helps develop teamwork and communication skills. It can also be a great way to relieve stress and express your emotions. So, if you’re looking for a new skill to learn, consider picking up an instrument.',
        questions: [
            { id: 'l3q9', type: 'TF', question: 'Learning an instrument has benefits for the brain.', correctAnswer: 'True' },
            { id: 'l3q10', type: 'TF', question: 'Musicians usually have worse memories than non-musicians.', correctAnswer: 'False' },
            { id: 'l3q11', type: 'TF', question: 'Learning music requires discipline and patience.', correctAnswer: 'True' },
            { id: 'l3q12', type: 'TF', question: 'Playing music with others can improve teamwork skills.', correctAnswer: 'True' },
            { id: 'l3q13', type: 'TF', question: 'Learning an instrument is a quick and easy process.', correctAnswer: 'False' },
            { id: 'l3q14', type: 'TF', question: 'The report suggests that music is only a hobby with no real benefits.', correctAnswer: 'False' },
            { id: 'l3q15', type: 'TF', question: 'Playing music can help you relieve stress.', correctAnswer: 'True' },
            { id: 'l3q16', type: 'TF', question: 'The report discourages people from learning an instrument.', correctAnswer: 'False' }
        ]
    }
];
const WRITING_DATA_UNIT_3: WritingTask[] = [
    {
        id: 'w-u3-1', type: WritingTaskType.ORDER, title: 'Task 1: Ordering Activity',
        instruction: 'Reorder the sentences to form a complete paragraph about a band\'s success.',
        content: [
            'A. Their live performances were also full of energy, which attracted more fans.',
            'B. The band "The Echoes" became famous last year.',
            'C. As a result, they won the "Best New Artist" award.',
            'D. Their success was due to their unique sound and meaningful lyrics.',
            'E. First, they released a hit single that was very catchy.'
        ],
        modelAnswer: ['B', 'E', 'D', 'A', 'C']
    },
    {
        id: 'w-u3-2', type: WritingTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using the correct verb pattern (gerund or infinitive).',
        content: [
            { original: 'He wants to play the guitar.', rewrite: 'He is interested in playing the guitar.' },
            { original: 'She thinks she should learn the violin.', rewrite: 'She is considering learning the violin.' },
            { original: 'Going to the concert is a good idea.', rewrite: 'I suggest going to the concert.' },
            { original: 'He said he would call me.', rewrite: 'He promised to call me.' },
            { original: 'Please don\'t make so much noise.', rewrite: 'Would you mind not making so much noise?' },
            { original: 'The teacher said we must finish our project.', rewrite: 'The teacher made us finish our project.' },
            { original: 'I can\'t wait to see them live.', rewrite: 'I am looking forward to seeing them live.' },
            { original: 'It is not easy to compose a song.', rewrite: 'Composing a song is not easy.' }
        ]
    },
    {
        id: 'w-u3-3', type: WritingTaskType.PARAGRAPH, title: 'Task 3: Paragraph Writing',
        instruction: 'Write a 150-word paragraph on “The Role of Music in My Life.”',
        content: {
            prompt: 'Describe what kind of music you like and explain how it affects your mood and daily life.',
            guidelines: [
                'Introduce your favorite music genre.',
                'Explain why you like it (melody, lyrics, beat).',
                'Describe when you listen to music.',
                'Explain how music makes you feel (e.g., happy, relaxed, motivated).'
            ]
        },
        modelAnswer: 'Music plays an essential and wonderful role in my daily life. My favorite genre is pop music because it is often so energetic and optimistic. I love the catchy melodies and simple lyrics that are easy to sing along to. I usually listen to music when I am doing my homework or exercising. An upbeat song can motivate me to run faster or help me concentrate on my studies. When I feel stressed, listening to a slow, calming ballad can help me relax and forget my worries. Music is like a good friend that understands my feelings. It has the power to change my mood from sad to happy in just a few minutes. Without music, my life would definitely be much less colorful and enjoyable.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_3: SpeakingTask[] = [
    {
        id: 's-u3-1',
        title: 'Task 1: Your Favorite Music',
        instruction: 'Talk with the AI tutor about your favorite singer, band, or song.',
        suggestedPrompts: [
            "Who is your favorite singer or band?",
            "What genre of music do they play?",
            "Why do you like them?",
            "What is your favorite song by them?",
            "What are the lyrics about?",
            "How does their music make you feel?",
            "Have you ever been to their concert?",
            "Do you prefer listening to music alone or with friends?",
            "How do you discover new music?",
            "If you could ask your favorite artist one question, what would it be?"
        ],
        systemInstruction: 'You are an English tutor discussing favorite music with a student. Encourage them to describe the music and their feelings about it. Ask for details about genre, lyrics, and melody. Use questions like "What kind of music is it?" and "How does that song make you feel?". Provide positive feedback like "They sound really interesting!" or "That\'s a great choice."'
    },
    {
        id: 's-u3-2',
        title: 'Task 2: The Effect of Music',
        instruction: 'Discuss with the AI tutor how music can affect people’s moods and lives.',
        suggestedPrompts: [
            "Do you think music can change a person's mood? How?",
            "What kind of music do you listen to when you are happy?",
            "What about when you are sad or stressed?",
            "Do you think it's important for children to learn a musical instrument?",
            "Why do people go to live concerts?",
            "How has technology changed the way we listen to music?",
            "Do you think the lyrics or the melody of a song is more important?",
            "Can music bring people from different cultures together?",
            "What would the world be like without music?",
            "Should schools have more music classes? Why or why not?"
        ],
        systemInstruction: 'You are an English tutor discussing the role of music. Prompt the student to think abstractly and give opinions. Use phrases like "In your opinion...", "Why do you think that?", and "Can you give an example?". Encourage them to use vocabulary like "melody," "lyrics," "emotional," and "relaxing." Keep the conversation engaging.'
    }
];
const TEST_YOURSELF_DATA_UNIT_3: TestYourselfData = {
    vocabulary: [
        { id: 't3v1', part: 'Vocabulary', type: 'MCQ', question: 'The words of a song are called the ______. ', options: ['A. melody', 'B. rhythm', 'C. lyrics', 'D. beat'], correctAnswer: 'C. lyrics' },
        { id: 't3v2', part: 'Vocabulary', type: 'MCQ', question: 'A piano, guitar, or drum is a type of musical ______. ', options: ['A. genre', 'B. instrument', 'C. performance', 'D. passion'], correctAnswer: 'B. instrument' },
        { id: 't3v3', part: 'Vocabulary', type: 'MCQ', question: 'A song that is pleasing and easy to remember is described as ______. ', options: ['A. talented', 'B. emotional', 'C. live', 'D. catchy'], correctAnswer: 'D. catchy' },
        { id: 't3v4', part: 'Vocabulary', type: 'MCQ', question: 'The group of people watching a concert is the ______. ', options: ['A. band', 'B. audience', 'C. vocalist', 'D. composer'], correctAnswer: 'B. audience' },
        { id: 't3v5', part: 'Vocabulary', type: 'MCQ', question: 'A very successful and popular song is called a ______. ', options: ['A. hit', 'B. album', 'C. passion', 'D. genre'], correctAnswer: 'A. hit' }
    ],
    grammar: [
        { id: 't3g1', part: 'Grammar', type: 'MCQ', question: 'I can\'t stand ______ to that kind of music.', options: ['A. to listen', 'B. listening', 'C. listen', 'D. listened'], correctAnswer: 'B. listening' },
        { id: 't3g2', part: 'Grammar', type: 'MCQ', question: 'He agreed ______ us with the stage setup.', options: ['A. to help', 'B. helping', 'C. help', 'D. helped'], correctAnswer: 'A. to help' },
        { id: 't3g3', part: 'Grammar', type: 'MCQ', question: 'My dad made me ______ my room before I could go to the concert.', options: ['A. to clean', 'B. cleaning', 'C. clean', 'D. cleaned'], correctAnswer: 'C. clean' },
        { id: 't3g4', part: 'Grammar', type: 'MCQ', question: 'She is very keen on ______ new songs.', options: ['A. to write', 'B. writing', 'C. write', 'D. wrote'], correctAnswer: 'B. writing' },
        { id: 't3g5', part: 'Grammar', type: 'MCQ', question: 'We are planning ______ a band with our friends.', options: ['A. to form', 'B. forming', 'C. form', 'D. formed'], correctAnswer: 'A. to form' }
    ],
    listening: {
        transcript: 'Welcome to "Music Now". Today, we\'re talking about the rise of K-pop. K-pop, or Korean Pop, has become a global phenomenon. Groups like BTS and BLACKPINK are famous worldwide. What makes K-pop so special? It’s a combination of catchy melodies, amazing dance performances, and high-quality music videos. The artists, known as idols, train for years in singing, dancing, and acting before they debut. This dedication is clear in their performances. K-pop has created a huge global community of fans who connect with each other online and support their favorite artists. It shows how music can cross borders and bring people together.',
        questions: [
            { id: 't3l1', part: 'Listening', type: 'TF', question: 'K-pop is only popular in Korea.', correctAnswer: 'False' },
            { id: 't3l2', part: 'Listening', type: 'TF', question: 'K-pop artists do not train for very long.', correctAnswer: 'False' },
            { id: 't3l3', part: 'Listening', type: 'MCQ', question: 'What is NOT mentioned as a reason for K-pop\'s success?', options: ['A. Catchy melodies', 'B. Simple lyrics', 'C. Amazing dancing', 'D. High-quality videos'], correctAnswer: 'B. Simple lyrics' },
            { id: 't3l4', part: 'Listening', type: 'MCQ', question: 'What does the report say K-pop shows about music?', options: ['A. It is difficult to understand.', 'B. It is only for young people.', 'C. It can bring people together.', 'D. It is not as good as it used to be.'], correctAnswer: 'C. It can bring people together.' }
        ]
    },
    writing: [
        { id: 't3w1', part: 'Writing', type: 'REWRITE', question: 'He wants to learn how to play the drums. (He is interested...)', correctAnswer: 'He is interested in learning how to play the drums.' },
        { id: 't3w2', part: 'Writing', type: 'WRITE', question: 'Write 3-4 sentences about your favorite type of music and why you like it.' }
    ],
    closingMessage: '🎵 Fantastic! You’ve completed Test Yourself – Unit 3: Music. Keep listening, keep learning!'
};
// --- END OF UNIT 3 DATA ---

// --- START OF UNIT 4 DATA ---
const VOCABULARY_DATA_UNIT_4: VocabularyItem[] = [
    { word: 'volunteer', pronunciation: '/ˌvɑː.lənˈtɪr/', partOfSpeech: 'n./v.', definition: 'A person who does work without being paid for it, because they want to do it.', example: 'She works as a volunteer at the local animal shelter.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/volunteer.mp3' },
    { word: 'community', pronunciation: '/kəˈmjuː.nə.t̬i/', partOfSpeech: 'n.', definition: 'The people living in one particular area.', example: 'The new park will be a great benefit to the whole community.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/community.mp3' },
    { word: 'donate', pronunciation: '/ˈdoʊ.neɪt/', partOfSpeech: 'v.', definition: 'To give money or goods to help a person or organization.', example: 'We encourage people to donate old clothes and books to charity.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/donate.mp3' },
    { word: 'charity', pronunciation: '/ˈtʃer.ə.t̬i/', partOfSpeech: 'n.', definition: 'An organization that gives money, food, or help to those who need it.', example: 'The concert raised a lot of money for charity.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/charity.mp3' },
    { word: 'non-profit', pronunciation: '/ˌnɑːnˈprɑː.fɪt/', partOfSpeech: 'adj.', definition: 'Not established for the purpose of making a profit.', example: 'She works for a non-profit organization that helps homeless people.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/non_profit.mp3' },
    { word: 'disadvantaged', pronunciation: '/ˌdɪs.ədˈvæn.t̬ɪdʒd/', partOfSpeech: 'adj.', definition: 'Not having the things, such as money or education, that are considered necessary for a comfortable life.', example: 'The program provides free meals for disadvantaged children.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/disadvantaged.mp3' },
    { word: 'elderly', pronunciation: '/ˈel.dɚ.li/', partOfSpeech: 'adj.', definition: 'Polite word for old.', example: 'We visit an elderly couple in our neighborhood every weekend.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/elderly.mp3' },
    { word: 'orphanage', pronunciation: '/ˈɔːr.fən.ɪdʒ/', partOfSpeech: 'n.', definition: 'A home for children whose parents are dead or unable to care for them.', example: 'They volunteered to teach English at a local orphanage.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/orphanage.mp3' },
    { word: 'raise awareness', pronunciation: '/reɪz əˈwer.nəs/', partOfSpeech: 'v. phr.', definition: 'To make people more conscious of a particular issue or problem.', example: 'The campaign aims to raise awareness about mental health.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/raise_awareness.mp3' },
    { word: 'make a difference', pronunciation: '/meɪk ə ˈdɪf.ɚ.əns/', partOfSpeech: 'v. phr.', definition: 'To have a positive effect on a person or situation.', example: 'Even small acts of kindness can make a difference in someone\'s life.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/make_a_difference.mp3' },
    { word: 'contribute', pronunciation: '/kənˈtrɪb.juːt/', partOfSpeech: 'v.', definition: 'To give something, especially money or time, in order to help achieve something.', example: 'Everyone can contribute to making our community a better place.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/contribute.mp3' },
    { word: 'support', pronunciation: '/səˈpɔːrt/', partOfSpeech: 'v.', definition: 'To help or encourage someone or something.', example: 'It is important to support local businesses.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/support_v2.mp3' },
    { word: 'benefit', pronunciation: '/ˈben.ə.fɪt/', partOfSpeech: 'n./v.', definition: 'A helpful or good effect, or something intended to help.', example: 'The new library will benefit students of all ages.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/benefit.mp3' },
    { word: 'campaign', pronunciation: '/kæmˈpeɪn/', partOfSpeech: 'n.', definition: 'A planned group of activities that are intended to achieve a particular aim.', example: 'They launched a campaign to clean up the local river.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/campaign.mp3' },
    { word: 'local', pronunciation: '/ˈloʊ.kəl/', partOfSpeech: 'adj.', definition: 'Relating to a particular area, city, or town.', example: 'We should buy vegetables from local farmers.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/local.mp3' },
    { word: 'meaningful', pronunciation: '/ˈmiː.nɪŋ.fəl/', partOfSpeech: 'adj.', definition: 'Useful, serious, or important.', example: 'Volunteering is a very meaningful experience.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/meaningful.mp3' },
    { word: 'provide', pronunciation: '/prəˈvaɪd/', partOfSpeech: 'v.', definition: 'To give someone something that they need.', example: 'The organization provides shelter and food for the homeless.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/provide.mp3' },
    { word: 'participate', pronunciation: '/pɑːrˈtɪs.ə.peɪt/', partOfSpeech: 'v.', definition: 'To take part in or become involved in an activity.', example: 'Many students participated in the tree-planting event.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/participate.mp3' },
    { word: 'improve', pronunciation: '/ɪmˈpruːv/', partOfSpeech: 'v.', definition: 'To make something better.', example: 'We are working to improve the public transport system in our city.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/improve.mp3' },
    { word: 'global', pronunciation: '/ˈɡloʊ.bəl/', partOfSpeech: 'adj.', definition: 'Relating to the whole world.', example: 'Climate change is a global issue that requires international cooperation.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/global.mp3' }
];
const GRAMMAR_DATA_UNIT_4: GrammarTask[] = [
    { 
        id: 'g-u4-1', type: GrammarTaskType.MCQ, title: 'Task 1: Past Simple vs. Present Perfect', 
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.', 
        content: [
            { id: 'q1', question: 'They ______ a successful clean-up campaign last month.', options: ['A. have organized', 'B. organized', 'C. organize', 'D. were organizing'], correctAnswer: 'B. organized' },
            { id: 'q2', question: 'I ______ as a volunteer. I find it very rewarding.', options: ['A. have never worked', 'B. never worked', 'C. work never', 'D. worked never'], correctAnswer: 'A. have never worked' },
            { id: 'q3', question: '______ you ever ______ money to charity?', options: ['A. Did / donate', 'B. Have / donated', 'C. Do / donate', 'D. Were / donating'], correctAnswer: 'B. Have / donated' },
            { id: 'q4', question: 'She ______ for this non-profit organization since 2020.', options: ['A. worked', 'B. has worked', 'C. works', 'D. is working'], correctAnswer: 'B. has worked' },
            { id: 'q5', question: 'We ______ a lot of books to the local library yesterday.', options: ['A. have given', 'B. gave', 'C. give', 'D. were giving'], correctAnswer: 'B. gave' },
            { id: 'q6', question: 'He ______ to many countries to help disadvantaged children.', options: ['A. traveled', 'B. has traveled', 'C. travels', 'D. is traveling'], correctAnswer: 'B. has traveled' },
            { id: 'q7', question: 'They ______ the community center two years ago.', options: ['A. have built', 'B. build', 'C. are building', 'D. built'], correctAnswer: 'D. built' },
            { id: 'q8', question: 'I ______ that film about volunteering yet.', options: ['A. didn\'t see', 'B. haven\'t seen', 'C. don\'t see', 'D. am not seeing'], correctAnswer: 'B. haven\'t seen' },
            { id: 'q9', question: 'When ______ you ______ the volunteer club?', options: ['A. have / joined', 'B. do / join', 'C. did / join', 'D. were / joining'], correctAnswer: 'C. did / join' },
            { id: 'q10', question: 'Our school ______ thousands of dollars for charity so far this year.', options: ['A. raised', 'B. has raised', 'C. raises', 'D. is raising'], correctAnswer: 'B. has raised' }
        ]
    },
    { 
        id: 'g-u4-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Sentence Completion', 
        instruction: 'Complete the sentences with the correct form of the verb in brackets (Past Simple or Present Perfect).', 
        content: [
            { id: 's1', original: 'I (not see) ______ him since last week.', correctAnswer: 'haven\'t seen' },
            { id: 's2', original: 'She (start) ______ her volunteer work in 2019.', correctAnswer: 'started' },
            { id: 's3', original: 'They (just finish) ______ painting the mural in the community center.', correctAnswer: 'have just finished' },
            { id: 's4', original: 'We (visit) ______ the elderly at the nursing home last Christmas.', correctAnswer: 'visited' },
            { id: 's5', original: 'He (already collect) ______ over 100 used books for the project.', correctAnswer: 'has already collected' },
            { id: 's6', original: '______ you (eat) lunch yet?', correctAnswer: 'Have you eaten' },
            { id: 's7', original: 'My brother (donate) ______ blood three times in his life.', correctAnswer: 'has donated' },
            { id: 's8', original: 'I (lose) ______ my wallet yesterday on the bus.', correctAnswer: 'lost' },
            { id: 's9', original: 'They (live) ______ in this community for ten years.', correctAnswer: 'have lived' },
            { id: 's10', original: 'What ______ you (do) last weekend?', correctAnswer: 'did you do' }
        ]
    },
     {
        id: 'g-u4-3',
        type: GrammarTaskType.MCQ,
        title: 'Task 3: AI Quiz - Past Simple vs. Present Perfect',
        instruction: 'Test your knowledge of the Past Simple and Present Perfect tenses with this AI-generated quiz.',
        content: [],
        promptTopic: "Past Simple vs. Present Perfect tense",
        explanation: "Use the <b>Past Simple</b> for finished actions in the past, often with a specific time (e.g., 'yesterday', 'last year'). Use the <b>Present Perfect</b> for actions that have a connection to the present, happened at an unspecified time in the past, or started in the past and continue to the present (often with 'for' or 'since')."
    }
];
const READING_DATA_UNIT_4: ReadingTask[] = [
    { 
        id: 'r-u4-1', title: 'A Community Garden Project', 
        passage: 'Last year, a group of residents in our town decided to turn a piece of unused land into a community garden. At first, it was just a messy area with a lot of rubbish. The volunteers, young and old, worked together every weekend. They have cleaned the land, prepared the soil, and planted vegetables and flowers. Now, it is a beautiful green space for everyone to enjoy. The garden provides fresh, organic vegetables for many families. It has also become a place where neighbors meet, talk, and build stronger relationships. This project has shown how a simple idea can bring a community together and make a real difference.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What was the piece of land like before the project?', options: ['A. A beautiful park', 'B. A messy area with rubbish', 'C. A playground for children', 'D. A car park'], correctAnswer: 'B. A messy area with rubbish' },
            { id: 'q2', type: 'MCQ', question: 'What does the garden provide for families?', options: ['A. Money', 'B. Old clothes', 'C. Fresh vegetables', 'D. Entertainment'], correctAnswer: 'C. Fresh vegetables' },
            { id: 'q3', type: 'MCQ', question: 'The project has helped neighbors to ______.', options: ['A. argue with each other', 'B. move to another town', 'C. build stronger relationships', 'D. work less'], correctAnswer: 'C. build stronger relationships' },
            { id: 'q4', type: 'MCQ', question: 'What is the main message of the passage?', options: ['A. Gardening is difficult work.', 'B. Young people don\'t like volunteering.', 'C. Community projects can have a positive impact.', 'D. It is important to have a lot of land.'], correctAnswer: 'C. Community projects can have a positive impact.' },
            { id: 'q5', type: 'TF', question: 'Only old people worked on the garden project.', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'The volunteers started the project two years ago.', correctAnswer: 'False' },
            { id: 'q7', type: 'TF', question: 'The garden is now a beautiful green space.', correctAnswer: 'True' },
            { id: 'q8', type: 'TF', question: 'The project made the community weaker.', correctAnswer: 'False' }
        ]
    },
    { 
        id: 'r-u4-2', title: 'Why Volunteering Matters', 
        passage: 'Have you ever thought about volunteering? Many people volunteer to give back to their community, but the benefits are not just for others. Volunteering can also have a huge positive impact on your own life. When you volunteer, you have the chance to meet new people and make friends. It can also help you develop important life skills, such as teamwork, communication, and problem-solving. For young people, volunteering can be a great way to gain work experience and explore different career paths. Moreover, helping others can improve your mood and make you feel happier and more fulfilled. Whether it’s coaching a local sports team, helping at an animal shelter, or cleaning up a park, volunteering is a meaningful way to contribute to society and grow as a person.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'According to the passage, who benefits from volunteering?', options: ['A. Only the community', 'B. Only the volunteer', 'C. Both the community and the volunteer', 'D. Neither the community nor the volunteer'], correctAnswer: 'C. Both the community and the volunteer' },
            { id: 'r-u4-2-q2', type: 'MCQ', question: 'What is a benefit of volunteering for young people?', options: ['A. Earning a high salary', 'B. Having more free time', 'C. Gaining work experience', 'D. Avoiding school'], correctAnswer: 'C. Gaining work experience' },
            { id: 'q3', type: 'MCQ', question: 'The word "fulfilled" in the passage is closest in meaning to:', options: ['A. tired', 'B. busy', 'C. satisfied', 'D. worried'], correctAnswer: 'C. satisfied' },
            { id: 'q4', type: 'MCQ', question: 'Which is NOT mentioned as a skill you can develop through volunteering?', options: ['A. Teamwork', 'B. Communication', 'C. Cooking', 'D. Problem-solving'], correctAnswer: 'C. Cooking' },
            { id: 'q5', type: 'TF', question: 'Volunteering is only about helping animals.', correctAnswer: 'False' },
            { id: 'q6', type: 'TF', question: 'Volunteering can help you meet new people.', correctAnswer: 'True' },
            { id: 'q7', type: 'TF', question: 'Helping others can make you feel happier.', correctAnswer: 'True' },
            { id: 'q8', type: 'TF', question: 'The passage suggests that volunteering is a waste of time.', correctAnswer: 'False' }
        ]
    }
];
const LISTENING_DATA_UNIT_4: ListeningTask[] = [
    {
        id: 'l-u4-1',
        title: 'Task 1: A Fundraising Event',
        instruction: 'Listen to a conversation about a fundraising event. Then, decide if the statements are True (T) or False (F).',
        transcript: 'Anna: Hi Tom! How was the bake sale on Saturday? \nTom: It was a great success, Anna! We have raised over five million dong for the local orphanage. \nAnna: Wow, that’s amazing! I’m sorry I couldn’t come. I had to visit my grandparents. \nTom: That’s okay. Many people from our community came and supported us. They bought cakes and also donated money. \nAnna: That’s so generous of them. Who organized the event? \nTom: It was organized by our school’s volunteer club. We have planned it for over a month. \nAnna: You all have done a fantastic job. What are you going to do with the money? \nTom: We are going to buy new books and school supplies for the children at the orphanage. We will visit them next weekend.',
        questions: [
            { id: 'l4q1', type: 'TF', question: 'The event was a car wash.', correctAnswer: 'False' },
            { id: 'l4q2', type: 'TF', question: 'They have raised more than five million dong.', correctAnswer: 'True' },
            { id: 'l4q3', type: 'TF', question: 'Anna participated in the event.', correctAnswer: 'False' },
            { id: 'l4q4', type: 'TF', question: 'The money will be used to buy books and school supplies.', correctAnswer: 'True' },
            { id: 'l4q5', type: 'TF', question: 'The event was organized by the city council.', correctAnswer: 'False' },
            { id: 'l4q6', type: 'TF', question: 'The planning for the event took more than a month.', correctAnswer: 'True' },
            { id: 'l4q7', type: 'TF', question: 'Tom felt the community was not supportive.', correctAnswer: 'False' },
            { id: 'l4q8', type: 'TF', question: 'The volunteer club will visit the orphanage next weekend.', correctAnswer: 'True' }
        ]
    },
    {
        id: 'l-u4-2',
        title: 'Task 2: Different Ways to Volunteer',
        instruction: 'Listen to a short talk about different ways to volunteer. Then, choose the correct answer (A, B, C, or D).',
        transcript: 'There are many ways to volunteer and contribute to your community. If you love animals, you can spend time at a local animal shelter. You can help walk dogs, clean cages, or play with the animals. If you are passionate about the environment, you can join a group that plants trees or cleans up local parks and rivers. For those who enjoy working with people, visiting a nursing home for the elderly is a wonderful option. You can read to them, play games, or simply listen to their stories. Another meaningful activity is tutoring younger students who need help with their schoolwork. No matter what your interests are, there is a volunteer opportunity out there for you. Every little bit of help makes a difference.',
        questions: [
            { id: 'l4q9', type: 'MCQ', question: 'What can you do at an animal shelter?', options: ['A. Plant trees', 'B. Tutor students', 'C. Walk dogs', 'D. Visit the elderly'], correctAnswer: 'C. Walk dogs' },
            { id: 'l4q10', type: 'MCQ', question: 'What is a good volunteer activity for someone who cares about the environment?', options: ['A. Working at a hospital', 'B. Planting trees', 'C. Coaching a sports team', 'D. Donating money'], correctAnswer: 'B. Planting trees' },
            { id: 'l4q11', type: 'MCQ', question: 'What can you do when visiting a nursing home?', options: ['A. Clean cages', 'B. Build houses', 'C. Cook meals for the whole facility', 'D. Read to the elderly'], correctAnswer: 'D. Read to the elderly' },
            { id: 'l4q12', type: 'MCQ', question: 'What is the main message of the talk?', options: ['A. Volunteering is only for young people.', 'B. There is only one way to volunteer.', 'C. There are many different volunteer opportunities to suit everyone.', 'D. Volunteering is not very important.'], correctAnswer: 'C. There are many different volunteer opportunities to suit everyone.' }
        ]
    }
];
const WRITING_DATA_UNIT_4: WritingTask[] = [
    {
        id: 'w-u4-1', type: WritingTaskType.ORDER, title: 'Task 1: Ordering Activity',
        instruction: 'Reorder the sentences to form a complete paragraph about a volunteer experience.',
        content: [
            'A. We spent the day cleaning up the park and planting new trees.',
            'B. Last weekend, my friends and I joined a community clean-up event.',
            'C. Although we were tired, we felt very happy and proud of our work.',
            'D. By the end of the day, the park looked much cleaner and greener.',
            'E. Many local residents also participated, which was great to see.'
        ],
        modelAnswer: ['B', 'A', 'E', 'D', 'C']
    },
    {
        id: 'w-u4-2', type: WritingTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using the Present Perfect or Past Simple tense.',
        content: [
            { original: 'I started volunteering here two years ago. (I have...)', rewrite: 'I have volunteered here for two years.' },
            { original: 'This is the first time she has visited an orphanage. (She has never...)', rewrite: 'She has never visited an orphanage before.' },
            { original: 'We went to the fundraising concert last night.', rewrite: 'We saw a great show at the fundraising concert last night.' },
            { original: 'He has not finished the community project yet. (He started...)', rewrite: 'He started the community project but hasn\'t finished.' },
            { original: 'They collected warm clothes for the homeless yesterday.', rewrite: 'Yesterday, they collected warm clothes for the homeless.' },
            { original: 'I have already read this book about charity. (I read...)', rewrite: 'I read this book about charity last week.' }
        ]
    },
    {
        id: 'w-u4-3', type: WritingTaskType.PARAGRAPH, title: 'Task 3: Paragraph Writing',
        instruction: 'Write a 150-word paragraph about a volunteer activity you would like to join.',
        content: {
            prompt: 'Describe a volunteer activity you are interested in and explain why you want to participate in it.',
            guidelines: [
                'Introduce the volunteer activity (e.g., teaching children, helping the elderly, protecting the environment).',
                'Explain what you would do in that activity.',
                'Give reasons why you are interested in it.',
                'Conclude with what you hope to achieve or learn.'
            ]
        },
        modelAnswer: 'A volunteer activity I would love to join is a program that teaches English to disadvantaged children in my community. In this program, I would help organize fun and interactive lessons to make learning English enjoyable for them. I could read stories, play educational games, and help them practice their speaking skills. I am interested in this activity because I believe education is very important and can open up many opportunities for children in the future. I have been lucky to have a good education, and I want to share my knowledge to help others. By participating, I hope to not only improve the children\'s English but also to become their friend and inspire them to dream big. I think this experience would be very meaningful and would help me become a more compassionate person.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_4: SpeakingTask[] = [
    {
        id: 's-u4-1',
        title: 'Task 1: Volunteering Experiences',
        instruction: 'Talk with the AI tutor about a time you volunteered or an activity you would like to do.',
        suggestedPrompts: [
            "Have you ever done any volunteer work?",
            "If yes, what did you do?",
            "How did you feel after volunteering?",
            "If no, what kind of volunteer work would you like to do?",
            "Why are you interested in that activity?",
            "What skills do you think you can learn from volunteering?",
            "Do you think students should be required to do volunteer work?",
            "What is the most important community problem to solve in your opinion?",
            "How can we encourage more young people to volunteer?",
            "What does 'making a difference' mean to you?"
        ],
        systemInstruction: 'You are an English tutor discussing volunteering. Encourage the student to use the Past Simple to talk about past experiences and would like to for future desires. Ask follow-up questions like "How did that make you feel?" or "What would you do to help?". Use vocabulary related to community service. Provide encouraging feedback.'
    },
    {
        id: 's-u4-2',
        title: 'Task 2: Ideas for a Community Project',
        instruction: 'Imagine your class wants to start a community project. Discuss your ideas with the AI tutor.',
        suggestedPrompts: [
            "If our class started a community project, what should we do?",
            "Should we help the environment, animals, or people?",
            "What is a simple project we could start at our school?",
            "How could we raise money for our project?",
            "What are the benefits of a 'clean-up day' in our neighborhood?",
            "How could we help elderly people in our community?",
            "What is a good way to use social media to support our project?",
            "Who should we ask for help or support?",
            "How can we make sure our project is successful?",
            "What would be a good name for our project?"
        ],
        systemInstruction: 'You are an English tutor brainstorming ideas for a community project. Help the student develop their ideas by asking questions and offering suggestions. Use phrases like "That\'s a great idea, how could we do that?" or "What would be the first step?". Encourage the use of vocabulary like "donate," "raise awareness," and "campaign."'
    }
];
const TEST_YOURSELF_DATA_UNIT_4: TestYourselfData = {
    vocabulary: [
        { id: 't4v1', part: 'Vocabulary', type: 'MCQ', question: 'A person who does work without being paid for it is a ______. ', options: ['A. professional', 'B. worker', 'C. volunteer', 'D. manager'], correctAnswer: 'C. volunteer' },
        { id: 't4v2', part: 'Vocabulary', type: 'MCQ', question: 'We ______ old clothes and books to help those in need.', options: ['A. sell', 'B. buy', 'C. donate', 'D. keep'], correctAnswer: 'C. donate' },
        { id: 't4v3', part: 'Vocabulary', type: 'MCQ', question: 'A home for children whose parents have passed away is an ______. ', options: ['A. hospital', 'B. school', 'C. orphanage', 'D. community center'], correctAnswer: 'C. orphanage' },
        { id: 't4v4', part: 'Vocabulary', type: 'MCQ', question: 'Volunteering is a very ______ experience; it makes you feel like you are doing something important.', options: ['A. boring', 'B. difficult', 'C. expensive', 'D. meaningful'], correctAnswer: 'D. meaningful' },
        { id: 't4v5', part: 'Vocabulary', type: 'MCQ', question: 'The project aims to help ______ children from poor families.', options: ['A. wealthy', 'B. talented', 'C. disadvantaged', 'D. active'], correctAnswer: 'C. disadvantaged' }
    ],
    grammar: [
        { id: 't4g1', part: 'Grammar', type: 'MCQ', question: 'I ______ to the new community center. It\'s really nice.', options: ['A. have already been', 'B. went already', 'C. already was', 'D. have went already'], correctAnswer: 'A. have already been' },
        { id: 't4g2', part: 'Grammar', type: 'MCQ', question: 'They ______ a charity concert last year to raise money.', options: ['A. hold', 'B. have held', 'C. held', 'D. are holding'], correctAnswer: 'C. held' },
        { id: 't4g3', part: 'Grammar', type: 'MCQ', question: '______ you ever ______ in a volunteer project?', options: ['A. Did / participate', 'B. Have / participated', 'C. Do / participate', 'D. Are / participating'], correctAnswer: 'B. Have / participated' },
        { id: 't4g4', part: 'Grammar', type: 'MCQ', question: 'She ______ for that non-profit organization for five years.', options: ['A. worked', 'B. works', 'C. has worked', 'D. is working'], correctAnswer: 'C. has worked' },
        { id: 't4g5', part: 'Grammar', type: 'MCQ', question: 'We ______ our volunteer application form yesterday.', options: ['A. have submitted', 'B. submit', 'C. submitted', 'D. are submitting'], correctAnswer: 'C. submitted' }
    ],
    listening: {
        transcript: 'Last summer, I decided to do something different. I have never done any volunteer work before, so I joined a program to help build houses for poor families in a rural area. I went there with a group of other students. We worked for two weeks. The work was hard, but it was the most meaningful experience I have ever had. We learned how to build walls and paint. Seeing the happy faces of the families when they received their new homes was the best reward. I have made many new friends and I have learned so much about life. I will definitely do it again.',
        questions: [
            { id: 't4l1', part: 'Listening', type: 'TF', question: 'The speaker had volunteered many times before last summer.', correctAnswer: 'False' },
            { id: 't4l2', part: 'Listening', type: 'TF', question: 'The speaker thought the work was easy.', correctAnswer: 'False' },
            { id: 't4l3', part: 'Listening', type: 'MCQ', question: 'What did the speaker do?', options: ['A. Taught children', 'B. Cleaned up a beach', 'C. Built houses', 'D. Worked in a hospital'], correctAnswer: 'C. Built houses' },
            { id: 't4l4', part: 'Listening', type: 'MCQ', question: 'What was the best reward for the speaker?', options: ['A. Receiving money', 'B. Seeing the happy families', 'C. Learning new skills', 'D. Making new friends'], correctAnswer: 'B. Seeing the happy families' }
        ]
    },
    writing: [
        { id: 't4w1', part: 'Writing', type: 'REWRITE', question: 'I started this project last month. (I have...)', correctAnswer: 'I have worked on this project since last month.' },
        { id: 't4w2', part: 'Writing', type: 'WRITE', question: 'Write 3-4 sentences about a volunteer activity you have done or would like to do.' }
    ],
    closingMessage: '🌟 Well done! You’ve completed Test Yourself – Unit 4: For a Better Community. Your efforts to learn and grow can make a real difference!'
};
// --- END OF UNIT 4 DATA ---

// --- START OF UNIT 5 DATA ---
const VOCABULARY_DATA_UNIT_5: VocabularyItem[] = [
    { word: 'invention', pronunciation: '/ɪnˈven.ʃən/', partOfSpeech: 'n.', definition: 'Something that has been designed or created for the first time.', example: 'The internet is one of the most important inventions of our time.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/invention.mp3' },
    { word: 'discover', pronunciation: '/dɪˈskʌv.ɚ/', partOfSpeech: 'v.', definition: 'To find information, a place, or an object, especially for the first time.', example: 'Scientists have discovered a new planet in a distant galaxy.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/discover.mp3' },
    { word: 'patent', pronunciation: '/ˈpæt.ənt/', partOfSpeech: 'n.', definition: 'The official legal right to make or sell an invention for a particular number of years.', example: 'The inventor applied for a patent for his new device.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/patent.mp3' },
    { word: 'innovation', pronunciation: '/ˌɪn.əˈveɪ.ʃən/', partOfSpeech: 'n.', definition: 'A new idea, method, or invention.', example: 'The company is known for its constant innovation in technology.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/innovation.mp3' },
    { word: 'device', pronunciation: '/dɪˈvaɪs/', partOfSpeech: 'n.', definition: 'An object or machine that has been invented for a particular purpose.', example: 'A smartphone is a versatile device that can be used for many things.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/device.mp3' },
    { word: 'portable', pronunciation: '/ˈpɔːr.t̬ə.bəl/', partOfSpeech: 'adj.', definition: 'Light and small enough to be easily carried or moved.', example: 'I bought a portable charger for my phone.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/portable.mp3' },
    { word: 'benefit', pronunciation: '/ˈben.ə.fɪt/', partOfSpeech: 'n.', definition: 'A helpful or good effect.', example: 'One of the benefits of this invention is that it saves time.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/benefit_v2.mp3' },
    { word: 'drawback', pronunciation: '/ˈdrɑː.bæk/', partOfSpeech: 'n.', definition: 'A disadvantage or the negative part of a situation.', example: 'The main drawback of this device is its short battery life.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/drawback.mp3' },
    { word: 'versatile', pronunciation: '/ˈvɝː.sə.t̬əl/', partOfSpeech: 'adj.', definition: 'Able to change easily from one activity to another or able to be used for many different purposes.', example: 'The Swiss Army knife is a very versatile tool.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/versatile.mp3' },
    { word: 'economical', pronunciation: '/ˌiː.kəˈnɑː.mɪ.kəl/', partOfSpeech: 'adj.', definition: 'Not using a lot of fuel, money, etc.', example: 'Electric cars are more economical to run than gasoline cars.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/economical.mp3' },
    { word: 'digital', pronunciation: '/ˈdɪdʒ.ə.t̬əl/', partOfSpeech: 'adj.', definition: 'Using a system of receiving and sending information as a series of the numbers one and zero.', example: 'We are living in a digital age where information is easily accessible.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/digital.mp3' },
    { word: 'automatic', pronunciation: '/ˌɑː.t̬əˈmæt̬.ɪk/', partOfSpeech: 'adj.', definition: 'Done or happening without conscious thought or intention.', example: 'Modern washing machines are fully automatic.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/automatic.mp3' },
    { word: 'inspire', pronunciation: '/ɪnˈspaɪr/', partOfSpeech: 'v.', definition: 'To make someone feel that they want to do something and can do it.', example: 'Nature has inspired many great inventions.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/inspire_v2.mp3' },
    { word: 'research', pronunciation: '/ˈriː.sɝːtʃ/', partOfSpeech: 'n.', definition: 'A detailed study of a subject, especially in order to discover new information.', example: 'Scientists are conducting research into renewable energy sources.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/research.mp3' },
    { word: 'experiment', pronunciation: '/ɪkˈsper.ə.mənt/', partOfSpeech: 'n.', definition: 'A test done in order to learn something or to discover if something works or is true.', example: 'They carried out an experiment to test their theory.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/experiment.mp3' },
    { word: 'breakthrough', pronunciation: '/ˈbreɪk.θruː/', partOfSpeech: 'n.', definition: 'An important discovery or event that helps to improve a situation or provide an answer to a problem.', example: 'The discovery of penicillin was a major breakthrough in medicine.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/breakthrough.mp3' },
    { word: 'gadget', pronunciation: '/ˈɡædʒ.ət/', partOfSpeech: 'n.', definition: 'A small device or machine with a particular purpose.', example: 'He loves buying new gadgets for his kitchen.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/gadget.mp3' },
    { word: 'revolutionize', pronunciation: '/ˌrev.əˈluː.ʃən.aɪz/', partOfSpeech: 'v.', definition: 'To completely change something so that it is much better.', example: 'The invention of the smartphone has revolutionized the way we communicate.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/revolutionize.mp3' },
    { word: 'application', pronunciation: '/ˌæp.ləˈkeɪ.ʃən/', partOfSpeech: 'n.', definition: 'A computer program that is designed for a particular purpose.', example: 'There are many useful applications you can download for your phone.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/application.mp3' },
    { word: 'prototype', pronunciation: '/ˈproʊ.t̬ə.taɪp/', partOfSpeech: 'n.', definition: 'The first example of something, such as a machine or other industrial product, from which all later forms are developed.', example: 'The team has built a working prototype of their new electric car.', audioUrl: 'https://storage.googleapis.com/maker-media-project-2/audios/prototype.mp3' }
];
const GRAMMAR_DATA_UNIT_5: GrammarTask[] = [
    { 
        id: 'g-u5-1', type: GrammarTaskType.MCQ, title: 'Task 1: Present Perfect & Passive Voice', 
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.', 
        content: [
            { id: 'q1', question: 'The first smartphone ______ by IBM in 1992.', options: ['A. was invented', 'B. has been invented', 'C. invented', 'D. is invented'], correctAnswer: 'A. was invented' },
            { id: 'q2', question: 'Scientists ______ a cure for the disease yet.', options: ['A. didn\'t find', 'B. haven\'t found', 'C. aren\'t finding', 'D. don\'t find'], correctAnswer: 'B. haven\'t found' },
            { id: 'q3', question: 'This application ______ by millions of people worldwide.', options: ['A. is used', 'B. has used', 'C. used', 'D. was using'], correctAnswer: 'A. is used' },
            { id: 'q4', question: 'My computer ______ since this morning. I can\'t use it.', options: ['A. has been broken', 'B. was broken', 'C. broke', 'D. breaks'], correctAnswer: 'A. has been broken' },
            { id: 'q5', question: 'The results of the experiment ______ next week.', options: ['A. will announce', 'B. are announced', 'C. will be announced', 'D. have been announced'], correctAnswer: 'C. will be announced' },
            { id: 'q6', question: 'He ______ his new invention at the conference last month.', options: ['A. has presented', 'B. was presented', 'C. presented', 'D. is presented'], correctAnswer: 'C. presented' },
            { id: 'q7', question: 'The patent for the new technology ______ yet.', options: ['A. hasn\'t been granted', 'B. wasn\'t granted', 'C. didn\'t grant', 'D. isn\'t granted'], correctAnswer: 'A. hasn\'t been granted' },
            { id: 'q8', question: 'Who ______ the theory of relativity?', options: ['A. was developed', 'B. has been developed', 'C. developed', 'D. is developed'], correctAnswer: 'C. developed' },
            { id: 'q9', question: 'Prototypes ______ to test new ideas before mass production.', options: ['A. are built', 'B. have built', 'C. built', 'D. build'], correctAnswer: 'A. are built' },
            { id: 'q10', question: 'The way we communicate ______ by the invention of the internet.', options: ['A. revolutionized', 'B. has been revolutionized', 'C. was revolutionizing', 'D. is revolutionized'], correctAnswer: 'B. has been revolutionized' }
        ]
    },
    { 
        id: 'g-u5-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Active to Passive', 
        instruction: 'Rewrite the sentences in the passive voice.', 
        content: [
            { id: 's1', original: 'Alexander Graham Bell invented the telephone in 1876.', correctAnswer: 'The telephone was invented by Alexander Graham Bell in 1876.' },
            { id: 's2', original: 'Millions of people use this application every day.', correctAnswer: 'This application is used by millions of people every day.' },
            { id: 's3', original: 'The company will release the new gadget next year.', correctAnswer: 'The new gadget will be released by the company next year.' },
            { id: 's4', original: 'Scientists have made a major breakthrough in AI.', correctAnswer: 'A major breakthrough in AI has been made by scientists.' },
            { id: 's5', original: 'Someone has stolen my portable charger.', correctAnswer: 'My portable charger has been stolen.' }
        ]
    },
    {
        id: 'g-u5-3',
        type: GrammarTaskType.MCQ,
        title: 'Task 3: AI Quiz - Passive Voice',
        instruction: 'Test your knowledge of the passive voice with this AI-generated quiz.',
        content: [],
        promptTopic: "The Passive Voice (e.g., is made, was invented, will be built, has been seen)",
        explanation: "The <b>passive voice</b> is used when the focus is on the action, not the person or thing doing the action. It's formed with the verb <b>to be + past participle</b> (e.g., 'The car <i>was repaired</i>'). The 'doer' of the action can be added with 'by' (e.g., '...by the mechanic') or omitted."
    }
];
const READING_DATA_UNIT_5: ReadingTask[] = [
    {
        id: 'r-u5-1',
        title: 'The Invention of the Printing Press',
        passage: 'Before the 15th century, books were rare and expensive because they had to be copied by hand. This process was slow and laborious, meaning only the wealthy could afford them. Everything changed with Johannes Gutenberg’s invention of the printing press around 1440. His machine used movable type, which were individual metal letters that could be arranged to form words and sentences. This innovation made it possible to produce books quickly and cheaply. The impact was enormous. For the first time, knowledge and ideas could be shared with a mass audience. The printing press fueled the Renaissance, the Reformation, and the Age of Enlightenment by making literature and scientific discoveries accessible to ordinary people. It is considered one of the most important inventions in human history.',
        questions: [
            { id: 'q1', type: 'MCQ', question: 'Why were books expensive before the printing press?', options: ['A. They were written in a difficult language.', 'B. They were very large and heavy.', 'C. They had to be copied by hand.', 'D. There was no paper.'], correctAnswer: 'C. They had to be copied by hand.' },
            { id: 'q2', type: 'MCQ', question: 'What was the key innovation of Gutenberg\'s printing press?', options: ['A. It used a special kind of paper.', 'B. It used movable metal type.', 'C. It was very small and portable.', 'D. It could print in color.'], correctAnswer: 'B. It used movable metal type.' },
            { id: 'q3', type: 'MCQ', question: 'What was the main benefit of the printing press?', options: ['A. It made books more beautiful.', 'B. It made books cheaper and faster to produce.', 'C. It made the inventor very wealthy.', 'D. It used less ink than writing by hand.'], correctAnswer: 'B. It made books cheaper and faster to produce.' },
            { id: 'q4', type: 'TF', question: 'The printing press made knowledge accessible to more people.', correctAnswer: 'True' },
            { id: 'q5', type: 'TF', question: 'Johannes Gutenberg invented the printing press in the 20th century.', correctAnswer: 'False' },
        ]
    },
    {
        id: 'r-u5-2',
        title: 'Smartphones: Benefits and Drawbacks',
        passage: 'The smartphone has revolutionized the way we live and communicate. This versatile device allows us to make calls, send messages, browse the internet, take photos, and use countless applications. One of the main benefits is convenience. We have instant access to information and entertainment right in our pockets. However, smartphones also have significant drawbacks. They can be very distracting, leading to decreased productivity and less face-to-face interaction. Overuse of smartphones has also been linked to health problems, such as eye strain and poor sleep. Another concern is privacy, as our devices collect a large amount of personal data. While the smartphone is an incredible invention, it is important to use it mindfully and be aware of its potential negative effects.',
        questions: [
            { id: 'q1', type: 'MCQ', question: 'Which word is used to describe a smartphone\'s ability to do many different things?', options: ['A. economical', 'B. portable', 'C. versatile', 'D. digital'], correctAnswer: 'C. versatile' },
            { id: 'q2', type: 'MCQ', question: 'What is mentioned as a major benefit of smartphones?', options: ['A. They are very cheap.', 'B. They improve your sleep.', 'C. They offer convenience and access to information.', 'D. They protect your personal data.'], correctAnswer: 'C. They offer convenience and access to information.' },
            { id: 'q3', type: 'MCQ', question: 'What is one of the drawbacks mentioned in the passage?', options: ['A. They have very good battery life.', 'B. They encourage face-to-face communication.', 'C. They can be distracting.', 'D. They are difficult to use.'], correctAnswer: 'C. They can be distracting.' },
            { id: 'q4', type: 'TF', question: 'The passage suggests that smartphones have no negative effects.', correctAnswer: 'False' },
            { id: 'q5', type: 'TF', question: 'Using a smartphone too much can affect your health.', correctAnswer: 'True' },
        ]
    }
];
const LISTENING_DATA_UNIT_5: ListeningTask[] = [
    {
        id: 'l-u5-1',
        title: 'Task 1: A New Gadget',
        instruction: 'Listen to a conversation between two friends, Leo and Maya, about a new gadget. Then, choose the correct answer.',
        transcript: 'Maya: Hey Leo, what’s that on your wrist? It looks cool. \nLeo: Oh, this? It’s my new smartwatch. It was a birthday present. \nMaya: A smartwatch? What can it do? \nLeo: A lot of things! It’s connected to my phone. It shows me notifications, so I don’t have to check my phone all the time. It also tracks my steps and my heart rate. \nMaya: That’s really useful. Is it easy to use? \nLeo: Yes, very intuitive. The main drawback is that the battery only lasts for about two days, so I have to charge it often. \nMaya: I see. But it sounds like a great invention. It’s amazing how much technology can be packed into such a small device.',
        questions: [
            { id: 'l5q1', type: 'MCQ', question: 'What gadget is Leo wearing?', options: ['A. A new phone', 'B. A fitness tracker', 'C. A smartwatch', 'D. A portable charger'], correctAnswer: 'C. A smartwatch' },
            { id: 'l5q2', type: 'MCQ', question: 'What is one benefit of the smartwatch that Leo mentions?', options: ['A. It can make coffee.', 'B. It shows him notifications from his phone.', 'C. It has a very long battery life.', 'D. It is very cheap.'], correctAnswer: 'B. It shows him notifications from his phone.' },
            { id: 'l5q3', type: 'MCQ', question: 'What is the main drawback of the device?', options: ['A. It is too big.', 'B. It is difficult to use.', 'C. It doesn\'t track steps.', 'D. The battery life is short.'], correctAnswer: 'D. The battery life is short.' },
            { id: 'l5q4', type: 'TF', question: 'Leo bought the smartwatch himself.', correctAnswer: 'False' },
        ]
    },
    {
        id: 'l-u5-2',
        title: 'Task 2: 3D Printing',
        instruction: 'Listen to a short report about 3D printing and decide if the statements are True (T) or False (F).',
        transcript: '3D printing is an innovation that is changing many industries. Unlike traditional manufacturing, which cuts material away, 3D printing builds an object layer by layer from a digital design. This technology has many applications. In medicine, doctors have printed custom implants and even models of organs to practice surgery. In engineering, prototypes of new products can be made quickly and cheaply. Some people even use 3D printers at home to create toys, tools, and art. While the technology is still developing, it has the potential to revolutionize the way we make and buy products in the future.',
        questions: [
            { id: 'l5q5', type: 'TF', question: '3D printing works by cutting material away.', correctAnswer: 'False' },
            { id: 'l5q6', type: 'TF', question: '3D printing can be used to create medical implants.', correctAnswer: 'True' },
            { id: 'l5q7', type: 'TF', question: 'Making prototypes with 3D printers is slow and expensive.', correctAnswer: 'False' },
            { id: 'l5q8', type: 'TF', question: '3D printing can only be used in large factories.', correctAnswer: 'False' },
        ]
    }
];
const WRITING_DATA_UNIT_5: WritingTask[] = [
    {
        id: 'w-u5-1', type: WritingTaskType.ORDER, title: 'Task 1: Ordering Activity',
        instruction: 'Reorder the sentences to form a paragraph about the invention process.',
        content: [
            'A. Then, they build a prototype to test if the idea works.',
            'B. Finally, if the invention is successful, they might apply for a patent.',
            'C. The process of creating a new invention often starts with identifying a problem.',
            'D. After many experiments and improvements, a final version is developed.',
            'E. Next, the inventor brainstorms possible solutions.'
        ],
        modelAnswer: ['C', 'E', 'A', 'D', 'B']
    },
    {
        id: 'w-u5-2', type: WritingTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using the passive voice.',
        content: [
            { original: 'Thomas Edison invented the light bulb.', rewrite: 'The light bulb was invented by Thomas Edison.' },
            { original: 'The new software will improve our productivity.', rewrite: 'Our productivity will be improved by the new software.' },
            { original: 'They have sold millions of these devices.', rewrite: 'Millions of these devices have been sold.' },
            { original: 'A Japanese company makes the best portable chargers.', rewrite: 'The best portable chargers are made by a Japanese company.' },
            { original: 'Someone is repairing my laptop.', rewrite: 'My laptop is being repaired.' }
        ]
    },
    {
        id: 'w-u5-3', type: WritingTaskType.PARAGRAPH, title: 'Task 3: Paragraph Writing',
        instruction: 'Write a 150-word paragraph about an important invention.',
        content: {
            prompt: 'Choose an invention that you think is very important and explain its benefits.',
            guidelines: [
                'Introduce the invention.',
                'Describe what it is used for.',
                'Explain at least two benefits of the invention.',
                'Conclude with your opinion on its importance.'
            ]
        },
        modelAnswer: 'One of the most important inventions in modern history is the refrigerator. This is a common household device that is used to keep food and drinks cool. Its main benefit is food preservation. Before the refrigerator was invented, food spoiled quickly, especially in warm climates. The refrigerator allows us to store perishable items like milk, meat, and vegetables safely for longer periods. This not only reduces food waste but also improves public health by preventing foodborne illnesses. Another benefit is convenience. We can shop for groceries less frequently and have a variety of fresh ingredients available for cooking at any time. In my opinion, the refrigerator has completely changed our relationship with food and is an essential part of modern life.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_5: SpeakingTask[] = [
    {
        id: 's-u5-1',
        title: 'Task 1: Favorite Invention',
        instruction: 'Talk with the AI tutor about an invention you find very useful.',
        suggestedPrompts: [
            "What is an invention you use every day?",
            "How does it make your life easier?",
            "What did people do before this invention existed?",
            "What are some drawbacks of this invention?",
            "If you could invent something, what would it be?",
            "Do you think we rely too much on technology?",
            "What is the most important invention of all time, in your opinion?",
            "Are there any inventions you think are useless?",
            "How has the internet changed the world?",
            "What do you think will be the next big invention?"
        ],
        systemInstruction: 'You are an English tutor discussing inventions. Encourage the student to describe an invention and its benefits and drawbacks. Use vocabulary like "device," "portable," "benefit," and "drawback." Ask follow-up questions like "Can you give me an example?" or "What do you mean by that?". Provide encouraging feedback.'
    },
    {
        id: 's-u5-2',
        title: 'Task 2: Pros and Cons of Technology',
        instruction: 'Discuss the advantages and disadvantages of modern technology with the AI tutor.',
        suggestedPrompts: [
            "What are some of the biggest benefits of modern technology?",
            "What are some of the main drawbacks?",
            "How has technology changed education?",
            "Do you think social media is a good or bad invention? Why?",
            "Is it important for people to take a break from their digital devices?",
            "How can technology help solve global problems like climate change?",
            "What are your concerns about artificial intelligence (AI)?",
            "Do you think life was simpler or harder before the digital age?",
            "In what ways has technology made us more connected?",
            "In what ways has it made us more isolated?"
        ],
        systemInstruction: 'You are an English tutor facilitating a discussion about the pros and cons of technology. Encourage the student to express balanced opinions. Use phrases like "On the one hand... but on the other hand..." and "What are the arguments against that?". Prompt them to think critically about the impact of inventions on society.'
    }
];
const TEST_YOURSELF_DATA_UNIT_5: TestYourselfData = {
    vocabulary: [
        { id: 't5v1', part: 'Vocabulary', type: 'MCQ', question: 'Something that has been designed or created for the first time is an ______. ', options: ['A. innovation', 'B. invention', 'C. experiment', 'D. application'], correctAnswer: 'B. invention' },
        { id: 't5v2', part: 'Vocabulary', type: 'MCQ', question: 'A small machine or ______ with a specific purpose is called a gadget.', options: ['A. patent', 'B. benefit', 'C. device', 'D. prototype'], correctAnswer: 'C. device' },
        { id: 't5v3', part: 'Vocabulary', type: 'MCQ', question: 'A disadvantage or negative part of something is a ______. ', options: ['A. drawback', 'B. benefit', 'C. patent', 'D. breakthrough'], correctAnswer: 'A. drawback' },
        { id: 't5v4', part: 'Vocabulary', type: 'MCQ', question: 'This laptop is very ______; I can easily carry it to school.', options: ['A. automatic', 'B. versatile', 'C. digital', 'D. portable'], correctAnswer: 'D. portable' },
        { id: 't5v5', part: 'Vocabulary', type: 'MCQ', question: 'The invention of the internet has completely ______ the way we get information.', options: ['A. discovered', 'B. inspired', 'C. revolutionized', 'D. researched'], correctAnswer: 'C. revolutionized' }
    ],
    grammar: [
        { id: 't5g1', part: 'Grammar', type: 'MCQ', question: 'The first successful photograph ______ in the 1820s.', options: ['A. was taken', 'B. has been taken', 'C. took', 'D. is taken'], correctAnswer: 'A. was taken' },
        { id: 't5g2', part: 'Grammar', type: 'MCQ', question: 'A new operating system ______ by the company, but it hasn\'t been released yet.', options: ['A. was developed', 'B. developed', 'C. is developed', 'D. has been developed'], correctAnswer: 'D. has been developed' },
        { id: 't5g3', part: 'Grammar', type: 'MCQ', question: 'All the research ______ before the prototype is built.', options: ['A. will do', 'B. will be done', 'C. has done', 'D. did'], correctAnswer: 'B. will be done' },
        { id: 't5g4', part: 'Grammar', type: 'MCQ', question: 'I ______ my phone. I can\'t find it anywhere.', options: ['A. lost', 'B. have lost', 'C. was lost', 'D. am lost'], correctAnswer: 'B. have lost' },
        { id: 't5g5', part: 'Grammar', type: 'MCQ', question: 'This new gadget ______ in several different colors.', options: ['A. sells', 'B. is sold', 'C. has sold', 'D. was selling'], correctAnswer: 'B. is sold' }
    ],
    listening: {
        transcript: 'Welcome to "Tech Talk". Today, we are discussing an invention that has become essential in our daily lives: the GPS, or Global Positioning System. GPS was originally developed for military use, but it was made available for civilian use in the 1980s. Now, it is used in cars, smartphones, and watches. This technology allows us to know our exact location and get directions to anywhere we want to go. It has made traveling to new places much easier and safer. Many applications, like ride-sharing and food delivery apps, rely heavily on GPS to function. It\'s hard to imagine how we managed without it.',
        questions: [
            { id: 't5l1', part: 'Listening', type: 'TF', question: 'GPS was first invented for a food delivery company.', correctAnswer: 'False' },
            { id: 't5l2', part: 'Listening', type: 'TF', question: 'GPS helps people find their location and get directions.', correctAnswer: 'True' },
            { id: 't5l3', part: 'Listening', type: 'MCQ', question: 'When was GPS made available for non-military use?', options: ['A. In the 1960s', 'B. In the 1980s', 'C. In the 2000s', 'D. It is still only for military use'], correctAnswer: 'B. In the 1980s' },
            { id: 't5l4', part: 'Listening', type: 'MCQ', question: 'Which application is mentioned as using GPS?', options: ['A. Music streaming apps', 'B. Social media apps', 'C. Ride-sharing apps', 'D. Photo editing apps'], correctAnswer: 'C. Ride-sharing apps' }
        ]
    },
    writing: [
        { id: 't5w1', part: 'Writing', type: 'REWRITE', question: 'They will announce the winner of the invention contest tomorrow. (The winner...)', correctAnswer: 'The winner of the invention contest will be announced tomorrow.' },
        { id: 't5w2', part: 'Writing', type: 'WRITE', question: 'Write 3-4 sentences about an invention you can\'t live without.' }
    ],
    closingMessage: '💡 Brilliant! You’ve completed Test Yourself – Unit 5: Inventions. Keep thinking, keep creating!'
};
// --- END OF UNIT 5 DATA ---


// --- START OF UNIT 6 DATA ---
const VOCABULARY_DATA_UNIT_6: VocabularyItem[] = [
    { word: 'gender equality', pronunciation: '/ˌdʒen.dɚ iˈkwɑː.lə.t̬i/', partOfSpeech: 'n. phr.', definition: 'The state in which access to rights or opportunities is unaffected by gender.', example: 'The new law aims to promote gender equality in the workplace.' },
    { word: 'opportunity', pronunciation: '/ˌɑː.pɚˈtuː.nə.t̬i/', partOfSpeech: 'n.', definition: 'A chance to do something or an occasion when it is easy for you to do something.', example: 'Everyone should have an equal opportunity to get a good education.' },
    { word: 'stereotype', pronunciation: '/ˈster.i.oʊ.taɪp/', partOfSpeech: 'n.', definition: 'A fixed idea about a particular type of person or thing, which is often not true in reality.', example: 'We need to challenge the stereotype that engineering is only a job for men.' },
    { word: 'discrimination', pronunciation: '/dɪˌskrɪm.əˈneɪ.ʃən/', partOfSpeech: 'n.', definition: 'Treating a person or particular group of people differently, especially in a worse way.', example: 'Gender discrimination in hiring is illegal.' },
    { word: 'empowerment', pronunciation: '/ɪmˈpaʊ.ɚ.mənt/', partOfSpeech: 'n.', definition: 'The process of giving a group of people more freedom or power to control their own lives.', example: 'Education is a key tool for the empowerment of women.' },
    { word: 'workforce', pronunciation: '/ˈwɝːk.fɔːrs/', partOfSpeech: 'n.', definition: 'The group of people who work in a company, industry, or country.', example: 'More women are entering the workforce than ever before.' },
    { word: 'career', pronunciation: '/kəˈrɪr/', partOfSpeech: 'n.', definition: 'The job or series of jobs that you do during your working life.', example: 'She has decided to pursue a career in medicine.' },
    { word: 'pursue', pronunciation: '/pɚˈsuː/', partOfSpeech: 'v.', definition: 'To try to do or achieve something, usually over a long period of time.', example: 'Both boys and girls should be encouraged to pursue their dreams.' },
    { word: 'role', pronunciation: '/roʊl/', partOfSpeech: 'n.', definition: 'The position or purpose that someone or something has in a situation.', example: 'Traditional gender roles have changed a lot in modern society.' },
    { word: 'barrier', pronunciation: '/ˈber.i.ɚ/', partOfSpeech: 'n.', definition: 'Anything that prevents people from being able to do something.', example: 'We must remove barriers that prevent women from reaching leadership positions.' },
    { word: 'achieve', pronunciation: '/əˈtʃiːv/', partOfSpeech: 'v.', definition: 'To succeed in finishing something or reaching an aim.', example: 'With hard work, you can achieve anything you set your mind to.' },
    { word: 'bias', pronunciation: '/ˈbaɪ.əs/', partOfSpeech: 'n.', definition: 'A tendency to support or oppose a particular person or thing in an unfair way.', example: 'We need to be aware of our own unconscious bias.' },
    { word: 'advocate', pronunciation: '/ˈæd.və.keɪt/', partOfSpeech: 'v.', definition: 'To publicly support or suggest an idea, development, or way of doing something.', example: 'He is a strong advocate for gender equality.' },
    { word: 'progress', pronunciation: '/ˈprɑː.ɡres/', partOfSpeech: 'n.', definition: 'Movement to an improved or more developed state.', example: 'Significant progress has been made in women\'s rights.' },
    { word: 'challenge', pronunciation: '/ˈtʃæl.ɪndʒ/', partOfSpeech: 'v./n.', definition: 'To question if something is true or legal; a difficult task.', example: 'She challenged the company\'s unfair pay policy.' }
];
const GRAMMAR_DATA_UNIT_6: GrammarTask[] = [
    { 
        id: 'g-u6-1', type: GrammarTaskType.MCQ, title: 'Task 1: Passive Voice with Modals', 
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.', 
        content: [
            { id: 'q1', question: 'Gender stereotypes ______ in schools and at home.', options: ['A. must challenge', 'B. must be challenged', 'C. can challenged', 'D. can be challenge'], correctAnswer: 'B. must be challenged' },
            { id: 'q2', question: 'Equal opportunities ______ to all students, regardless of their gender.', options: ['A. should give', 'B. should be given', 'C. have to give', 'D. must gave'], correctAnswer: 'B. should be given' },
            { id: 'q3', question: 'This problem ______ overnight. It will take time.', options: ['A. can\'t be solved', 'B. can\'t solve', 'C. shouldn\'t solve', 'D. may solve'], correctAnswer: 'A. can\'t be solved' },
            { id: 'q4', question: 'More women ______ to pursue careers in science and technology.', options: ['A. might encourage', 'B. could be encouraged', 'C. will be encourage', 'D. must encourage'], correctAnswer: 'B. could be encouraged' },
            { id: 'q5', question: 'The report on gender pay gaps ______ by next Friday.', options: ['A. have to be finished', 'B. should finish', 'C. can be finished', 'D. must be finished'], correctAnswer: 'D. must be finished' }
        ]
    },
    { 
        id: 'g-u6-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Reported Speech', 
        instruction: 'Rewrite the sentences in reported speech.', 
        content: [
            { id: 's1', original: '"Everyone has the right to choose their career," the teacher said.', correctAnswer: 'The teacher said that everyone had the right to choose their career.' },
            { id: 's2', original: '"We are working to promote gender equality," the speaker announced.', correctAnswer: 'The speaker announced that they were working to promote gender equality.' },
            { id: 's3', original: '"I will challenge the stereotype," she told me.', correctAnswer: 'She told me that she would challenge the stereotype.' },
            { id: 's4', original: '"Progress has been made in recent years," he said.', correctAnswer: 'He said that progress had been made in recent years.' },
            { id: 's5', original: '"You should apply for the leadership program," my friend advised me.', correctAnswer: 'My friend advised me to apply for the leadership program.' }
        ]
    },
     {
        id: 'g-u6-3',
        type: GrammarTaskType.MCQ,
        title: 'Task 3: AI Quiz - Reported Speech',
        instruction: 'Test your knowledge of reported speech with this AI-generated quiz.',
        content: [],
        promptTopic: "Reported Speech (e.g., changing tenses and pronouns)",
        explanation: "When we report what someone said, we often change the tense of the verb (e.g., present simple becomes past simple: 'I <b>am</b> happy' -> He said he <b>was</b> happy). We also need to change pronouns (e.g., '<b>I</b> will go' -> She said <b>she</b> would go) and time expressions (e.g., '<b>today</b>' -> <b>that day</b>)."
    }
];
const READING_DATA_UNIT_6: ReadingTask[] = [
    { 
        id: 'r-u6-1', title: 'Breaking Stereotypes in Careers', 
        passage: 'For a long time, society has held certain stereotypes about jobs for men and women. For example, nursing was often seen as a female profession, while engineering was considered a male-dominated field. However, these barriers are now being broken down. More men are becoming excellent nurses, showing great care and compassion. At the same time, an increasing number of women are pursuing careers in STEM (Science, Technology, Engineering, and Mathematics) and achieving great success. It is important to understand that a person\'s ability to do a job does not depend on their gender. Everyone should be free to choose a career based on their interests, skills, and passion. When we challenge these outdated stereotypes, we create a fairer society with more opportunities for everyone.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What is the main idea of the passage?', options: ['A. Nursing is an easy job.', 'B. Engineering is only for men.', 'C. Gender stereotypes in careers are being challenged.', 'D. Women are better at science than men.'], correctAnswer: 'C. Gender stereotypes in careers are being challenged.' },
            { id: 'q2', type: 'MCQ', question: 'According to the passage, what should a career choice be based on?', options: ['A. A person\'s gender', 'B. Traditional roles', 'C. What society expects', 'D. Interests, skills, and passion'], correctAnswer: 'D. Interests, skills, and passion' },
            { id: 'q3', type: 'TF', question: 'The passage supports the idea that nursing is only for women.', correctAnswer: 'False' },
            { id: 'q4', type: 'TF', question: 'Challenging stereotypes creates a fairer society.', correctAnswer: 'True' }
        ]
    },
    { 
        id: 'r-u6-2', title: 'Equal Pay for Equal Work', 
        passage: 'Gender equality in the workplace is not just about having equal opportunities to get a job; it is also about being paid fairly. The principle of "equal pay for equal work" means that men and women doing the same job, with the same responsibilities and performance, should receive the same salary. Unfortunately, in many parts of the world, a gender pay gap still exists, where women, on average, earn less than men. This discrimination can happen for many reasons, including unconscious bias in hiring and promotion, and women taking more time off for family responsibilities. Closing the gender pay gap is crucial. It is not only fair but also good for the economy. When everyone is paid based on their skills and contribution, not their gender, businesses can attract the best talent and society becomes more prosperous.', 
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What does "equal pay for equal work" mean?', options: ['A. All jobs should have the same salary.', 'B. Men should be paid more than women.', 'C. Men and women doing the same job should get the same pay.', 'D. Women should take more time off work.'], correctAnswer: 'C. Men and women doing the same job should get the same pay.' },
            { id: 'q2', type: 'MCQ', question: 'What is a "gender pay gap"?', options: ['A. A situation where women earn more than men.', 'B. A difference in pay between different jobs.', 'C. A situation where women, on average, earn less than men.', 'D. A new type of tax.'], correctAnswer: 'C. A situation where women, on average, earn less than men.' },
            { id: 'q3', type: 'TF', question: 'The passage states that closing the pay gap is only a matter of fairness.', correctAnswer: 'False' },
            { id: 'q4', type: 'TF', question: 'Unconscious bias is one of the reasons for the gender pay gap.', correctAnswer: 'True' }
        ]
    }
];
const LISTENING_DATA_UNIT_6: ListeningTask[] = [
    {
        id: 'l-u6-1',
        title: 'Task 1: Choosing a Career',
        instruction: 'Listen to a conversation between two friends, Mai and Nam. Then, choose the correct answer.',
        transcript: 'Nam: Hey Mai, have you thought about what you want to study at university? \nMai: I have! I told my parents I want to be a firefighter. \nNam: A firefighter? Really? Isn\'t that a dangerous job, especially for a woman? \nMai: That\'s a stereotype, Nam. It is dangerous, but women can be trained to do it just as well as men. It\'s a job that requires bravery and physical strength, not a specific gender. \nNam: I guess you\'re right. I haven\'t thought about it that way. What did your parents say? \nMai: At first, they were worried. They said that I should choose a safer job. But I explained my passion for helping people, and they agreed to support my choice. \nNam: That\'s great. It\'s important that everyone can pursue the career they want.',
        questions: [
            { id: 'l6q1', type: 'MCQ', question: 'What career does Mai want to pursue?', options: ['A. A doctor', 'B. A teacher', 'C. A firefighter', 'D. An engineer'], correctAnswer: 'C. A firefighter' },
            { id: 'l6q2', type: 'MCQ', question: 'What was Nam\'s initial reaction to Mai\'s choice?', options: ['A. He was very supportive.', 'B. He thought it was a stereotype.', 'C. He was surprised and mentioned it was dangerous for a woman.', 'D. He said he wanted to be a firefighter too.'], correctAnswer: 'C. He was surprised and mentioned it was dangerous for a woman.' },
            { id: 'l6q3', type: 'TF', question: 'Mai believes that being a firefighter is not a dangerous job.', correctAnswer: 'False' },
            { id: 'l6q4', type: 'TF', question: 'Mai\'s parents supported her decision from the very beginning.', correctAnswer: 'False' }
        ]
    },
    {
        id: 'l-u6-2',
        title: 'Task 2: A Pioneer in the Sky',
        instruction: 'Listen to a short report about a famous pilot. Decide if the statements are True (T) or False (F).',
        transcript: 'Amelia Earhart was an American aviation pioneer who became the first female pilot to fly solo across the Atlantic Ocean. In her time, aviation was a field dominated by men, and many people believed that women were not capable of being pilots. Earhart challenged these stereotypes through her courage and determination. She said that women must try to do things as men have tried. She believed that their failure should be a challenge to others. Her achievements inspired a generation of female pilots and proved that women could succeed in any field they chose. Although her plane mysteriously disappeared during an attempt to fly around the world, her legacy as an advocate for women\'s empowerment continues to this day.',
        questions: [
            { id: 'l6q5', type: 'TF', question: 'Amelia Earhart was the first person to fly solo across the Atlantic.', correctAnswer: 'False' },
            { id: 'l6q6', type: 'TF', question: 'In Earhart\'s time, most people thought women could be excellent pilots.', correctAnswer: 'False' },
            { id: 'l6q7', type: 'TF', question: 'Earhart\'s success inspired other women to become pilots.', correctAnswer: 'True' },
            { id: 'l6q8', type: 'TF', question: 'Amelia Earhart successfully completed her flight around the world.', correctAnswer: 'False' }
        ]
    }
];
const WRITING_DATA_UNIT_6: WritingTask[] = [
    {
        id: 'w-u6-1', type: WritingTaskType.ORDER, title: 'Task 1: Ordering Activity',
        instruction: 'Reorder the sentences to form a complete paragraph about promoting gender equality.',
        content: [
            'A. Furthermore, schools should encourage both boys and girls to study all subjects.',
            'B. To promote gender equality, we must start at a young age.',
            'C. This will help create a society where everyone has the same opportunities.',
            'D. For example, household chores should be shared equally between sons and daughters.',
            'E. This teaches them that there are no "male" or "female" tasks.'
        ],
        modelAnswer: ['B', 'D', 'E', 'A', 'C']
    },
    {
        id: 'w-u6-2', type: WritingTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using the passive voice with modals.',
        content: [
            { original: 'We must give everyone equal opportunities.', rewrite: 'Equal opportunities must be given to everyone.' },
            { original: 'Governments should do more to fight discrimination.', rewrite: 'More should be done by governments to fight discrimination.' },
            { original: 'Companies can encourage more women to become leaders.', rewrite: 'More women can be encouraged to become leaders by companies.' },
            { original: 'We can\'t solve this problem without education.', rewrite: 'This problem can\'t be solved without education.' },
            { original: 'We have to remove all barriers to gender equality.', rewrite: 'All barriers to gender equality have to be removed.' }
        ]
    },
    {
        id: 'w-u6-3', type: WritingTaskType.PARAGRAPH, title: 'Task 3: Paragraph Writing',
        instruction: 'Write a 150-word paragraph on "Why Gender Equality Benefits Everyone."',
        content: {
            prompt: 'Explain why achieving gender equality is important not just for women, but for the whole society.',
            guidelines: [
                'Introduce the idea that gender equality is beneficial for everyone.',
                'Explain how it can improve families (e.g., shared responsibilities).',
                'Explain how it can improve the economy (e.g., larger workforce).',
                'Conclude with a final thought on a fairer, more prosperous society.'
            ]
        },
        modelAnswer: 'Gender equality is not just a women\'s issue; it is a human right that benefits everyone in society. When both men and women are given equal opportunities, communities and economies can thrive. For families, equality means that responsibilities like housework and childcare can be shared, leading to stronger partnerships and happier homes. In the workplace, gender equality means that companies can hire the best person for the job, regardless of their gender. This diversity in the workforce leads to more innovation and better economic growth. A society that values gender equality is a fairer and more peaceful place. It allows every individual to reach their full potential, which ultimately makes the whole community stronger and more prosperous.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_6: SpeakingTask[] = [
    {
        id: 's-u6-1',
        title: 'Task 1: Gender Roles',
        instruction: 'Talk with the AI tutor about traditional and modern gender roles.',
        suggestedPrompts: [
            "What do you think are some traditional roles for men and women in your country?",
            "How have these roles changed in recent years?",
            "Do you think men and women should share housework equally? Why?",
            "Should some jobs be only for men or only for women?",
            "What is a 'stereotype'?",
            "Can you give an example of a common gender stereotype?",
            "How can we challenge these stereotypes?",
            "In your opinion, is it important for a family to have a 'breadwinner'?",
            "How does education help promote gender equality?",
            "What can you do in your daily life to support gender equality?"
        ],
        systemInstruction: 'You are an English tutor discussing gender roles. Encourage the student to express their opinions and provide reasons. Use vocabulary like "stereotype," "opportunity," and "equality." Ask follow-up questions like "Why do you think that is?" or "Can you give an example?". Be neutral and facilitate a thoughtful conversation.'
    },
    {
        id: 's-u6-2',
        title: 'Task 2: Challenging Stereotypes',
        instruction: 'Tell the AI tutor about a famous person who has challenged gender stereotypes.',
        suggestedPrompts: [
            "Can you think of a woman who has succeeded in a male-dominated field?",
            "Can you think of a man who has succeeded in a female-dominated field?",
            "Who is this person and what did they do?",
            "What barriers or challenges did they face?",
            "How did they overcome these challenges?",
            "Why do you admire this person?",
            "How did this person inspire others?",
            "What qualities does a person need to challenge stereotypes?",
            "Do you know any fictional characters (from books or movies) who challenge gender roles?",
            "How can we encourage more people to pursue their dreams, regardless of stereotypes?"
        ],
        systemInstruction: 'You are an English tutor listening to a student talk about an inspirational person. Prompt them to describe the person and their achievements. Use the past simple to discuss the person\'s life and actions. Ask questions like "What was their biggest challenge?" and "How did they inspire people?". Offer positive feedback like "That\'s a great example!" or "They sound very determined."'
    }
];
const TEST_YOURSELF_DATA_UNIT_6: TestYourselfData = {
    vocabulary: [
        { id: 't6v1', part: 'Vocabulary', type: 'MCQ', question: 'The state where everyone has the same rights and opportunities is called ______. ', options: ['A. discrimination', 'B. gender equality', 'C. stereotype', 'D. barrier'], correctAnswer: 'B. gender equality' },
        { id: 't6v2', part: 'Vocabulary', type: 'MCQ', question: 'A fixed, often untrue, idea about a group of people is a ______. ', options: ['A. career', 'B. role', 'C. stereotype', 'D. opportunity'], correctAnswer: 'C. stereotype' },
        { id: 't6v3', part: 'Vocabulary', type: 'MCQ', question: 'We need to remove any ______ that prevent women from becoming leaders.', options: ['A. progress', 'B. barriers', 'C. empowerment', 'D. workforce'], correctAnswer: 'B. barriers' },
        { id: 't6v4', part: 'Vocabulary', type: 'MCQ', question: 'Both men and women should be free to ______ the career they choose.', options: ['A. pursue', 'B. challenge', 'C. advocate', 'D. achieve'], correctAnswer: 'A. pursue' },
        { id: 't6v5', part: 'Vocabulary', type: 'MCQ', question: 'Education plays a key role in the ______ of women.', options: ['A. discrimination', 'B. bias', 'C. empowerment', 'D. stereotype'], correctAnswer: 'C. empowerment' }
    ],
    grammar: [
        { id: 't6g1', part: 'Grammar', type: 'MCQ', question: 'Equal rights ______ to everyone.', options: ['A. should be given', 'B. should give', 'C. can give', 'D. must give'], correctAnswer: 'A. should be given' },
        { id: 't6g2', part: 'Grammar', type: 'MCQ', question: 'She said that she ______ to join the discussion about gender equality.', options: ['A. wants', 'B. wanted', 'C. is wanting', 'D. has wanted'], correctAnswer: 'B. wanted' },
        { id: 't6g3', part: 'Grammar', type: 'MCQ', question: 'The laws against discrimination ______ strictly.', options: ['A. must enforce', 'B. have to enforce', 'C. should be enforced', 'D. can enforce'], correctAnswer: 'C. should be enforced' },
        { id: 't6g4', part: 'Grammar', type: 'MCQ', question: 'He told me that he ______ a documentary about women in science the day before.', options: ['A. saw', 'B. has seen', 'C. had seen', 'D. sees'], correctAnswer: 'C. had seen' },
        { id: 't6g5', part: 'Grammar', type: 'MCQ', question: 'More work ______ to close the gender pay gap.', options: ['A. can do', 'B. will do', 'C. may do', 'D. must be done'], correctAnswer: 'D. must be done' }
    ],
    listening: {
        transcript: 'Hello everyone. Today, I want to talk about something important. I often hear people say, "That\'s a boy\'s job," or "Girls can\'t do that." Last week, a friend told me that I should be a nurse, not an engineer. He said, "Engineering is too difficult for girls." This is a harmful stereotype. My teacher told us that our abilities are not determined by our gender. She said that we could achieve anything if we worked hard. I believe her. We must all work together to challenge these old ideas so that everyone can follow their dreams.',
        questions: [
            { id: 't6l1', part: 'Listening', type: 'TF', question: 'The speaker\'s friend encouraged her to be an engineer.', correctAnswer: 'False' },
            { id: 't6l2', part: 'Listening', type: 'TF', question: 'The speaker\'s teacher believes gender determines a person\'s abilities.', correctAnswer: 'False' },
            { id: 't6l3', part: 'Listening', 'type': 'MCQ', question: 'What did the speaker\'s friend say to her?', options: ['A. He said he wanted to be a nurse.', 'B. He said engineering was a good job for her.', 'C. He said girls are better at engineering.', 'D. He said engineering is too difficult for girls.'], correctAnswer: 'D. He said engineering is too difficult for girls.' },
            { id: 't6l4', part: 'Listening', 'type': 'MCQ', question: 'What did the teacher say?', options: ['A. "You should listen to your friends."', 'B. "Nursing is a better job for you."', 'C. "You can achieve anything if you work hard."', 'D. "Some jobs are only for boys."'], correctAnswer: 'C. "You can achieve anything if you work hard."' }
        ]
    },
    writing: [
        { id: 't6w1', part: 'Writing', type: 'REWRITE', question: 'We should encourage girls to play sports. (Girls...)', correctAnswer: 'Girls should be encouraged to play sports.' },
        { id: 't6w2', part: 'Writing', type: 'WRITE', question: 'Write 3-4 sentences about why it is important to have both male and female leaders.' }
    ],
    closingMessage: '⚖️ Excellent work! You’ve completed Test Yourself – Unit 6: Gender Equality. Keep advocating for a fair and equal world!'
};
// --- END OF UNIT 6 DATA ---

// --- START OF UNIT 7 DATA ---
const VOCABULARY_DATA_UNIT_7: VocabularyItem[] = [
    { word: 'organisation', pronunciation: '/ˌɔːr.ɡən.əˈzeɪ.ʃən/', partOfSpeech: 'n.', definition: 'A group of people who work together in an organized way for a shared purpose.', example: 'The World Health Organisation is a major international body.' },
    { word: 'international', pronunciation: '/ˌɪn.t̬ɚˈnæʃ.ən.əl/', partOfSpeech: 'adj.', definition: 'Involving two or more countries.', example: 'Vietnam participates in many international trade agreements.' },
    { word: 'member', pronunciation: '/ˈmem.bɚ/', partOfSpeech: 'n.', definition: 'A person, animal, or thing that is part of a group.', example: 'Vietnam became an official member of the UN in 1977.' },
    { word: 'join', pronunciation: '/dʒɔɪn/', partOfSpeech: 'v.', definition: 'To become a member of an organization.', example: 'He decided to join the school\'s environmental club.' },
    { word: 'cooperation', pronunciation: '/koʊˌɑː.pəˈreɪ.ʃən/', partOfSpeech: 'n.', definition: 'The act of working together with someone or doing what they ask you.', example: 'International cooperation is needed to solve global problems.' },
    { word: 'promote', pronunciation: '/prəˈmoʊt/', partOfSpeech: 'v.', definition: 'To encourage people to like, buy, use, do, or support something.', example: 'The organisation works to promote peace and security.' },
    { word: 'mission', pronunciation: '/ˈmɪʃ.ən/', partOfSpeech: 'n.', definition: 'An important job, especially a military one, that someone is sent somewhere to do.', example: 'UNICEF\'s mission is to protect the rights of every child.' },
    { word: 'goal', pronunciation: '/ɡoʊl/', partOfSpeech: 'n.', definition: 'An aim or purpose.', example: 'The main goal of the WHO is to improve health for everyone.' },
    { word: 'summit', pronunciation: '/ˈsʌm.ɪt/', partOfSpeech: 'n.', definition: 'An important formal meeting between the leaders of governments from two or more countries.', example: 'The leaders attended a summit to discuss climate change.' },
    { word: 'headquarters', pronunciation: '/ˈhedˌkwɔːr.t̬ɚz/', partOfSpeech: 'n.', definition: 'The main offices of an organization.', example: 'The United Nations headquarters is in New York City.' },
    { word: 'United Nations (UN)', pronunciation: '/juːˌnaɪ.t̬ɪd ˈneɪ.ʃənz/', partOfSpeech: 'n. phr.', definition: 'An international organization formed in 1945 to increase political and economic cooperation among its member countries.', example: 'The UN has played a crucial role in maintaining world peace.' },
    { word: 'ASEAN', pronunciation: '/ˈɑː.si.ɑːn/', partOfSpeech: 'n.', definition: 'Association of Southeast Asian Nations, an organization promoting economic, political, and security cooperation.', example: 'Vietnam joined ASEAN in 1995, which was a major step in its foreign policy.' },
    { word: 'UNICEF', pronunciation: '/ˈjuː.nə.sef/', partOfSpeech: 'n.', definition: 'United Nations Children\'s Fund, an agency responsible for providing humanitarian and developmental aid to children worldwide.', example: 'UNICEF has helped improve education for children in many countries.' }
];
const GRAMMAR_DATA_UNIT_7: GrammarTask[] = [
    {
        id: 'g-u7-1', type: GrammarTaskType.MCQ, title: 'Task 1: Comparisons',
        instruction: 'Choose the best option (A, B, C, or D) to complete each sentence.',
        content: [
            { id: 'q1', question: 'The United Nations is ______ than any single country.', options: ['A. large', 'B. larger', 'C. more large', 'D. the largest'], correctAnswer: 'B. larger' },
            { id: 'q2', question: 'Joining ASEAN was one of the ______ important decisions in Vietnam\'s history.', options: ['A. more', 'B. most', 'C. much', 'D. as'], correctAnswer: 'B. most' },
            { id: 'q3', question: 'This year\'s summit was not ______ as last year\'s.', options: ['A. successful', 'B. as successful', 'C. more successful', 'D. the most successful'], correctAnswer: 'B. as successful' },
            { id: 'q4', question: 'The mission in Africa is ______ than the one in Asia.', options: ['A. difficult', 'B. as difficult', 'C. the most difficult', 'D. more difficult'], correctAnswer: 'D. more difficult' },
            { id: 'q5', question: 'Of all the organisations, UNICEF is perhaps the ______ known.', options: ['A. good', 'B. better', 'C. best', 'D. more good'], correctAnswer: 'C. best' }
        ]
    },
    {
        id: 'g-u7-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Sentence Transformation',
        instruction: 'Rewrite the sentences using the word in brackets.',
        content: [
            { id: 's1', original: 'No other organisation is as large as the UN. (the)', correctAnswer: 'The UN is the largest organisation.' },
            { id: 's2', original: 'Cooperation is more important than competition. (not as)', correctAnswer: 'Competition is not as important as cooperation.' },
            { id: 's3', original: 'The economic goals are more complex than the social goals. (less)', correctAnswer: 'The social goals are less complex than the economic goals.' },
            { id: 's4', original: 'He works harder than anyone else on the team. (hardest)', correctAnswer: 'He works the hardest on the team.' }
        ]
    }
];
const READING_DATA_UNIT_7: ReadingTask[] = [
    {
        id: 'r-u7-1', title: 'Vietnam in ASEAN',
        passage: 'Vietnam officially joined the Association of Southeast Asian Nations (ASEAN) on July 28, 1995. This event marked a significant milestone in Vietnam\'s foreign policy and its process of regional integration. As a member, Vietnam has actively participated in and contributed to all areas of ASEAN cooperation. The country has worked with other members to promote peace, stability, and economic growth in the region. Being a part of ASEAN has brought many benefits to Vietnam, including a larger market for its goods, more foreign investment, and stronger political relationships. Vietnam has also played an important role in shaping the future direction of the organisation, including helping to establish the ASEAN Community in 2015.',
        questions: [
            { id: 'q1', type: 'MCQ', question: 'When did Vietnam join ASEAN?', options: ['A. 1977', 'B. 2015', 'C. 1995', 'D. 1985'], correctAnswer: 'C. 1995' },
            { id: 'q2', type: 'TF', question: 'Joining ASEAN was not an important event for Vietnam.', correctAnswer: 'False' },
            { id: 'q3', type: 'TF', question: 'Vietnam has not been an active member of ASEAN.', correctAnswer: 'False' },
            { id: 'q4', type: 'MCQ', question: 'Which is NOT a benefit mentioned for Vietnam joining ASEAN?', options: ['A. Larger market', 'B. Stronger political relationships', 'C. More foreign investment', 'D. A new national flag'], correctAnswer: 'D. A new national flag' }
        ]
    }
];
const LISTENING_DATA_UNIT_7: ListeningTask[] = [
    {
        id: 'l-u7-1',
        title: 'Task 1: Joining the WTO',
        instruction: 'Listen to a conversation about Vietnam joining the World Trade Organization (WTO). Choose the correct answer.',
        transcript: 'Minh: My dad was telling me about when Vietnam joined the WTO. It was a really big deal. \nAnna: What is the WTO? \nMinh: It stands for the World Trade Organization. It’s the largest international economic organisation in the world. \nAnna: I see. So what are the benefits of being a member? \nMinh: Well, it’s easier for Vietnam to sell its products, like coffee and clothes, to other countries. It has also helped make our economy stronger and more competitive. It was a very positive step for our country\'s development.',
        questions: [
            { id: 'l7q1', type: 'MCQ', question: 'What does WTO stand for?', options: ['A. World Tourist Organisation', 'B. World Trade Organization', 'C. World Training Office', 'D. World Telephone Office'], correctAnswer: 'B. World Trade Organization' },
            { id: 'l7q2', type: 'TF', question: 'Joining the WTO has made Vietnam\'s economy weaker.', correctAnswer: 'False' }
        ]
    }
];
const WRITING_DATA_UNIT_7: WritingTask[] = [
    {
        id: 'w-u7-1', type: WritingTaskType.PARAGRAPH, title: 'Task 1: Paragraph Writing',
        instruction: 'Write a 150-word paragraph about the benefits of international cooperation.',
        content: {
            prompt: 'Explain why it is important for countries to work together to solve global problems.',
            guidelines: ['Introduce the idea of international cooperation.', 'Give examples of global problems (e.g., climate change, pandemics).', 'Explain how cooperation is more effective than working alone.', 'Conclude with a final thought.'],
        },
        modelAnswer: 'International cooperation is more important today than ever before. Many of the biggest challenges we face, such as climate change, pandemics, and economic crises, are global problems that no single country can solve alone. When countries work together, they can share knowledge, resources, and technology, which leads to better and faster solutions. For example, the fight against COVID-19 showed that sharing vaccine research was much more effective than each country working in isolation. Cooperation also helps to build trust and understanding between nations, promoting peace and stability. By joining international organisations and working towards common goals, countries can create a safer, healthier, and more prosperous world for everyone.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_7: SpeakingTask[] = [
    {
        id: 's-u7-1',
        title: 'Task 1: International Organisations',
        instruction: 'Talk with the AI tutor about an international organisation you know.',
        suggestedPrompts: [
            "Can you name an international organisation?",
            "What do you know about the United Nations (UN)?",
            "What is the main goal of UNICEF?",
            "Why is it important for Vietnam to be a member of ASEAN?",
            "What are some advantages of joining an international organisation?",
            "What are some disadvantages?",
            "How can these organisations promote peace?",
            "What kind of global problem needs the most cooperation right now?"
        ],
        systemInstruction: 'You are an English tutor discussing international organisations. Encourage the student to use vocabulary like "cooperation," "mission," and "promote." Ask for their opinions and reasons. Use comparative and superlative adjectives, for example, "Which organisation do you think is the most important?".'
    }
];
const TEST_YOURSELF_DATA_UNIT_7: TestYourselfData = {
    vocabulary: [
        { id: 't7v1', part: 'Vocabulary', type: 'MCQ', question: 'A group of people working together for a shared purpose is an ______. ', options: ['A. organisation', 'B. summit', 'C. member', 'D. headquarters'], correctAnswer: 'A. organisation' },
        { id: 't7v2', part: 'Vocabulary', type: 'MCQ', question: 'Vietnam is a ______ of ASEAN.', options: ['A. goal', 'B. mission', 'C. member', 'D. cooperation'], correctAnswer: 'C. member' },
        { id: 't7v3', part: 'Vocabulary', type: 'MCQ', question: 'An important meeting between government leaders is called a ______. ', options: ['A. mission', 'B. summit', 'C. headquarters', 'D. goal'], correctAnswer: 'B. summit' }
    ],
    grammar: [
        { id: 't7g1', part: 'Grammar', type: 'MCQ', question: 'Asia is ______ than Europe.', options: ['A. big', 'B. bigger', 'C. the biggest', 'D. as big'], correctAnswer: 'B. bigger' },
        // FIX: The id for this question was missing quotes, causing a reference error.
        { id: 't7g2', part: 'Grammar', type: 'MCQ', question: 'This is the ______ problem we have to face.', options: ['A. difficult', 'B. more difficult', 'C. most difficult', 'D. as difficult'], correctAnswer: 'C. most difficult' }
    ],
    listening: {
        transcript: 'The Association of Southeast Asian Nations, or ASEAN, was established in 1967. It has ten member states. The main goals of ASEAN are to promote economic growth, social progress, and cultural development in the region. It also aims to maintain peace and stability. ASEAN is a very important organisation for Vietnam.',
        questions: [
            { id: 't7l1', part: 'Listening', type: 'TF', question: 'ASEAN was established in 1976.', correctAnswer: 'False' },
            { id: 't7l2', part: 'Listening', type: 'TF', question: 'Promoting economic growth is one of ASEAN\'s goals.', correctAnswer: 'True' }
        ]
    },
    writing: [
        { id: 't7w1', part: 'Writing', type: 'REWRITE', question: 'No problem is more important than world peace. (World peace is...)', correctAnswer: 'World peace is the most important problem.' },
    ],
    closingMessage: '🌏 Well done! You’ve completed Test Yourself – Unit 7. Keep learning about the world!'
};
// --- END OF UNIT 7 DATA ---


// --- START OF UNIT 8 DATA ---
const VOCABULARY_DATA_UNIT_8: VocabularyItem[] = [
    { word: 'e-learning', pronunciation: '/ˈiːˌlɝː.nɪŋ/', partOfSpeech: 'n.', definition: 'Learning done by studying at home using computers and courses provided on the internet.', example: 'E-learning has become much more popular in recent years.' },
    { word: 'online course', pronunciation: '/ˌɑːn.laɪn ˈkɔːrs/', partOfSpeech: 'n. phr.', definition: 'A series of lessons on a particular subject that you take using the internet.', example: 'I signed up for an online course to learn coding.' },
    { word: 'virtual classroom', pronunciation: '/ˌvɝː.tʃu.əl ˈklæs.ruːm/', partOfSpeech: 'n. phr.', definition: 'An online learning environment where students and teachers can communicate.', example: 'In the virtual classroom, we can use video chat and a digital whiteboard.' },
    { word: 'webinar', pronunciation: '/ˈweb.ɪ.nɑːr/', partOfSpeech: 'n.', definition: 'An occasion when a group of people go on the internet at the same time to study and discuss something.', example: 'I attended a webinar on digital marketing last night.' },
    { word: 'digital literacy', pronunciation: '/ˌdɪdʒ.ə.t̬əl ˈlɪt̬.ər.ə.si/', partOfSpeech: 'n. phr.', definition: 'The ability to use digital technology, communication tools, and networks to find and manage information.', example: 'Digital literacy is an essential skill in the modern world.' },
    { word: 'interactive', pronunciation: '/ˌɪn.t̬ɚˈæk.tɪv/', partOfSpeech: 'adj.', definition: 'Involving communication between people or between people and a computer.', example: 'The online course includes interactive quizzes and games.' },
    { word: 'flexible', pronunciation: '/ˈflek.sə.bəl/', partOfSpeech: 'adj.', definition: 'Able to change or be changed easily according to the situation.', example: 'Online learning offers a flexible schedule that allows you to study anytime.' },
    { word: 'access', pronunciation: '/ˈæk.ses/', partOfSpeech: 'n./v.', definition: 'The method or possibility of getting near to a place, person, or thing.', example: 'With the internet, we can access information from all over the world.' },
    { word: 'resource', pronunciation: '/ˈriː.sɔːrs/', partOfSpeech: 'n.', definition: 'A useful or valuable possession or quality of a country, organization, or person.', example: 'The library provides many online resources for students.' },
    { word: 'blended learning', pronunciation: '/ˌblen.dɪd ˈlɝː.nɪŋ/', partOfSpeech: 'n. phr.', definition: 'A style of education in which students learn via electronic and online media as well as traditional face-to-face teaching.', example: 'Our school uses a blended learning model with both in-class and online activities.' }
];
const GRAMMAR_DATA_UNIT_8: GrammarTask[] = [
    {
        id: 'g-u8-1', type: GrammarTaskType.MCQ, title: 'Task 1: Relative Clauses',
        instruction: 'Choose the correct relative pronoun (who, which, that, where, whose) to complete the sentence.',
        content: [
            { id: 'q1', question: 'E-learning is a method of study ______ uses the internet.', options: ['A. who', 'B. which', 'C. where', 'D. whose'], correctAnswer: 'B. which' },
            { id: 'q2', question: 'The teacher, ______ is from Canada, is very good at explaining things.', options: ['A. which', 'B. where', 'C. whose', 'D. who'], correctAnswer: 'D. who' },
            { id: 'q3', question: 'This is the website ______ I find most of my learning resources.', options: ['A. which', 'B. who', 'C. where', 'D. whose'], correctAnswer: 'C. where' },
            { id: 'q4', question: 'I met a student ______ laptop was covered in cool stickers.', options: ['A. who', 'B. which', 'C. where', 'D. whose'], correctAnswer: 'D. whose' },
            { id: 'q5', question: 'The online course, ______ I started last week, is very interesting.', options: ['A. which', 'B. who', 'C. where', 'D. whose'], correctAnswer: 'A. which' }
        ]
    },
    {
        id: 'g-u8-2', type: GrammarTaskType.TRANSFORM, title: 'Task 2: Sentence Combining',
        instruction: 'Combine the two sentences into one using a relative clause.',
        content: [
            { id: 's1', original: 'The man is a famous scientist. He gave the webinar.', correctAnswer: 'The man who gave the webinar is a famous scientist.' },
            { id: 's2', original: 'I downloaded an app. The app helps me learn new vocabulary.', correctAnswer: 'I downloaded an app which helps me learn new vocabulary.' },
            { id: 's3', original: 'This is the virtual classroom. We have our online lessons here.', correctAnswer: 'This is the virtual classroom where we have our online lessons.' },
            { id: 's4', original: 'My friend is very good at coding. His project won an award.', correctAnswer: 'My friend, whose project won an award, is very good at coding.' }
        ]
    }
];
const READING_DATA_UNIT_8: ReadingTask[] = [
    {
        id: 'r-u8-1', title: 'The Rise of MOOCs',
        passage: 'MOOCs, or Massive Open Online Courses, are free online courses available for anyone to enroll. They provide an affordable and flexible way to learn new skills. Famous universities like Harvard and MIT offer MOOCs, allowing people from all over the world to access high-quality education. The courses cover a wide range of subjects, from computer science to art history. While MOOCs do not usually provide a university degree, they offer certificates of completion, which can be a valuable addition to a CV. This new way to learn has revolutionized education, making it more accessible and democratic than ever before.',
        questions: [
            { id: 'q1', type: 'MCQ', question: 'What does MOOC stand for?', options: ['A. Modern Open Online Classroom', 'B. Massive Open Online Course', 'C. My Own Online Class', 'D. Major Official Online College'], correctAnswer: 'B. Massive Open Online Course' },
            { id: 'q2', type: 'TF', question: 'MOOCs are very expensive.', correctAnswer: 'False' },
            { id: 'q3', type: 'TF', question: 'You can get a full university degree from a MOOC.', correctAnswer: 'False' }
        ]
    }
];
const LISTENING_DATA_UNIT_8: ListeningTask[] = [
    {
        id: 'l-u8-1',
        title: 'Task 1: Educational Podcasts',
        instruction: 'Listen to a short report about educational podcasts and fill in the blanks.',
        transcript: 'Podcasts are another new and popular way to learn. You can listen to them on your phone while you are commuting, exercising, or even doing chores. There are educational podcasts on almost every subject you can imagine, from history to science. They are a great resource because they often feature experts who share their knowledge in an engaging and easy-to-understand way. Many podcasts are free to access, making learning more convenient and affordable for everyone.',
        questions: [
            { id: 'l8g1', type: 'GAP_FILL', question: 'You can listen to podcasts on your _____ while doing other things.', correctAnswer: 'phone' },
            { id: 'l8g2', type: 'GAP_FILL', question: 'Podcasts often feature _____ who share their knowledge.', correctAnswer: 'experts' },
            { id: 'l8g3', type: 'GAP_FILL', question: 'Many podcasts are _____ to access.', correctAnswer: 'free' }
        ]
    },
    {
        id: 'l-u8-2',
        title: 'Task 2: Online vs. Traditional Learning',
        instruction: 'Listen to a conversation between two students. Then, choose the correct answer.',
        transcript: 'Linh: I prefer online learning because it\'s so flexible. I can study whenever I want. \nKhoa: I understand that, but I miss the interaction of a traditional classroom. I learn better when I can discuss ideas directly with my classmates and teacher. \nLinh: That\'s true. But in our virtual classroom, we have discussion forums and video calls, which are also interactive. \nKhoa: It’s not the same for me. I find it easier to stay motivated when I have to physically go to class. At home, there are too many distractions.',
        questions: [
            { id: 'l8q1', type: 'MCQ', question: 'What is the main advantage of online learning for Linh?', options: ['A. It is easier.', 'B. It is more interactive.', 'C. It is flexible.', 'D. It has no distractions.'], correctAnswer: 'C. It is flexible.' },
            { id: 'l8q2', type: 'MCQ', question: 'What does Khoa miss about traditional learning?', options: ['A. The homework', 'B. The flexibility', 'C. The online resources', 'D. The direct interaction'], correctAnswer: 'D. The direct interaction' }
        ]
    }
];
const WRITING_DATA_UNIT_8: WritingTask[] = [
    {
        id: 'w-u8-1', type: WritingTaskType.PARAGRAPH, title: 'Task 1: Paragraph Writing',
        instruction: 'Write a 150-word paragraph about the advantages and disadvantages of online learning.',
        content: {
            prompt: 'Discuss the pros and cons of studying online compared to studying in a traditional classroom.',
            guidelines: ['Introduce online learning.', 'Mention at least one advantage (e.g., flexibility).', 'Mention at least one disadvantage (e.g., lack of interaction, requires self-discipline).', 'Conclude with your personal opinion.'],
        },
        modelAnswer: 'Online learning has become a popular alternative to traditional education, and it offers both advantages and disadvantages. The biggest benefit is flexibility. Students who learn online can access course materials and lectures at any time, which allows them to study at their own pace and balance their studies with other commitments. However, a major drawback is the lack of face-to-face interaction. This can make it difficult to ask questions and discuss ideas with teachers and classmates, which is an important part of learning. Furthermore, online learning requires a high level of self-discipline and motivation. In my opinion, while online learning is very convenient, a blended learning model, which combines both online and in-person elements, is the most effective approach.'
    }
];
const SPEAKING_TASKS_DATA_UNIT_8: SpeakingTask[] = [
    {
        id: 's-u8-1',
        title: 'Task 1: Your Learning Style',
        instruction: 'Talk with the AI tutor about how you prefer to learn.',
        suggestedPrompts: [
            "Do you prefer learning online or in a traditional classroom? Why?",
            "What are some educational apps or websites you find useful?",
            "What do you think is the best thing about e-learning?",
            "What is the biggest challenge of e-learning for you?",
            "Do you like learning in a group or by yourself?",
            "What makes a good teacher, in your opinion?",
            "How has technology changed the way you study?",
            "Do you use the internet to do research for school? How?"
        ],
        systemInstruction: 'You are an English tutor discussing learning styles. Encourage the student to compare different ways of learning. Use vocabulary like "flexible," "interactive," and "virtual classroom." Ask for their personal experiences and opinions. For example, "What works best for you and why?".'
    }
];
const TEST_YOURSELF_DATA_UNIT_8: TestYourselfData = {
    vocabulary: [
        { id: 't8v1', part: 'Vocabulary', type: 'MCQ', question: 'Learning that uses both online and face-to-face teaching is called ______. ', options: ['A. virtual learning', 'B. blended learning', 'C. digital learning', 'D. interactive learning'], correctAnswer: 'B. blended learning' },
        { id: 't8v2', part: 'Vocabulary', type: 'MCQ', question: 'An online seminar where people can participate and discuss is a ______. ', options: ['A. podcast', 'B. video', 'C. webinar', 'D. classroom'], correctAnswer: 'C. webinar' },
    ],
    grammar: [
        { id: 't8g1', part: 'Grammar', type: 'MCQ', question: 'This is the platform ______ we hold our weekly webinars.', options: ['A. which', 'B. who', 'C. where', 'D. whose'], correctAnswer: 'C. where' },
        { id: 't8g2', part: 'Grammar', type: 'MCQ', question: 'The student ______ presentation was the best received a prize.', options: ['A. which', 'B. who', 'C. where', 'D. whose'], correctAnswer: 'D. whose' }
    ],
    listening: {
        transcript: 'I have just finished an online course on graphic design, which was a fantastic experience. The course, which was offered by a university in the UK, allowed me to learn from experts. The virtual classroom where we had our lessons was very interactive. The teacher who taught the main module was very helpful. The best part was the flexibility. I could watch the lectures at any time that suited me.',
        questions: [
            { id: 't8l1', part: 'Listening', type: 'TF', question: 'The speaker disliked the online course.', correctAnswer: 'False' },
            { id: 't8l2', part: 'Listening', type: 'TF', question: 'The main benefit for the speaker was the low cost.', correctAnswer: 'False' }
        ]
    },
    writing: [
        { id: 't8w1', part: 'Writing', type: 'REWRITE', question: 'She is a great teacher. She makes learning fun. (Combine with "who")', correctAnswer: 'She is a great teacher who makes learning fun.' }
    ],
    closingMessage: '💻 Fantastic! You’ve completed Test Yourself – Unit 8. The future of learning is in your hands!'
};
// --- END OF UNIT 8 DATA ---


// --- MOCK TEST DATA ---
const MOCK_TEST_1: MockTest = {
    id: 'mt1',
    title: 'Midterm Mock Test 1 (Units 1-5)',
    listening: {
        title: 'I. LISTENING (2.0 points)',
        transcript: 'Part 1 is a conversation. Anna: Hi Ben. What are you reading? Ben: It’s an article about how families have changed. It says that in the past, most families were extended, with grandparents, parents, and children living together. The father was usually the only breadwinner. Anna: That’s different from my family. Both my parents work, and we share the household chores. Ben: Mine too. The article says that the nuclear family is more common now. And the generation gap can be a problem. Anna: Yes, my grandma sometimes doesn’t understand my taste in music! Ben: Haha, I know that feeling. Part 2 is a talk. Protecting our environment is one of the most important challenges we face. Our planet is suffering from pollution, deforestation, and climate change. If we don’t act now, the future will be very different. What can we do? First, we can reduce waste by recycling and reusing things. Second, we should conserve energy by turning off lights. Finally, if we all work together, we can make a difference. Every small action helps.',
        part1: {
            type: 'TF',
            questions: [
                { id: 'mt1-l1', statement: 'In the past, the father was often the only breadwinner.' },
                { id: 'mt1-l2', statement: 'Anna’s family is an extended family.' },
                { id: 'mt1-l3', statement: 'The nuclear family is less common now.' },
                { id: 'mt1-l4', statement: 'Anna and her grandma have the same taste in music.' },
            ],
        },
        part2: {
            type: 'GAP_FILL',
            blanks: 4,
        }
    },
    cloze1: {
        id: 'mt1-c1',
        passage: 'Music is a powerful form of art that can affect our emotions. A song can make you feel happy, sad, or energetic. The part of the song that you often remember is the (9) ______, which is the main tune. The words of a song are called the (10) ______. Many people enjoy (11) ______ live music at a (12) ______ because the atmosphere is exciting. There are many different styles, or (13) ______, of music, like pop, rock, and jazz. A song that is very popular and successful is called a (14) ______. ',
        options: {
            '9': ['A. melody', 'B. rhythm', 'C. beat', 'D. album'],
            '10': ['A. stories', 'B. poems', 'C. lyrics', 'D. notes'],
            '11': ['A. to listen', 'B. listening to', 'C. listen', 'D. listened'],
            '12': ['A. cinema', 'B. theater', 'C. museum', 'D. concert'],
            '13': ['A. types', 'B. kinds', 'C. genres', 'D. forms'],
            '14': ['A. hit', 'B. performance', 'C. show', 'D. band']
        }
    },
    cloze2: {
        id: 'mt1-c2',
        passage: 'Volunteering is a wonderful way to help your (15) ______. Many people choose to work for a (16) ______ organisation, which is a group that helps people in need. You can (17) ______ your time or money. For example, some students help disadvantaged children with their homework, while others participate in environmental projects. These activities are very (18) ______, as they give you a sense of purpose. By volunteering, you can (19) ______ a real difference in the world. It is an experience that (20) ______ everyone.',
        options: {
            '15': ['A. family', 'B. career', 'C. community', 'D. school'],
            '16': ['A. business', 'B. profit', 'C. company', 'D. charity'],
            '17': ['A. donate', 'B. spend', 'C. sell', 'D. buy'],
            '18': ['A. difficult', 'B. boring', 'C. meaningful', 'D. expensive'],
            '19': ['A. do', 'B. make', 'C. have', 'D. get'],
            '20': ['A. benefits', 'B. harms', 'C. costs', 'D. pays']
        }
    },
    sentenceArrangement: [
        {id: 'mt1-sa1', sentences: ['A. It’s important to reduce, reuse, and recycle.', 'B. How can we protect the environment?', 'C. For example, you should use a reusable water bottle.', 'D. These three actions help to conserve resources.']},
        {id: 'mt1-sa2', sentences: ['A. It was invented by Alexander Fleming.', 'B. It has saved millions of lives.', 'C. Penicillin is a very important invention.', 'D. He discovered it by accident in 1928.']}
    ],
    reading: {
        passage: 'The smartphone is an invention that has completely changed our lives. Before the smartphone, people used different devices for different tasks. They had a phone for calling, a camera for taking pictures, and a map for finding directions. Now, a smartphone combines all these functions and many more into one portable device. One of the biggest benefits is communication. We can easily stay in touch with friends and family through calls, messages, and social media. However, there are also drawbacks. Some people argue that we have become too dependent on our smartphones. They can be a major distraction from work or study, and spending too much time looking at a screen can be bad for our health.',
        questions: [
            { id: 'mt1-r1', question: 'What is the main idea of the passage?', options: ['A. Smartphones are bad for your health.', 'B. Smartphones are a useful but have drawbacks.', 'C. How to use a smartphone.', 'D. The history of the camera.'] },
            { id: 'mt1-r2', question: 'What did people use before smartphones?', options: ['A. One device for everything.', 'B. Nothing.', 'C. Different devices for different tasks.', 'D. Only cameras.'] },
            { id: 'mt1-r3', question: 'The word "portable" means...', options: ['A. easy to carry.', 'B. expensive.', 'C. difficult to use.', 'D. beautiful.'] },
            { id: 'mt1-r4', question: 'What is mentioned as a drawback of smartphones?', options: ['A. They help communication.', 'B. They are not portable.', 'C. They can be a distraction.', 'D. They cannot take pictures.'] }
        ]
    },
    writingPart1: [
        {id: 'mt1-w1', prompt: 'I started this volunteer project two months ago. -> I have...'},
        {id: 'w-u5-2-s1', prompt: 'They built this community centre in 2010. (Passive) -> This community centre...'}
    ],
    writingPart2: {
        prompt: 'Write a paragraph (about 120 words) about an invention that you think is useful.'
    },
    answerKey: {
        listening: { part1: ['True', 'False', 'False', 'False'], part2: ['pollution', 'deforestation', 'conserve', 'together'] },
        useOfEnglish: {
            cloze1: ['A', 'C', 'B', 'D', 'C', 'A'],
            cloze2: ['C', 'D', 'A', 'C', 'B', 'A'],
            arrangement: ['B-A-C-D', 'C-A-D-B']
        },
        reading: ['B', 'C', 'A', 'C'],
        writing: {
            part1: ['I have worked on this volunteer project for two months.', 'This community centre was built in 2010.'],
            part2: 'The smartphone is a very useful invention. It allows me to do many things, like communicate with friends, study, and entertain myself. I can use it to call my family, search for information for my homework, and listen to music. It is very convenient because it is small and portable. However, I think I sometimes spend too much time on it.'
        }
    }
};

export const MOCK_TESTS_DATA: MockTest[] = [MOCK_TEST_1];
// --- END MOCK TEST DATA ---


// --- AGGREGATED DATA ---
const VOCABULARY_DATA = {
    unit1: VOCABULARY_DATA_UNIT_1,
    unit2: VOCABULARY_DATA_UNIT_2,
    unit3: VOCABULARY_DATA_UNIT_3,
    unit4: VOCABULARY_DATA_UNIT_4,
    unit5: VOCABULARY_DATA_UNIT_5,
    unit6: VOCABULARY_DATA_UNIT_6,
    unit7: VOCABULARY_DATA_UNIT_7,
    unit8: VOCABULARY_DATA_UNIT_8,
};
const GRAMMAR_DATA = {
    unit1: GRAMMAR_DATA_UNIT_1,
    unit2: GRAMMAR_DATA_UNIT_2,
    unit3: GRAMMAR_DATA_UNIT_3,
    unit4: GRAMMAR_DATA_UNIT_4,
    unit5: GRAMMAR_DATA_UNIT_5,
    unit6: GRAMMAR_DATA_UNIT_6,
    unit7: GRAMMAR_DATA_UNIT_7,
    unit8: GRAMMAR_DATA_UNIT_8,
};
const READING_DATA = {
    unit1: READING_DATA_UNIT_1,
    unit2: READING_DATA_UNIT_2,
    unit3: READING_DATA_UNIT_3,
    unit4: READING_DATA_UNIT_4,
    unit5: READING_DATA_UNIT_5,
    unit6: READING_DATA_UNIT_6,
    unit7: READING_DATA_UNIT_7,
    unit8: READING_DATA_UNIT_8,
};
const LISTENING_DATA = {
    unit1: LISTENING_DATA_UNIT_1,
    unit2: LISTENING_DATA_UNIT_2,
    unit3: LISTENING_DATA_UNIT_3,
    unit4: LISTENING_DATA_UNIT_4,
    unit5: LISTENING_DATA_UNIT_5,
    unit6: LISTENING_DATA_UNIT_6,
    unit7: LISTENING_DATA_UNIT_7,
    unit8: LISTENING_DATA_UNIT_8,
};
const WRITING_DATA = {
    unit1: WRITING_DATA_UNIT_1,
    unit2: WRITING_DATA_UNIT_2,
    unit3: WRITING_DATA_UNIT_3,
    unit4: WRITING_DATA_UNIT_4,
    unit5: WRITING_DATA_UNIT_5,
    unit6: WRITING_DATA_UNIT_6,
    unit7: WRITING_DATA_UNIT_7,
    unit8: WRITING_DATA_UNIT_8,
};
const SPEAKING_TASKS_DATA = {
    unit1: SPEAKING_TASKS_DATA_UNIT_1,
    unit2: SPEAKING_TASKS_DATA_UNIT_2,
    unit3: SPEAKING_TASKS_DATA_UNIT_3,
    unit4: SPEAKING_TASKS_DATA_UNIT_4,
    unit5: SPEAKING_TASKS_DATA_UNIT_5,
    unit6: SPEAKING_TASKS_DATA_UNIT_6,
    unit7: SPEAKING_TASKS_DATA_UNIT_7,
    unit8: SPEAKING_TASKS_DATA_UNIT_8,
};
export const TEST_YOURSELF_DATA: Record<string, TestYourselfData> = {
    unit1: TEST_YOURSELF_DATA_UNIT_1,
    unit2: TEST_YOURSELF_DATA_UNIT_2,
    unit3: TEST_YOURSELF_DATA_UNIT_3,
    unit4: TEST_YOURSELF_DATA_UNIT_4,
    unit5: TEST_YOURSELF_DATA_UNIT_5,
    unit6: TEST_YOURSELF_DATA_UNIT_6,
    unit7: TEST_YOURSELF_DATA_UNIT_7,
    unit8: TEST_YOURSELF_DATA_UNIT_8,
};

export const UNIT_DATA = {
    vocabulary: VOCABULARY_DATA,
    grammar: GRAMMAR_DATA,
    reading: READING_DATA,
    listening: LISTENING_DATA,
    writing: WRITING_DATA,
    speaking: SPEAKING_TASKS_DATA,
    testYourself: TEST_YOURSELF_DATA,
};