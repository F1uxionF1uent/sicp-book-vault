---
title: "SICP — Chapter 4: Metalinguistic Abstraction"
lang: en
tags: [sicp, chapter-4]
---

# Chapter 4

<!-- uri: book://sicp/ch4/sec4/p1 -->

## 4 · Metalinguistic Abstraction

> [!summary] Takeaway
> Metalinguistic Abstraction

**Key:** Metalinguistic Abstraction The source illustrates metalinguistic abstraction.

<details><summary>Brief (verbatim)</summary>

- Metalinguistic Abstraction

</details>

<details><summary>Full source</summary>

Metalinguistic Abstraction

</details>

<!-- uri: book://sicp/ch4/sec4/p2 -->

## 4 · It's in

> [!summary] Takeaway
> It's in words that the magic is – Abracadabra, Open Sesame, and the rest – but the magic words in one story aren't magical in the next.

**Key:** It's in words that the magic is – Abracadabra, Open Sesame, and the rest – but the magic words in one story aren't magical in the next. The real magic is to understand which words work, and when, and for what; the trick is to learn the trick. ...

<details><summary>Brief (verbatim)</summary>

- It's in words that the magic is – Abracadabra, Open Sesame, and the rest – but the magic words in one story aren't magical in the next.
- The real magic is to understand which words work, and when, and for what; the trick is to learn the trick. ...

</details>

<details><summary>Full source</summary>

... It's in words that the magic
is – [[Abracadabra]], Open Sesame, [[and]] the rest – [[but]] the magic words in
[[one]] story aren't magical in the [[next]].  The real magic is to understand
which words work, [[and]] when, [[and]] for what; the trick is to learn the
trick. ... [[And]] those words [[are]] made from the letters of [[our]]
alphabet: a couple-dozen squiggles we can [[draw]] with the pen.  This is
the key!  [[And]] the treasure, too, if we can only [[get]] [[our]] hands on it!
It's as if – as if the key to the treasure is the treasure!

</details>

<!-- uri: book://sicp/ch4/sec4/p3 -->

## 4 · John Barth, Chimera

> [!summary] Takeaway
> John Barth, Chimera

**Key:** John Barth, Chimera The source illustrates john barth, chimera.

<details><summary>Brief (verbatim)</summary>

- John Barth, Chimera

</details>

<details><summary>Full source</summary>

[[John Barth]], [[Chimera]]

</details>

<!-- uri: book://sicp/ch4/sec4/p4 -->

## 4 · In our study

> [!summary] Takeaway
> In our study of program design, we have seen that expert programmers control the complexity of their designs with the same general techniques used by designers of all complex systems.

**Key:** In our study of program design, we have seen that expert programmers control the complexity of their designs with the same general techniques used by designers of all complex systems. They combine primitive elements to form compound objects, they abstract compound objects to form higher-level building blocks, and they preserve modularity by adopting appropriate large-scale views of system structure.

<details><summary>Brief (verbatim)</summary>

- In our study of program design, we have seen that expert programmers control the complexity of their designs with the same general techniques used by designers of all complex systems.
- They combine primitive elements to form compound objects, they abstract compound objects to form higher-level building blocks, and they preserve modularity by adopting appropriate large-scale views of system structure.

</details>

<details><summary>Full source</summary>

In [[our]] study of program [[design]], we have seen that expert programmers
control the complexity of [[their]] designs with the same general
techniques used by designers of all complex systems.  [[They]] combine
primitive [[elements]] to form [[compound]] [[objects]], [[they]] [[abstract]] [[compound]]
[[objects]] to form [[higher-level]] [[building]] blocks, [[and]] [[they]] preserve
[[modularity]] by adopting appropriate [[large-scale]] views of system
structure.  In illustrating these techniques, we have used [[Lisp]] as a
language for describing [[processes]] [[and]] for [[constructing]] [[computational]]
[[data]] [[objects]] [[and]] [[processes]] to model complex phenomena in the real
world.  However, as we confront increasingly complex problems, we will
[[find]] that [[Lisp]], or [[indeed]] [[any]] fixed programming language, is not
sufficient for [[our]] needs.  We must constantly turn to new languages in
order to express [[our]] ideas more effectively.  [[Establishing]] new
languages is a powerful strategy for controlling complexity in
engineering [[design]]; we can [[often]] enhance [[our]] ability to deal with a
complex problem by adopting a new language that enables us to [[describe]]
([[and]] [[hence]] to [[think]] about) the problem in a different way, [[using]]
primitives, means of combination, [[and]] means of abstraction that [[are]]
particularly well suited to the problem at hand. 1

</details>

<!-- uri: book://sicp/ch4/sec4/p5 -->

## 4 · Programming is endowed

> [!summary] Takeaway
> Programming is endowed with a multitude of languages.

**Key:** Programming is endowed with a multitude of languages. There are physical languages, such as the machine languages for particular computers.

<details><summary>Brief (verbatim)</summary>

- Programming is endowed with a multitude of languages.
- There are physical languages, such as the machine languages for particular computers.

</details>

<details><summary>Full source</summary>

Programming is endowed with a multitude of languages.  There [[are]]
physical languages, such as the machine languages for particular
[[computers]].  These languages [[are]] concerned with the representation of
[[data]] [[and]] control in [[terms]] of individual bits of storage [[and]] primitive
machine instructions.  The [[machine-language]] programmer is concerned
with [[using]] the [[given]] hardware to erect systems [[and]] utilities for the
efficient implementation of resource-limited computations.  [[High-level]]
languages, erected on a [[machine-language]] substrate, hide concerns
about the representation of [[data]] as [[collections]] of bits [[and]] the
representation of [[programs]] as [[sequences]] of primitive instructions.
These languages have means of combination [[and]] abstraction, such as
procedure definition, that [[are]] appropriate to the [[larger-scale]]
organization of systems.

</details>

<!-- uri: book://sicp/ch4/sec4/p6 -->

## 4 · Metalinguistic abstraction – establishing

> [!summary] Takeaway
> Metalinguistic abstraction – establishing new languages – plays an important role in all branches of engineering design.

**Key:** Metalinguistic abstraction – establishing new languages – plays an important role in all branches of engineering design. It is particularly important to computer programming, because in programming not only can we formulate new languages but we can also implement these languages by constructing evaluators.

<details><summary>Brief (verbatim)</summary>

- Metalinguistic abstraction – establishing new languages – plays an important role in all branches of engineering design.
- It is particularly important to computer programming, because in programming not only can we formulate new languages but we can also implement these languages by constructing evaluators.

</details>

<details><summary>Full source</summary>

Metalinguistic abstraction – [[establishing]] new
languages – plays an important role in all branches of engineering
[[design]].  It is particularly important to [[computer programming]], because
in programming not only can we [[formulate]] new languages [[but]] we can also
[[implement]] these languages by [[constructing]] evaluators.  An evaluator (or interpreter ) for a programming language is a procedure
that, when applied to an expression of the language, performs the
actions required to [[evaluate]] that expression.

</details>

<!-- uri: book://sicp/ch4/sec4/p7 -->

## 4 · It is no

> [!summary] Takeaway
> It is no exaggeration to regard this as the most fundamental idea in programming:

**Key:** It is no exaggeration to regard this as the most fundamental idea in programming: The source illustrates it is no.

<details><summary>Brief (verbatim)</summary>

- It is no exaggeration to regard this as the most fundamental idea in programming:

</details>

<details><summary>Full source</summary>

It is no exaggeration to regard this as the most fundamental idea in
programming:

</details>

<!-- uri: book://sicp/ch4/sec4/p8 -->

## 4 · The evaluator, which

> [!summary] Takeaway
> The evaluator, which determines the meaning of expressions in a programming language, is just another program.

**Key:** The evaluator, which determines the meaning of expressions in a programming language, is just another program. The source illustrates the evaluator, which.

<details><summary>Brief (verbatim)</summary>

- The evaluator, which determines the meaning of expressions in a programming language, is just another program.

</details>

<details><summary>Full source</summary>

The evaluator, which determines the meaning of expressions in a
programming language, is [[just]] [[another]] program.

</details>

<!-- uri: book://sicp/ch4/sec4/p9 -->

## 4 · In fact, we

> [!summary] Takeaway
> In fact, we can regard almost any program as the evaluator for some language.

**Key:** In fact, we can regard almost any program as the evaluator for some language. For instance, the polynomial manipulation system of section 2.5.3 embodies the rules of polynomial arithmetic and implements them in terms of operations on list-structured data.

<details><summary>Brief (verbatim)</summary>

- In fact, we can regard almost any program as the evaluator for some language.
- For instance, the polynomial manipulation system of section 2.5.3 embodies the rules of polynomial arithmetic and implements them in terms of operations on list-structured data.

</details>

<details><summary>Full source</summary>

In fact, we can regard [[almost]] [[any]] program as the evaluator for some
language.  For instance, the [[polynomial]] manipulation system of
[[section]] 2.5.3 embodies the [[rules]] of [[polynomial]]
arithmetic [[and]] implements them in [[terms]] of operations on
[[list-structured]] [[data]].  If we [[augment]] this system with [[procedures]] to
[[read]] [[and]] print [[polynomial]] expressions, we have the core of a
[[special-purpose]] language for [[dealing]] with problems in symbolic
[[mathematics]].  The [[digital-logic]] simulator of
[[section]] 3.3.4 [[and]] the constraint propagator of
[[section]] 3.3.5 [[are]] legitimate languages in [[their]] own
right, each with [[its]] own primitives, means of combination, [[and]] means
of abstraction.  Seen from this perspective, the [[technology]] for coping
with [[large-scale]] [[computer]] systems merges with the [[technology]] for
[[building]] new [[computer languages]], [[and]] [[computer science]] itself becomes
no more ([[and]] no less) than the discipline of [[constructing]] appropriate
descriptive languages.

</details>

<!-- uri: book://sicp/ch4/sec4/p10 -->

## 4 · We now embark

> [!summary] Takeaway
> We now embark on a tour of the technology by which languages are established in terms of other languages.

**Key:** We now embark on a tour of the technology by which languages are established in terms of other languages. In this chapter we shall use Lisp as a base, implementing evaluators as Lisp procedures.

<details><summary>Brief (verbatim)</summary>

- We now embark on a tour of the technology by which languages are established in terms of other languages.
- In this chapter we shall use Lisp as a base, implementing evaluators as Lisp procedures.

</details>

<details><summary>Full source</summary>

We now embark on a tour of the [[technology]] by which languages [[are]]
established in [[terms]] of other languages.  In this chapter we shall [[use]]
[[Lisp]] as a base, [[implementing]] evaluators as [[Lisp]] [[procedures]]. [[Lisp]] is
particularly well suited to this task, because of [[its]] ability to
represent [[and]] manipulate symbolic expressions.  We will take the first
step in understanding [[how]] languages [[are]] implemented by [[building]] an
evaluator for [[Lisp]] itself.  The language implemented by [[our]] evaluator
will be a subset of the [[Scheme]] dialect of [[Lisp]] that we [[use]] in this
[[book]].  [[Although]] the evaluator described in this chapter is written for
a particular dialect of [[Lisp]], it contains the essential structure of
an evaluator for [[any]] [[expression-oriented]] language designed for writing
[[programs]] for a sequential machine.  (In fact, most language processors
contain, deep [[within]] them, a little “[[Lisp]]” evaluator.)  The
evaluator has been simplified for the purposes of illustration [[and]]
discussion, [[and]] some features have been left out that would be
important to include in a [[production-quality]] [[Lisp]] system.
[[Nevertheless]], this simple evaluator is adequate to [[execute]] most of the
[[programs]] in this [[book]]. 2

</details>

<!-- uri: book://sicp/ch4/sec4/p11 -->

## 4 · An important advantage

> [!summary] Takeaway
> An important advantage of making the evaluator accessible as a Lisp program is that we can implement alternative evaluation rules by describing these as modifications to the evaluator program.

**Key:** An important advantage of making the evaluator accessible as a Lisp program is that we can implement alternative evaluation rules by describing these as modifications to the evaluator program. One place where we can use this power to good effect is to gain extra control over the ways in which computational models embody the notion of time, which was so central to the discussion in chapter 3.

<details><summary>Brief (verbatim)</summary>

- An important advantage of making the evaluator accessible as a Lisp program is that we can implement alternative evaluation rules by describing these as modifications to the evaluator program.
- One place where we can use this power to good effect is to gain extra control over the ways in which computational models embody the notion of time, which was so central to the discussion in chapter 3.

</details>

<details><summary>Full source</summary>

An important advantage of making the evaluator accessible as a [[Lisp]]
program is that we can [[implement]] alternative [[evaluation]] [[rules]] by
describing these as modifications to the evaluator program.  [[One]] place
where we can [[use]] this power to good effect is to gain extra control
over the ways in which [[computational]] models embody the notion of time,
which was so central to the discussion in chapter 3.  There, we
mitigated some of the complexities of state [[and]] [[assignment]] by [[using]]
[[streams]] to decouple the representation of time in the world from time
in the [[computer]].  [[Our]] [[stream]] [[programs]], however, were
[[sometimes]] cumbersome, because [[they]] were constrained by
the [[applicative-order]] [[evaluation]] of [[Scheme]].
In [[section]] 4.2 , we'll [[change]]
the underlying language to provide for a more elegant approach, by modifying
the evaluator to provide for [[normal-order]] [[evaluation]] .

</details>

<!-- uri: book://sicp/ch4/sec4/p12 -->

## 4 · Section 4.3

> [!summary] Takeaway
> Section 4.3 implements a more ambitious linguistic change, whereby expressions have many values, rather than just a single value.

**Key:** Section 4.3 implements a more ambitious linguistic change, whereby expressions have many values, rather than just a single value. In this language of nondeterministic computing , it is natural to express processes that generate all possible values for expressions and then search for those values that satisfy certain constraints.

<details><summary>Brief (verbatim)</summary>

- Section 4.3 implements a more ambitious linguistic change, whereby expressions have many values, rather than just a single value.
- In this language of nondeterministic computing , it is natural to express processes that generate all possible values for expressions and then search for those values that satisfy certain constraints.

</details>

<details><summary>Full source</summary>

[[Section]] 4.3 implements a more
ambitious linguistic [[change]], whereby expressions have many values,
[[rather]] than [[just]] a single value.  In this language of [[nondeterministic]] [[computing]] , it is natural to express [[processes]] that
generate all possible values for expressions [[and]] then search for those
values that satisfy certain [[constraints]].  In [[terms]] of models of
[[computation]] [[and]] time, this is [[like]] [[having]] time [[branch]] into a set of
“possible futures” [[and]] then searching for appropriate time lines.
With [[our]] [[nondeterministic]] evaluator, keeping track of multiple values
[[and]] performing searches [[are]] handled automatically by the underlying
mechanism of the language.

</details>

<!-- uri: book://sicp/ch4/sec4/p13 -->

## 4 · In section 4

> [!summary] Takeaway
> In section 4.4 we implement a logic-programming language in which knowledge is expressed in terms of relations, rather than in terms of computations with inputs and outputs.

**Key:** In section 4.4 we implement a logic-programming language in which knowledge is expressed in terms of relations, rather than in terms of computations with inputs and outputs. Even though this makes the language drastically different from Lisp, or indeed from any conventional language, we will see that the logic-programming evaluator shares the essential structure of the Lisp evaluator.

<details><summary>Brief (verbatim)</summary>

- In section 4.4 we implement a logic-programming language in which knowledge is expressed in terms of relations, rather than in terms of computations with inputs and outputs.
- Even though this makes the language drastically different from Lisp, or indeed from any conventional language, we will see that the logic-programming evaluator shares the essential structure of the Lisp evaluator.

</details>

<details><summary>Full source</summary>

In [[section]] 4.4 we [[implement]] a [[logic]]-programming language in which knowledge is expressed in [[terms]]
of relations, [[rather]] than in [[terms]] of computations with inputs [[and]]
outputs.  [[Even]] though this makes the language drastically different
from [[Lisp]], or [[indeed]] from [[any]] conventional language, we will [[see]] that
the [[logic]]-programming evaluator shares the essential structure of the
[[Lisp]] evaluator.

</details>

<!-- uri: book://sicp/ch4/sec4/p14 -->

## 4 · 1 The same

> [!summary] Takeaway
> 1 The same idea is pervasive throughout all of engineering.

**Key:** 1 The same idea is pervasive throughout all of engineering. For example, electrical engineers use many different languages for describing circuits.

<details><summary>Brief (verbatim)</summary>

- 1 The same idea is pervasive throughout all of engineering.
- For example, electrical engineers use many different languages for describing circuits.

</details>

<details><summary>Full source</summary>

1 The same idea
is pervasive throughout all of engineering.  For example, [[electrical]]
[[engineers]] [[use]] many different languages for describing [[circuits]].  [[Two]]
of these [[are]] the language of [[electrical]] networks [[and]] the
language of [[electrical]] systems .  The network language emphasizes
the physical [[modeling]] of devices in [[terms]] of discrete [[electrical]]
[[elements]].  The primitive [[objects]] of the network language [[are]] primitive
[[electrical]] components such as resistors, capacitors, inductors, [[and]]
transistors, which [[are]] characterized in [[terms]] of physical variables
called voltage [[and]] current.  When describing [[circuits]] in the network
language, the engineer is concerned with the physical characteristics
of a [[design]].  In [[contrast]], the primitive [[objects]] of the system
language [[are]] [[signal-processing]] modules such as filters [[and]] amplifiers.
Only the functional behavior of the modules is relevant, [[and]] signals
[[are]] manipulated without concern for [[their]] physical realization as
voltages [[and]] currents.  The system language is erected on the network
language, in the sense that the [[elements]] of [[signal-processing]] systems
[[are]] constructed from [[electrical]] networks.  [[Here]], however, the concerns
[[are]] with the [[large-scale]] organization of [[electrical]] devices to solve a
[[given]] [[application]] problem; the physical feasibility of the parts is
assumed.  This layered collection of languages is [[another]] example of
the stratified [[design]] technique illustrated by the picture
language of [[section]] 2.2.4 . 2 The most important features that [[our]] evaluator leaves out
[[are]] [[mechanisms]] for handling [[errors]] [[and]] supporting debugging.  For a
more extensive discussion of evaluators, [[see]] [[Friedman]], Wand, [[and]] [[Haynes]]
1992, which gives an exposition of programming languages that proceeds
via a sequence of evaluators written in [[Scheme]].

</details>

<!-- uri: book://sicp/ch4/sec4.1/p1 -->

## 4.1 · Our evaluator for

> [!summary] Takeaway
> Our evaluator for Lisp will be implemented as a Lisp program.

**Key:** Our evaluator for Lisp will be implemented as a Lisp program. It may seem circular to think about evaluating Lisp programs using an evaluator that is itself implemented in Lisp.

<details><summary>Brief (verbatim)</summary>

- Our evaluator for Lisp will be implemented as a Lisp program.
- It may seem circular to think about evaluating Lisp programs using an evaluator that is itself implemented in Lisp.

</details>

<details><summary>Full source</summary>

[[Our]] evaluator for [[Lisp]] will be implemented as a [[Lisp]] program.  It may
seem circular to [[think]] about evaluating [[Lisp]] [[programs]] [[using]] an
evaluator that is itself implemented in [[Lisp]].  However, [[evaluation]] is
a process, so it is appropriate to [[describe]] the [[evaluation]] process
[[using]] [[Lisp]], which, after all, is [[our]] tool for describing
[[processes]]. 3 An evaluator that is written in the same language that it evaluates is said to be metacircular .

</details>

<!-- uri: book://sicp/ch4/sec4.1/p2 -->

## 4.1 · The metacircular evaluator

> [!summary] Takeaway
> The metacircular evaluator is essentially a Scheme formulation of the environment model of evaluation described in section 3.2 .

**Key:** The metacircular evaluator is essentially a Scheme formulation of the environment model of evaluation described in section 3.2 . Recall that the model has two basic parts:

<details><summary>Brief (verbatim)</summary>

- The metacircular evaluator is essentially a Scheme formulation of the environment model of evaluation described in section 3.2 .
- Recall that the model has two basic parts:

</details>

<details><summary>Full source</summary>

The metacircular evaluator is essentially a [[Scheme]] formulation of the
environment model of [[evaluation]] described in
[[section]] 3.2 .  [[Recall]] that the model has [[two]]
basic parts:

</details>

<!-- uri: book://sicp/ch4/sec4.1/p3 -->

## 4.1 · To evaluate a

> [!summary] Takeaway
> To evaluate a combination (a compound expression other than a special form), evaluate the subexpressions and then apply the value of the operator subexpression to the values of the operand subexpressions.

**Key:** To evaluate a combination (a compound expression other than a special form), evaluate the subexpressions and then apply the value of the operator subexpression to the values of the operand subexpressions. To apply a compound procedure to a set of arguments, evaluate the body of the procedure in a new environment.

<details><summary>Brief (verbatim)</summary>

- To evaluate a combination (a compound expression other than a special form), evaluate the subexpressions and then apply the value of the operator subexpression to the values of the operand subexpressions.
- To apply a compound procedure to a set of arguments, evaluate the body of the procedure in a new environment.

</details>

<details><summary>Full source</summary>

1. To [[evaluate]] a combination (a [[compound]] expression other than a
special form), [[evaluate]] the subexpressions [[and]] then [[apply]] the value of
the operator subexpression to the values of the operand
subexpressions. 2. To [[apply]] a [[compound]] procedure to a set of arguments, [[evaluate]] the
body of the procedure in a new environment.  To construct this
environment, [[extend]] the environment [[part]] of the procedure object by a
frame in which the formal parameters of the procedure [[are]] bound to the
arguments to which the procedure is applied.

</details>

<!-- uri: book://sicp/ch4/sec4.1/p4 -->

## 4.1 · These two rules

> [!summary] Takeaway
> These two rules describe the essence of the evaluation process, a basic cycle in which expressions to be evaluated in environments are reduced to procedures to be applied to arguments, which in turn are reduced to new expressions to be evaluated in new environments, and so on, until we get down to symbols, whose values are looked up in the environment, and to primitive procedures, which are applied directly (see figure 4.1 ).

**Key:** These two rules describe the essence of the evaluation process, a basic cycle in which expressions to be evaluated in environments are reduced to procedures to be applied to arguments, which in turn are reduced to new expressions to be evaluated in new environments, and so on, until we get down to symbols, whose values are looked up in the environment, and to primitive procedures, which are applied directly (see figure 4.1 ). 4 This evaluation cycle will be embodied by the interplay between the two critical procedures in the evaluator, eval and apply , which are described in section 4.1.1 (see figure 4.1 ).

<details><summary>Brief (verbatim)</summary>

- These two rules describe the essence of the evaluation process, a basic cycle in which expressions to be evaluated in environments are reduced to procedures to be applied to arguments, which in turn are reduced to new expressions to be evaluated in new environments, and so on, until we get down to symbols, whose values are looked up in the environment, and to primitive procedures, which are applied directly (see figure 4.1 ).
- 4 This evaluation cycle will be embodied by the interplay between the two critical procedures in the evaluator, eval and apply , which are described in section 4.1.1 (see figure 4.1 ).

</details>

<details><summary>Full source</summary>

These [[two]] [[rules]] [[describe]] the essence of the [[evaluation]] process, a
basic cycle in which expressions to be evaluated in environments [[are]]
reduced to [[procedures]] to be applied to arguments, which in turn [[are]]
reduced to new expressions to be evaluated in new environments, [[and]] so
on, until we [[get]] down to symbols, whose values [[are]] looked
up in the environment, [[and]] to primitive [[procedures]], which [[are]] applied
directly ([[see]] [[figure]] 4.1 ). 4 This [[evaluation]] cycle will be embodied by the interplay between the [[two]]
critical [[procedures]] in the evaluator, [[eval]] [[and]] [[apply]] ,
which [[are]] described in [[section]] 4.1.1 ([[see]] [[figure]] 4.1 ).

</details>

<!-- uri: book://sicp/ch4/sec4.1/p5 -->

## 4.1 · The implementation of

> [!summary] Takeaway
> The implementation of the evaluator will depend upon procedures that define the syntax of the expressions to be evaluated.

**Key:** The implementation of the evaluator will depend upon procedures that define the syntax of the expressions to be evaluated. We will use data abstraction to make the evaluator independent of the representation of the language.

<details><summary>Brief (verbatim)</summary>

- The implementation of the evaluator will depend upon procedures that define the syntax of the expressions to be evaluated.
- We will use data abstraction to make the evaluator independent of the representation of the language.

</details>

<details><summary>Full source</summary>

The implementation of the evaluator will depend upon [[procedures]] that
define the syntax of the expressions to be evaluated.  We will
[[use]] [[data]] abstraction to [[make]] the evaluator independent of the
representation of the language.  For example, [[rather]] than committing
to a choice that an [[assignment]] is to be represented by a [[list]]
beginning with the symbol set! we [[use]] an [[abstract]] predicate [[assignment]]? to [[test]] for an [[assignment]], [[and]] we [[use]] [[abstract]]
selectors [[assignment-variable]] [[and]] [[assignment-value]] to
access the parts of an [[assignment]].  Implementation of expressions will
be described in detail in [[section]] 4.1.2 .
There [[are]] also operations, described in
[[section]] 4.1.3 , that specify the
representation of [[procedures]] [[and]] environments.  For example, [[make-procedure]] constructs [[compound]] [[procedures]], [[lookup-variable-value]] accesses the values of variables, [[and]] [[apply-primitive-procedure]] applies a primitive procedure to a [[given]] [[list]]
of arguments.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p1 -->

## 4.1.1 · The evaluation process

> [!summary] Takeaway
> The evaluation process can be described as the interplay between two procedures: eval and apply .

**Key:** The evaluation process can be described as the interplay between two procedures: eval and apply . The source illustrates the evaluation process.

<details><summary>Brief (verbatim)</summary>

- The evaluation process can be described as the interplay between two procedures: eval and apply .

</details>

<details><summary>Full source</summary>

The [[evaluation]] process can be described as the interplay between [[two]]
[[procedures]]: [[eval]] [[and]] [[apply]] .

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p2 -->

## 4.1.1 · Eval takes as

> [!summary] Takeaway
> Eval takes as arguments an expression and an environment.

**Key:** Eval takes as arguments an expression and an environment. It classifies the expression and directs its evaluation.

<details><summary>Brief (verbatim)</summary>

- Eval takes as arguments an expression and an environment.
- It classifies the expression and directs its evaluation.

</details>

<details><summary>Full source</summary>

[[Eval]] takes as arguments an expression [[and]] an environment.  It
classifies the expression [[and]] directs [[its]] [[evaluation]]. [[Eval]] is
structured as a case analysis of the syntactic [[type]] of the expression
to be evaluated.  In order to keep the procedure general, we express
the determination of the [[type]] of an expression [[abstractly]], making no
commitment to [[any]] particular representation for the various types of
expressions.  Each [[type]] of expression has a predicate that tests for
it [[and]] an [[abstract]] means for selecting [[its]] parts.  This [[abstract]]
syntax makes it easy to [[see]] [[how]] we can [[change]] the syntax of the
language by [[using]] the same evaluator, [[but]] with a different collection of
syntax [[procedures]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p3 -->

## 4.1.1 · For self-evaluating expressions

> [!summary] Takeaway
> For self-evaluating expressions, such as numbers, eval returns the expression itself.

**Key:** For self-evaluating expressions, such as numbers, eval returns the expression itself. The source illustrates for self-evaluating expressions.

<details><summary>Brief (verbatim)</summary>

- For self-evaluating expressions, such as numbers, eval returns the expression itself.

</details>

<details><summary>Full source</summary>

For [[self-evaluating]] expressions, such as [[numbers]], [[eval]] returns
the expression itself.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p4 -->

## 4.1.1 · Eval must look

> [!summary] Takeaway
> Eval must look up variables in the environment to find their values.

**Key:** Eval must look up variables in the environment to find their values. The source illustrates eval must look.

<details><summary>Brief (verbatim)</summary>

- Eval must look up variables in the environment to find their values.

</details>

<details><summary>Full source</summary>

[[Eval]] must look up variables in the environment to [[find]] [[their]] values.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p5 -->

## 4.1.1 · For quoted expressions

> [!summary] Takeaway
> For quoted expressions, eval returns the expression that was quoted.

**Key:** For quoted expressions, eval returns the expression that was quoted. The source illustrates for quoted expressions.

<details><summary>Brief (verbatim)</summary>

- For quoted expressions, eval returns the expression that was quoted.

</details>

<details><summary>Full source</summary>

For [[quoted]] expressions, [[eval]] returns the expression that was
[[quoted]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p6 -->

## 4.1.1 · An assignment to

> [!summary] Takeaway
> An assignment to (or a definition of) a variable must recursively call eval to compute the new value to be associated with the variable.

**Key:** An assignment to (or a definition of) a variable must recursively call eval to compute the new value to be associated with the variable. The environment must be modified to change (or create) the binding of the variable.

<details><summary>Brief (verbatim)</summary>

- An assignment to (or a definition of) a variable must recursively call eval to compute the new value to be associated with the variable.
- The environment must be modified to change (or create) the binding of the variable.

</details>

<details><summary>Full source</summary>

An [[assignment]] to (or a definition of) a variable must recursively [[call]] [[eval]] to [[compute]] the new value to be associated with the
variable.  The environment must be modified to [[change]] (or create) the
binding of the variable.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p7 -->

## 4.1.1 · An if expression

> [!summary] Takeaway
> An if expression requires special processing of its parts, so as to evaluate the consequent if the predicate is true, and otherwise to evaluate the alternative.

**Key:** An if expression requires special processing of its parts, so as to evaluate the consequent if the predicate is true, and otherwise to evaluate the alternative. The source illustrates an if expression.

<details><summary>Brief (verbatim)</summary>

- An if expression requires special processing of its parts, so as to evaluate the consequent if the predicate is true, and otherwise to evaluate the alternative.

</details>

<details><summary>Full source</summary>

An if expression requires special processing of [[its]] parts, so as to
[[evaluate]] the consequent if the predicate is true, [[and]] [[otherwise]] to
[[evaluate]] the alternative.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p8 -->

## 4.1.1 · A lambda expression

> [!summary] Takeaway
> A lambda expression must be transformed into an applicable procedure by packaging together the parameters and body specified by the lambda expression with the environment of the evaluation.

**Key:** A lambda expression must be transformed into an applicable procedure by packaging together the parameters and body specified by the lambda expression with the environment of the evaluation. The source illustrates a lambda expression.

<details><summary>Brief (verbatim)</summary>

- A lambda expression must be transformed into an applicable procedure by packaging together the parameters and body specified by the lambda expression with the environment of the evaluation.

</details>

<details><summary>Full source</summary>

A lambda expression must be transformed into an
applicable procedure by packaging together the parameters [[and]] body
specified by the lambda expression with the environment of the
[[evaluation]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p9 -->

## 4.1.1 · A begin expression

> [!summary] Takeaway
> A begin expression requires evaluating its sequence of expressions in the order in which they appear.

**Key:** A begin expression requires evaluating its sequence of expressions in the order in which they appear. The source illustrates a begin expression.

<details><summary>Brief (verbatim)</summary>

- A begin expression requires evaluating its sequence of expressions in the order in which they appear.

</details>

<details><summary>Full source</summary>

A [[begin]] expression requires evaluating [[its]] sequence of
expressions in the order in which [[they]] appear.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p10 -->

## 4.1.1 · A case analysis

> [!summary] Takeaway
> A case analysis ( cond ) is transformed into a nest of if expressions and then evaluated.

**Key:** A case analysis ( cond ) is transformed into a nest of if expressions and then evaluated. The source illustrates a case analysis.

<details><summary>Brief (verbatim)</summary>

- A case analysis ( cond ) is transformed into a nest of if expressions and then evaluated.

</details>

<details><summary>Full source</summary>

A case analysis ( cond ) is transformed into a nest of if expressions [[and]] then evaluated.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p11 -->

## 4.1.1 · For a procedure

> [!summary] Takeaway
> For a procedure application, eval must recursively evaluate the operator part and the operands of the combination.

**Key:** For a procedure application, eval must recursively evaluate the operator part and the operands of the combination. The resulting procedure and arguments are passed to apply , which handles the actual procedure application.

<details><summary>Brief (verbatim)</summary>

- For a procedure application, eval must recursively evaluate the operator part and the operands of the combination.
- The resulting procedure and arguments are passed to apply , which handles the actual procedure application.

</details>

<details><summary>Full source</summary>

For a procedure [[application]], [[eval]] must recursively
[[evaluate]] the operator [[part]] [[and]] the operands of the combination.  The
resulting procedure [[and]] arguments [[are]] passed to [[apply]] , which
handles the actual procedure [[application]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p12 -->

## 4.1.1 · Here is the

> [!summary] Takeaway
> Here is the definition of eval :

**Key:** Here is the definition of eval : The source illustrates here is the.

<details><summary>Brief (verbatim)</summary>

- Here is the definition of eval :

</details>

<details><summary>Full source</summary>

[[Here]] is the definition of [[eval]] :

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p13 -->

## 4.1.1 · define (eval exp

> [!summary] Takeaway
> (define (eval exp env) (cond ((self-evaluating? exp) exp) ((variable? exp) (lookup-variable-value exp env)) ((quoted? exp) (text-of-quotation exp)) ((assignment? exp) (eval-assignment exp env)) ((definition? exp) (eval-definition exp env)) ((if? exp) (eval-if exp env)) ((lambda? exp) (make-procedure (lambda-parameters exp) (lambda-body exp) env)) ((begin? exp) (eval-sequence (begin-actions exp) env)) ((cond? exp) (eval (cond->if exp) env)) ((application? exp) (apply (eval (operator exp) env) (list-of-values (operands exp) env))) (else (error "Unknown expression type -- EVAL" exp))))

**Key:** (define (eval exp env) (cond ((self-evaluating? exp) exp) ((variable? exp) (lookup-variable-value exp env)) ((quoted? exp) (text-of-quotation exp)) ((assignment? exp) (eval-assignment exp env)) ((definition? exp) (eval-definition exp env)) ((if? exp) (eval-if exp env)) ((lambda? exp) (make-procedure (lambda-parameters exp) (lambda-body exp) env)) ((begin? exp) (eval-sequence (begin-actions exp) env)) ((cond? exp) (eval (cond->if exp) env)) ((application? exp) (apply (eval (operator exp) env) (list-of-values (operands exp) env))) (else (error "Unknown expression type -- EVAL" exp)))) The source illustrates define (eval exp.

<details><summary>Brief (verbatim)</summary>

- (define (eval exp env) (cond ((self-evaluating? exp) exp) ((variable? exp) (lookup-variable-value exp env)) ((quoted? exp) (text-of-quotation exp)) ((assignment? exp) (eval-assignment exp env)) ((definition? exp) (eval-definition exp env)) ((if? exp) (eval-if exp env)) ((lambda? exp) (make-procedure (lambda-parameters exp) (lambda-body exp) env)) ((begin? exp) (eval-sequence (begin-actions exp) env)) ((cond? exp) (eval (cond->if exp) env)) ((application? exp) (apply (eval (operator exp) env) (list-of-values (operands exp) env))) (else (error "Unknown expression type -- EVAL" exp))))

</details>

<details><summary>Full source</summary>

(define ([[eval]] [[exp]] [[env]])

  (cond (([[self-evaluating]]? [[exp]]) [[exp]])

        ((variable? [[exp]]) ([[lookup-variable-value]] [[exp]] [[env]]))

        (([[quoted]]? [[exp]]) ([[text-of-quotation]] [[exp]]))

        (([[assignment]]? [[exp]]) ([[eval]]-[[assignment]] [[exp]] [[env]]))

        ((definition? [[exp]]) ([[eval]]-definition [[exp]] [[env]]))

        ((if? [[exp]]) ([[eval-if]] [[exp]] [[env]]))

        ((lambda? [[exp]])

         ([[make-procedure]] ([[lambda-parameters]] [[exp]])

                         ([[lambda-body]] [[exp]])

                         [[env]]))

        (([[begin]]? [[exp]])

         ([[eval-sequence]] ([[begin-actions]] [[exp]]) [[env]]))

        ((cond? [[exp]]) ([[eval]] ([[cond-]]>if [[exp]]) [[env]]))

        (([[application]]? [[exp]])

         ([[apply]] ([[eval]] (operator [[exp]]) [[env]])

                ([[list-of-values]] (operands [[exp]]) [[env]])))

        ([[else]]

         ([[error]] "Unknown expression [[type]] -- [[EVAL]]" [[exp]]))))

</details>

```scheme
(define (eval exp env)

  (cond ((self-evaluating? exp) exp)

        ((variable? exp) (lookup-variable-value exp env))

        ((quoted? exp) (text-of-quotation exp))

        ((assignment? exp) (eval-assignment exp env))

        ((definition? exp) (eval-definition exp env))

        ((if? exp) (eval-if exp env))

        ((lambda? exp)

         (make-procedure (lambda-parameters exp)

                         (lambda-body exp)

                         env))

        ((begin? exp)

         (eval-sequence (begin-actions exp) env))

        ((cond? exp) (eval (cond->if exp) env))

        ((application? exp)

         (apply (eval (operator exp) env)

                (list-of-values (operands exp) env)))

        (else

         (error "Unknown expression type -- EVAL" exp))))
```

<!-- uri: book://sicp/ch4/sec4.1.1/p14 -->

## 4.1.1 · For clarity, eval

> [!summary] Takeaway
> For clarity, eval has been implemented as a case analysis using cond .

**Key:** For clarity, eval has been implemented as a case analysis using cond . The disadvantage of this is that our procedure handles only a few distinguishable types of expressions, and no new ones can be defined without editing the definition of eval .

<details><summary>Brief (verbatim)</summary>

- For clarity, eval has been implemented as a case analysis using cond .
- The disadvantage of this is that our procedure handles only a few distinguishable types of expressions, and no new ones can be defined without editing the definition of eval .

</details>

<details><summary>Full source</summary>

For clarity, [[eval]] has been implemented as a case analysis [[using]] cond .  The disadvantage of this is that [[our]] procedure handles
only a few distinguishable types of expressions, [[and]] no new ones can
be defined without editing the definition of [[eval]] .  In [[most Lisp]]
implementations, dispatching on the [[type]] of an expression is done in a
[[data-directed]] style.  This allows a user to [[add]] new types of
expressions that [[eval]] can distinguish, without modifying the
definition of [[eval]] itself.
([[See]] exercise 4.3 .)

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p15 -->

## 4.1.1 · Apply takes two

> [!summary] Takeaway
> Apply takes two arguments, a procedure and a list of arguments to which the procedure should be applied.

**Key:** Apply takes two arguments, a procedure and a list of arguments to which the procedure should be applied. Apply classifies procedures into two kinds: It calls apply-primitive-procedure to apply primitives; it applies compound procedures by sequentially evaluating the expressions that make up the body of the procedure.

<details><summary>Brief (verbatim)</summary>

- Apply takes two arguments, a procedure and a list of arguments to which the procedure should be applied.
- Apply classifies procedures into two kinds: It calls apply-primitive-procedure to apply primitives; it applies compound procedures by sequentially evaluating the expressions that make up the body of the procedure.

</details>

<details><summary>Full source</summary>

[[Apply]] takes [[two]] arguments, a procedure [[and]] a [[list]] of arguments
to which the procedure should be applied. [[Apply]] classifies
[[procedures]] into [[two]] kinds: It [[calls]] [[apply-primitive-procedure]] to [[apply]] primitives; it applies [[compound]]
[[procedures]] by sequentially evaluating the expressions that
[[make]] up the body of the procedure.  The environment for the
[[evaluation]] of the body of a [[compound]] procedure
is constructed by extending the base environment carried by
the procedure to include a frame that binds the parameters of the
procedure to the arguments to which the procedure is to be applied.
[[Here]] is the definition of [[apply]] :

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p16 -->

## 4.1.1 · define (apply procedure

> [!summary] Takeaway
> (define (apply procedure arguments) (cond ((primitive-procedure? procedure) (apply-primitive-procedure procedure arguments)) ((compound-procedure? procedure) (eval-sequence (procedure-body procedure) (extend-environment (procedure-parameters procedure) arguments (procedure-environment procedure)))) (else (error "Unknown procedure type -- APPLY" procedure))))

**Key:** (define (apply procedure arguments) (cond ((primitive-procedure? procedure) (apply-primitive-procedure procedure arguments)) ((compound-procedure? procedure) (eval-sequence (procedure-body procedure) (extend-environment (procedure-parameters procedure) arguments (procedure-environment procedure)))) (else (error "Unknown procedure type -- APPLY" procedure)))) The source illustrates define (apply procedure.

<details><summary>Brief (verbatim)</summary>

- (define (apply procedure arguments) (cond ((primitive-procedure? procedure) (apply-primitive-procedure procedure arguments)) ((compound-procedure? procedure) (eval-sequence (procedure-body procedure) (extend-environment (procedure-parameters procedure) arguments (procedure-environment procedure)))) (else (error "Unknown procedure type -- APPLY" procedure))))

</details>

<details><summary>Full source</summary>

(define ([[apply]] procedure arguments)

  (cond (([[primitive-procedure]]? procedure)

         ([[apply-primitive-procedure]] procedure arguments))

        (([[compound-procedure]]? procedure)

         ([[eval-sequence]]

           ([[procedure-body]] procedure)

           ([[extend-environment]]

             (procedure-parameters procedure)

             arguments

             (procedure-environment procedure))))

        ([[else]]

         ([[error]]

          "Unknown procedure [[type]] -- [[APPLY]]" procedure))))

</details>

```scheme
(define (apply procedure arguments)

  (cond ((primitive-procedure? procedure)

         (apply-primitive-procedure procedure arguments))

        ((compound-procedure? procedure)

         (eval-sequence

           (procedure-body procedure)

           (extend-environment

             (procedure-parameters procedure)

             arguments

             (procedure-environment procedure))))

        (else

         (error

          "Unknown procedure type -- APPLY" procedure))))
```

<!-- uri: book://sicp/ch4/sec4.1.1/p17 -->

## 4.1.1 · When eval processes

> [!summary] Takeaway
> When eval processes a procedure application, it uses list-of-values to produce the list of arguments to which the procedure is to be applied.

**Key:** When eval processes a procedure application, it uses list-of-values to produce the list of arguments to which the procedure is to be applied. List-of-values takes as an argument the operands of the combination.

<details><summary>Brief (verbatim)</summary>

- When eval processes a procedure application, it uses list-of-values to produce the list of arguments to which the procedure is to be applied.
- List-of-values takes as an argument the operands of the combination.

</details>

<details><summary>Full source</summary>

When [[eval]] [[processes]] a
procedure [[application]], it uses [[list-of-values]] to [[produce]] the
[[list]] of arguments to which the procedure is to be applied. [[List-of-values]] takes as an [[argument]] the operands of the combination.
It evaluates each operand [[and]] returns a [[list]] of the corresponding
values: 5

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p18 -->

## 4.1.1 · define (list-of-values exps

> [!summary] Takeaway
> (define (list-of-values exps env) (if (no-operands? exps) '() (cons (eval (first-operand exps) env) (list-of-values (rest-operands exps) env))))

**Key:** (define (list-of-values exps env) (if (no-operands? exps) '() (cons (eval (first-operand exps) env) (list-of-values (rest-operands exps) env)))) The source illustrates define (list-of-values exps.

<details><summary>Brief (verbatim)</summary>

- (define (list-of-values exps env) (if (no-operands? exps) '() (cons (eval (first-operand exps) env) (list-of-values (rest-operands exps) env))))

</details>

<details><summary>Full source</summary>

(define ([[list-of-values]] exps [[env]])

  (if ([[no-operands]]? exps)

      '()

      ([[cons]] ([[eval]] ([[first-operand]] exps) [[env]])

            ([[list-of-values]] (rest-operands exps) [[env]]))))

</details>

```scheme
(define (list-of-values exps env)

  (if (no-operands? exps)

      '()

      (cons (eval (first-operand exps) env)

            (list-of-values (rest-operands exps) env))))
```

<!-- uri: book://sicp/ch4/sec4.1.1/p19 -->

## 4.1.1 · Eval-if evaluates the

> [!summary] Takeaway
> Eval-if evaluates the predicate part of an if expression in the given environment.

**Key:** Eval-if evaluates the predicate part of an if expression in the given environment. If the result is true, eval-if evaluates the consequent, otherwise it evaluates the alternative:

<details><summary>Brief (verbatim)</summary>

- Eval-if evaluates the predicate part of an if expression in the given environment.
- If the result is true, eval-if evaluates the consequent, otherwise it evaluates the alternative:

</details>

<details><summary>Full source</summary>

[[Eval-if]] evaluates the predicate [[part]] of an if expression
in the [[given]] environment.  If
the result is true, [[eval-if]] evaluates the consequent, [[otherwise]]
it evaluates the alternative:

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p20 -->

## 4.1.1 · define (eval-if exp

> [!summary] Takeaway
> (define (eval-if exp env) (if (true? (eval (if-predicate exp) env)) (eval (if-consequent exp) env) (eval (if-alternative exp) env)))

**Key:** (define (eval-if exp env) (if (true? (eval (if-predicate exp) env)) (eval (if-consequent exp) env) (eval (if-alternative exp) env))) The source illustrates define (eval-if exp.

<details><summary>Brief (verbatim)</summary>

- (define (eval-if exp env) (if (true? (eval (if-predicate exp) env)) (eval (if-consequent exp) env) (eval (if-alternative exp) env)))

</details>

<details><summary>Full source</summary>

(define ([[eval-if]] [[exp]] [[env]])

  (if (true? ([[eval]] ([[if-predicate]] [[exp]]) [[env]]))

      ([[eval]] ([[if-consequent]] [[exp]]) [[env]])

      ([[eval]] ([[if-alternative]] [[exp]]) [[env]])))

</details>

```scheme
(define (eval-if exp env)

  (if (true? (eval (if-predicate exp) env))

      (eval (if-consequent exp) env)

      (eval (if-alternative exp) env)))
```

<!-- uri: book://sicp/ch4/sec4.1.1/p21 -->

## 4.1.1 · The use of

> [!summary] Takeaway
> The use of true? in eval-if highlights the issue of the connection between an implemented language and an implementation language.

**Key:** The use of true? in eval-if highlights the issue of the connection between an implemented language and an implementation language. The if-predicate is evaluated in the language being implemented and thus yields a value in that language.

<details><summary>Brief (verbatim)</summary>

- The use of true? in eval-if highlights the issue of the connection between an implemented language and an implementation language.
- The if-predicate is evaluated in the language being implemented and thus yields a value in that language.

</details>

<details><summary>Full source</summary>

The [[use]] of true? in [[eval-if]] highlights the issue of the
connection between an implemented language [[and]] an implementation
language.  The [[if-predicate]] is evaluated in the language being
implemented [[and]] thus yields a value in that language.  The interpreter
predicate true? translates that value into a value that can be
tested by the if in the implementation language: The
metacircular representation of truth might not be the same as that of
the underlying [[Scheme]]. 6

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p22 -->

## 4.1.1 · Eval-sequence is used

> [!summary] Takeaway
> Eval-sequence is used by apply to evaluate the sequence of expressions in a procedure body and by eval to evaluate the sequence of expressions in a begin expression.

**Key:** Eval-sequence is used by apply to evaluate the sequence of expressions in a procedure body and by eval to evaluate the sequence of expressions in a begin expression. It takes as arguments a sequence of expressions and an environment, and evaluates the expressions in the order in which they occur.

<details><summary>Brief (verbatim)</summary>

- Eval-sequence is used by apply to evaluate the sequence of expressions in a procedure body and by eval to evaluate the sequence of expressions in a begin expression.
- It takes as arguments a sequence of expressions and an environment, and evaluates the expressions in the order in which they occur.

</details>

<details><summary>Full source</summary>

[[Eval-sequence]] is used by [[apply]] to [[evaluate]] the sequence of
expressions in a procedure body [[and]] by [[eval]] to [[evaluate]] the
sequence of expressions in a [[begin]] expression.  It takes as arguments a sequence of expressions [[and]] an
environment, [[and]] evaluates the expressions in the order in which [[they]]
occur.  The value returned is the value of the final expression.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p23 -->

## 4.1.1 · define (eval-sequence exps

> [!summary] Takeaway
> (define (eval-sequence exps env) (cond ((last-exp? exps) (eval (first-exp exps) env)) (else (eval (first-exp exps) env) (eval-sequence (rest-exps exps) env))))

**Key:** (define (eval-sequence exps env) (cond ((last-exp? exps) (eval (first-exp exps) env)) (else (eval (first-exp exps) env) (eval-sequence (rest-exps exps) env)))) The source illustrates define (eval-sequence exps.

<details><summary>Brief (verbatim)</summary>

- (define (eval-sequence exps env) (cond ((last-exp? exps) (eval (first-exp exps) env)) (else (eval (first-exp exps) env) (eval-sequence (rest-exps exps) env))))

</details>

<details><summary>Full source</summary>

(define ([[eval-sequence]] exps [[env]])

  (cond (([[last-exp]]? exps) ([[eval]] ([[first-exp]] exps) [[env]]))

        ([[else]] ([[eval]] ([[first-exp]] exps) [[env]])

              ([[eval-sequence]] (rest-exps exps) [[env]]))))

</details>

```scheme
(define (eval-sequence exps env)

  (cond ((last-exp? exps) (eval (first-exp exps) env))

        (else (eval (first-exp exps) env)

              (eval-sequence (rest-exps exps) env))))
```

<!-- uri: book://sicp/ch4/sec4.1.1/p24 -->

## 4.1.1 · The following procedure

> [!summary] Takeaway
> The following procedure handles assignments to variables.

**Key:** The following procedure handles assignments to variables. It calls eval to find the value to be assigned and transmits the variable and the resulting value to set-variable-value! to be installed in the designated environment.

<details><summary>Brief (verbatim)</summary>

- The following procedure handles assignments to variables.
- It calls eval to find the value to be assigned and transmits the variable and the resulting value to set-variable-value! to be installed in the designated environment.

</details>

<details><summary>Full source</summary>

The following procedure handles [[assignments]] to variables.  It [[calls]] [[eval]] to [[find]] the value to be assigned [[and]] transmits the variable
[[and]] the resulting value to set-[[variable-value]]! to be installed
in the designated environment.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p25 -->

## 4.1.1 · define (eval-assignment exp

> [!summary] Takeaway
> (define (eval-assignment exp env) (set-variable-value! (assignment-variable exp) (eval (assignment-value exp) env) env) 'ok)

**Key:** (define (eval-assignment exp env) (set-variable-value! (assignment-variable exp) (eval (assignment-value exp) env) env) 'ok) The source illustrates define (eval-assignment exp.

<details><summary>Brief (verbatim)</summary>

- (define (eval-assignment exp env) (set-variable-value! (assignment-variable exp) (eval (assignment-value exp) env) env) 'ok)

</details>

<details><summary>Full source</summary>

(define ([[eval]]-[[assignment]] [[exp]] [[env]])

  (set-[[variable-value]]! ([[assignment-variable]] [[exp]])

                       ([[eval]] ([[assignment-value]] [[exp]]) [[env]])

                       [[env]])

  'ok)

</details>

```scheme
(define (eval-assignment exp env)

  (set-variable-value! (assignment-variable exp)

                       (eval (assignment-value exp) env)

                       env)

  'ok)
```

<!-- uri: book://sicp/ch4/sec4.1.1/p26 -->

## 4.1.1 · Definitions of variables

> [!summary] Takeaway
> Definitions of variables are handled in a similar manner.

**Key:** Definitions of variables are handled in a similar manner. The source illustrates definitions of variables.

<details><summary>Brief (verbatim)</summary>

- Definitions of variables are handled in a similar manner.

</details>

<details><summary>Full source</summary>

[[Definitions]] of variables [[are]] handled in a similar
manner. 7

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p27 -->

## 4.1.1 · define (eval-definition exp

> [!summary] Takeaway
> (define (eval-definition exp env) (define-variable! (definition-variable exp) (eval (definition-value exp) env) env) 'ok)

**Key:** (define (eval-definition exp env) (define-variable! (definition-variable exp) (eval (definition-value exp) env) env) 'ok) The source illustrates define (eval-definition exp.

<details><summary>Brief (verbatim)</summary>

- (define (eval-definition exp env) (define-variable! (definition-variable exp) (eval (definition-value exp) env) env) 'ok)

</details>

<details><summary>Full source</summary>

(define ([[eval]]-definition [[exp]] [[env]])

  ([[define-variable]]! ([[definition-variable]] [[exp]])

                    ([[eval]] ([[definition-value]] [[exp]]) [[env]])

                    [[env]])

  'ok)

</details>

```scheme
(define (eval-definition exp env)

  (define-variable! (definition-variable exp)

                    (eval (definition-value exp) env)

                    env)

  'ok)
```

<!-- uri: book://sicp/ch4/sec4.1.1/p28 -->

## 4.1.1 · We have chosen

> [!summary] Takeaway
> We have chosen here to return the symbol ok as the value of an assignment or a definition.

**Key:** We have chosen here to return the symbol ok as the value of an assignment or a definition. The source illustrates we have chosen.

<details><summary>Brief (verbatim)</summary>

- We have chosen here to return the symbol ok as the value of an assignment or a definition.

</details>

<details><summary>Full source</summary>

We have chosen [[here]] to return the symbol ok as the value
of an [[assignment]] or a definition. 8

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p29 -->

## 4.1.1 · Exercise 4.1

> [!summary] Takeaway
> Exercise 4.1.

**Key:** Exercise 4.1. Notice that we cannot tell whether the metacircular evaluator evaluates operands from left to right or from right to left.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.1.
- Notice that we cannot tell whether the metacircular evaluator evaluates operands from left to right or from right to left.

</details>

<details><summary>Full source</summary>

Exercise 4.1. Notice that we cannot tell whether the metacircular evaluator
evaluates operands from left to right or from right to left.  [[Its]] [[evaluation]]
order is inherited from the underlying [[Lisp]]:
If the arguments to [[cons]] in [[list-of-values]] [[are]] evaluated from left to right, then [[list-of-values]] will
[[evaluate]] operands from left to right; [[and]]
if the arguments to [[cons]] [[are]] evaluated from right to left, then [[list-of-values]] will
[[evaluate]] operands from right to left.

</details>

<!-- uri: book://sicp/ch4/sec4.1.1/p30 -->

## 4.1.1 · Write a version

> [!summary] Takeaway
> Write a version of list-of-values that evaluates operands from left to right regardless of the order of evaluation in the underlying Lisp.

**Key:** Write a version of list-of-values that evaluates operands from left to right regardless of the order of evaluation in the underlying Lisp. Also write a version of list-of-values that evaluates operands from right to left.

<details><summary>Brief (verbatim)</summary>

- Write a version of list-of-values that evaluates operands from left to right regardless of the order of evaluation in the underlying Lisp.
- Also write a version of list-of-values that evaluates operands from right to left.

</details>

<details><summary>Full source</summary>

[[Write]] a version of [[list-of-values]] that evaluates operands
from left to right regardless of the order of [[evaluation]] in the underlying
[[Lisp]].  Also [[write]] a version of [[list-of-values]] that evaluates operands
from right to left.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p1 -->

## 4.1.2 · The evaluator is

> [!summary] Takeaway
> The evaluator is reminiscent of the symbolic differentiation program discussed in section 2.3.2 .

**Key:** The evaluator is reminiscent of the symbolic differentiation program discussed in section 2.3.2 . Both programs operate on symbolic expressions.

<details><summary>Brief (verbatim)</summary>

- The evaluator is reminiscent of the symbolic differentiation program discussed in section 2.3.2 .
- Both programs operate on symbolic expressions.

</details>

<details><summary>Full source</summary>

The evaluator is reminiscent of the symbolic [[differentiation]] program
discussed in [[section]] 2.3.2 .  [[Both]]
[[programs]] operate on symbolic expressions.  In [[both]] [[programs]], the
result of operating on a [[compound]] expression is determined by
operating recursively on the pieces of the expression [[and]] [[combining]]
the results in a way that depends on the [[type]] of the expression.  In
[[both]] [[programs]] we used [[data]] abstraction to decouple the general [[rules]]
of operation from the details of [[how]] expressions [[are]] represented.  In
the [[differentiation]] program this meant that the same [[differentiation]]
procedure could deal with [[algebraic]] expressions in [[prefix]] form, in
infix form, or in some other form.  For the evaluator, this means that
the syntax of the language being evaluated is determined solely by the
[[procedures]] that classify [[and]] extract pieces of expressions.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p2 -->

## 4.1.2 · Here is the

> [!summary] Takeaway
> Here is the specification of the syntax of our language:

**Key:** Here is the specification of the syntax of our language: The source illustrates here is the.

<details><summary>Brief (verbatim)</summary>

- Here is the specification of the syntax of our language:

</details>

<details><summary>Full source</summary>

[[Here]] is the specification of the syntax of [[our]] language:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p3 -->

## 4.1.2 · The only self-evaluating

> [!summary] Takeaway
> ¤ The only self-evaluating items are numbers and strings:

**Key:** ¤ The only self-evaluating items are numbers and strings: The source illustrates the only self-evaluating.

<details><summary>Brief (verbatim)</summary>

- ¤ The only self-evaluating items are numbers and strings:

</details>

<details><summary>Full source</summary>

¤ The only [[self-evaluating]] items [[are]] [[numbers]] [[and]]
strings:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p4 -->

## 4.1.2 · define (self-evaluating? exp

> [!summary] Takeaway
> (define (self-evaluating? exp) (cond ((number? exp) true) ((string? exp) true) (else false)))

**Key:** (define (self-evaluating? exp) (cond ((number? exp) true) ((string? exp) true) (else false))) The source illustrates define (self-evaluating? exp.

<details><summary>Brief (verbatim)</summary>

- (define (self-evaluating? exp) (cond ((number? exp) true) ((string? exp) true) (else false)))

</details>

<details><summary>Full source</summary>

(define ([[self-evaluating]]? [[exp]])

  (cond ((number? [[exp]]) true)

        ((string? [[exp]]) true)

        ([[else]] false)))

</details>

```scheme
(define (self-evaluating? exp)

  (cond ((number? exp) true)

        ((string? exp) true)

        (else false)))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p5 -->

## 4.1.2 · Variables are represented

> [!summary] Takeaway
> ¤ Variables are represented by symbols:

**Key:** ¤ Variables are represented by symbols: The source illustrates variables are represented.

<details><summary>Brief (verbatim)</summary>

- ¤ Variables are represented by symbols:

</details>

<details><summary>Full source</summary>

¤ Variables [[are]] represented by symbols:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p6 -->

## 4.1.2 · define (variable? exp

> [!summary] Takeaway
> (define (variable? exp) (symbol? exp))

**Key:** (define (variable? exp) (symbol? exp)) The source illustrates define (variable? exp.

<details><summary>Brief (verbatim)</summary>

- (define (variable? exp) (symbol? exp))

</details>

<details><summary>Full source</summary>

(define (variable? [[exp]]) (symbol? [[exp]]))

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p7 -->

## 4.1.2 · Quotations have the

> [!summary] Takeaway
> ¤ Quotations have the form (quote < text-of-quotation >) : 9

**Key:** ¤ Quotations have the form (quote < text-of-quotation >) : 9 The source illustrates quotations have the.

<details><summary>Brief (verbatim)</summary>

- ¤ Quotations have the form (quote < text-of-quotation >) : 9

</details>

<details><summary>Full source</summary>

¤ [[Quotations]] have the form (quote
< [[text-of-quotation]] >) : 9

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p8 -->

## 4.1.2 · define (quoted? exp

> [!summary] Takeaway
> (define (quoted? exp) (tagged-list? exp 'quote)) (define (text-of-quotation exp) (cadr exp))

**Key:** (define (quoted? exp) (tagged-list? exp 'quote)) (define (text-of-quotation exp) (cadr exp)) The source illustrates define (quoted? exp.

<details><summary>Brief (verbatim)</summary>

- (define (quoted? exp) (tagged-list? exp 'quote)) (define (text-of-quotation exp) (cadr exp))

</details>

<details><summary>Full source</summary>

(define ([[quoted]]? [[exp]])

  ([[tagged-list]]? [[exp]] 'quote))

(define ([[text-of-quotation]] [[exp]]) (cadr [[exp]]))

</details>

```scheme
(define (quoted? exp)

  (tagged-list? exp 'quote))

(define (text-of-quotation exp) (cadr exp))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p9 -->

## 4.1.2 · Quoted? is defined

> [!summary] Takeaway
> Quoted? is defined in terms of the procedure tagged-list? , which identifies lists beginning with a designated symbol:

**Key:** Quoted? is defined in terms of the procedure tagged-list? , which identifies lists beginning with a designated symbol: The source illustrates quoted? is defined.

<details><summary>Brief (verbatim)</summary>

- Quoted? is defined in terms of the procedure tagged-list? , which identifies lists beginning with a designated symbol:

</details>

<details><summary>Full source</summary>

[[Quoted]]? is defined in [[terms]] of the procedure [[tagged-list]]? , which identifies lists beginning with a designated
symbol:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p10 -->

## 4.1.2 · define (tagged-list? exp

> [!summary] Takeaway
> (define (tagged-list? exp tag) (if (pair? exp) (eq? (car exp) tag) false))

**Key:** (define (tagged-list? exp tag) (if (pair? exp) (eq? (car exp) tag) false)) The source illustrates define (tagged-list? exp.

<details><summary>Brief (verbatim)</summary>

- (define (tagged-list? exp tag) (if (pair? exp) (eq? (car exp) tag) false))

</details>

<details><summary>Full source</summary>

(define ([[tagged-list]]? [[exp]] tag)

  (if (pair? [[exp]])

      (eq? (car [[exp]]) tag)

      false))

</details>

```scheme
(define (tagged-list? exp tag)

  (if (pair? exp)

      (eq? (car exp) tag)

      false))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p11 -->

## 4.1.2 · Assignments have the

> [!summary] Takeaway
> ¤ Assignments have the form (set! < var > < value >) :

**Key:** ¤ Assignments have the form (set! < var > < value >) : The source illustrates assignments have the.

<details><summary>Brief (verbatim)</summary>

- ¤ Assignments have the form (set! < var > < value >) :

</details>

<details><summary>Full source</summary>

¤ [[Assignments]] have the form (set!
< var > < value >) :

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p12 -->

## 4.1.2 · define (assignment? exp

> [!summary] Takeaway
> (define (assignment? exp) (tagged-list? exp 'set!)) (define (assignment-variable exp) (cadr exp)) (define (assignment-value exp) (caddr exp))

**Key:** (define (assignment? exp) (tagged-list? exp 'set!)) (define (assignment-variable exp) (cadr exp)) (define (assignment-value exp) (caddr exp)) The source illustrates define (assignment? exp.

<details><summary>Brief (verbatim)</summary>

- (define (assignment? exp) (tagged-list? exp 'set!)) (define (assignment-variable exp) (cadr exp)) (define (assignment-value exp) (caddr exp))

</details>

<details><summary>Full source</summary>

(define ([[assignment]]? [[exp]])

  ([[tagged-list]]? [[exp]] 'set!))
(define ([[assignment-variable]] [[exp]]) (cadr [[exp]]))
(define ([[assignment-value]] [[exp]]) (caddr [[exp]]))

</details>

```scheme
(define (assignment? exp)

  (tagged-list? exp 'set!))
(define (assignment-variable exp) (cadr exp))
(define (assignment-value exp) (caddr exp))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p13 -->

## 4.1.2 · Definitions have the

> [!summary] Takeaway
> ¤ Definitions have the form

**Key:** ¤ Definitions have the form The source illustrates definitions have the.

<details><summary>Brief (verbatim)</summary>

- ¤ Definitions have the form

</details>

<details><summary>Full source</summary>

¤ [[Definitions]] have the form

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p14 -->

## 4.1.2 · define < var > < value

> [!summary] Takeaway
> (define < var > < value >)

**Key:** (define < var > < value >) The source illustrates define < var > < value.

<details><summary>Brief (verbatim)</summary>

- (define < var > < value >)

</details>

<details><summary>Full source</summary>

(define < var > < value >)

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p15 -->

## 4.1.2 · or the form

> [!summary] Takeaway
> or the form

**Key:** or the form The source illustrates or the form.

<details><summary>Brief (verbatim)</summary>

- or the form

</details>

<details><summary>Full source</summary>

or the form

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p16 -->

## 4.1.2 · define (<var> <parameter1

> [!summary] Takeaway
> (define (<var> <parameter1> ... <parametern>) <body>)

**Key:** (define (<var> <parameter1> ... <parametern>) <body>) The source illustrates define (<var> <parameter1.

<details><summary>Brief (verbatim)</summary>

- (define (<var> <parameter1> ... <parametern>) <body>)

</details>

<details><summary>Full source</summary>

(define (<var> <parameter1> ... <parametern>)

  <body>)

</details>

```scheme
(define (<var> <parameter1> ... <parametern>)

  <body>)
```

<!-- uri: book://sicp/ch4/sec4.1.2/p17 -->

## 4.1.2 · The latter form

> [!summary] Takeaway
> The latter form (standard procedure definition) is syntactic sugar for

**Key:** The latter form (standard procedure definition) is syntactic sugar for The source illustrates the latter form.

<details><summary>Brief (verbatim)</summary>

- The latter form (standard procedure definition) is syntactic sugar for

</details>

<details><summary>Full source</summary>

The latter form (standard procedure definition) is syntactic sugar for

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p18 -->

## 4.1.2 · define <var> (lambda

> [!summary] Takeaway
> (define <var> (lambda (<parameter1> ... <parametern>) <body>))

**Key:** (define <var> (lambda (<parameter1> ... <parametern>) <body>)) The source illustrates define <var> (lambda.

<details><summary>Brief (verbatim)</summary>

- (define <var> (lambda (<parameter1> ... <parametern>) <body>))

</details>

<details><summary>Full source</summary>

(define <var>

  (lambda (<parameter1> ... <parametern>)

    <body>))

</details>

```scheme
(define <var>

  (lambda (<parameter1> ... <parametern>)

    <body>))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p19 -->

## 4.1.2 · The corresponding syntax

> [!summary] Takeaway
> The corresponding syntax procedures are the following:

**Key:** The corresponding syntax procedures are the following: The source illustrates the corresponding syntax.

<details><summary>Brief (verbatim)</summary>

- The corresponding syntax procedures are the following:

</details>

<details><summary>Full source</summary>

The corresponding syntax [[procedures]] [[are]] the following:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p20 -->

## 4.1.2 · define (definition? exp

> [!summary] Takeaway
> (define (definition? exp) (tagged-list? exp 'define)) (define (definition-variable exp) (if (symbol? (cadr exp)) (cadr exp) (caadr exp))) (define (definition-value exp) (if (symbol? (cadr exp)) (caddr exp) (make-lambda (cdadr exp) ; formal parameters (cddr exp)))) ; body

**Key:** (define (definition? exp) (tagged-list? exp 'define)) (define (definition-variable exp) (if (symbol? (cadr exp)) (cadr exp) (caadr exp))) (define (definition-value exp) (if (symbol? (cadr exp)) (caddr exp) (make-lambda (cdadr exp) ; formal parameters (cddr exp)))) ; body The source illustrates define (definition? exp.

<details><summary>Brief (verbatim)</summary>

- (define (definition? exp) (tagged-list? exp 'define)) (define (definition-variable exp) (if (symbol? (cadr exp)) (cadr exp) (caadr exp))) (define (definition-value exp) (if (symbol? (cadr exp)) (caddr exp) (make-lambda (cdadr exp) ; formal parameters (cddr exp)))) ; body

</details>

<details><summary>Full source</summary>

(define (definition? [[exp]])

  ([[tagged-list]]? [[exp]] 'define))
(define ([[definition-variable]] [[exp]])

  (if (symbol? (cadr [[exp]]))

      (cadr [[exp]])

      (caadr [[exp]])))
(define ([[definition-value]] [[exp]])

  (if (symbol? (cadr [[exp]]))

      (caddr [[exp]])

      ([[make]]-lambda (cdadr [[exp]])   ; formal parameters

                   (cddr [[exp]])))) ; body

</details>

```scheme
(define (definition? exp)

  (tagged-list? exp 'define))
(define (definition-variable exp)

  (if (symbol? (cadr exp))

      (cadr exp)

      (caadr exp)))
(define (definition-value exp)

  (if (symbol? (cadr exp))

      (caddr exp)

      (make-lambda (cdadr exp)   ; formal parameters

                   (cddr exp)))) ; body
```

<!-- uri: book://sicp/ch4/sec4.1.2/p21 -->

## 4.1.2 · Lambda expressions are

> [!summary] Takeaway
> ¤ Lambda expressions are lists that begin with the symbol lambda :

**Key:** ¤ Lambda expressions are lists that begin with the symbol lambda : The source illustrates lambda expressions are.

<details><summary>Brief (verbatim)</summary>

- ¤ Lambda expressions are lists that begin with the symbol lambda :

</details>

<details><summary>Full source</summary>

¤ Lambda expressions [[are]] lists that [[begin]] with the
symbol lambda :

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p22 -->

## 4.1.2 · define (lambda? exp

> [!summary] Takeaway
> (define (lambda? exp) (tagged-list? exp 'lambda)) (define (lambda-parameters exp) (cadr exp)) (define (lambda-body exp) (cddr exp))

**Key:** (define (lambda? exp) (tagged-list? exp 'lambda)) (define (lambda-parameters exp) (cadr exp)) (define (lambda-body exp) (cddr exp)) The source illustrates define (lambda? exp.

<details><summary>Brief (verbatim)</summary>

- (define (lambda? exp) (tagged-list? exp 'lambda)) (define (lambda-parameters exp) (cadr exp)) (define (lambda-body exp) (cddr exp))

</details>

<details><summary>Full source</summary>

(define (lambda? [[exp]]) ([[tagged-list]]? [[exp]] 'lambda))
(define ([[lambda-parameters]] [[exp]]) (cadr [[exp]]))
(define ([[lambda-body]] [[exp]]) (cddr [[exp]]))

</details>

```scheme
(define (lambda? exp) (tagged-list? exp 'lambda))
(define (lambda-parameters exp) (cadr exp))
(define (lambda-body exp) (cddr exp))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p23 -->

## 4.1.2 · We also provide

> [!summary] Takeaway
> We also provide a constructor for lambda expressions, which is used by definition-value , above:

**Key:** We also provide a constructor for lambda expressions, which is used by definition-value , above: The source illustrates we also provide.

<details><summary>Brief (verbatim)</summary>

- We also provide a constructor for lambda expressions, which is used by definition-value , above:

</details>

<details><summary>Full source</summary>

We also provide a constructor for lambda expressions,
which is used by [[definition-value]] , above:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p24 -->

## 4.1.2 · define (make-lambda parameters

> [!summary] Takeaway
> (define (make-lambda parameters body) (cons 'lambda (cons parameters body)))

**Key:** (define (make-lambda parameters body) (cons 'lambda (cons parameters body))) The source illustrates define (make-lambda parameters.

<details><summary>Brief (verbatim)</summary>

- (define (make-lambda parameters body) (cons 'lambda (cons parameters body)))

</details>

<details><summary>Full source</summary>

(define ([[make]]-lambda parameters body)

  ([[cons]] 'lambda ([[cons]] parameters body)))

</details>

```scheme
(define (make-lambda parameters body)

  (cons 'lambda (cons parameters body)))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p25 -->

## 4.1.2 · Conditionals begin with

> [!summary] Takeaway
> ¤ Conditionals begin with if and have a predicate, a consequent, and an (optional) alternative.

**Key:** ¤ Conditionals begin with if and have a predicate, a consequent, and an (optional) alternative. If the expression has no alternative part, we provide false as the alternative.

<details><summary>Brief (verbatim)</summary>

- ¤ Conditionals begin with if and have a predicate, a consequent, and an (optional) alternative.
- If the expression has no alternative part, we provide false as the alternative.

</details>

<details><summary>Full source</summary>

¤ [[Conditionals]] [[begin]] with if [[and]] have a predicate, a
consequent, [[and]] an (optional) alternative.  If the expression has no
alternative [[part]], we provide false as the alternative. 10

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p26 -->

## 4.1.2 · define (if? exp

> [!summary] Takeaway
> (define (if? exp) (tagged-list? exp 'if)) (define (if-predicate exp) (cadr exp)) (define (if-consequent exp) (caddr exp)) (define (if-alternative exp) (if (not (null? (cdddr exp))) (cadddr exp) 'false))

**Key:** (define (if? exp) (tagged-list? exp 'if)) (define (if-predicate exp) (cadr exp)) (define (if-consequent exp) (caddr exp)) (define (if-alternative exp) (if (not (null? (cdddr exp))) (cadddr exp) 'false)) The source illustrates define (if? exp.

<details><summary>Brief (verbatim)</summary>

- (define (if? exp) (tagged-list? exp 'if)) (define (if-predicate exp) (cadr exp)) (define (if-consequent exp) (caddr exp)) (define (if-alternative exp) (if (not (null? (cdddr exp))) (cadddr exp) 'false))

</details>

<details><summary>Full source</summary>

(define (if? [[exp]]) ([[tagged-list]]? [[exp]] 'if))
(define ([[if-predicate]] [[exp]]) (cadr [[exp]]))
(define ([[if-consequent]] [[exp]]) (caddr [[exp]]))
(define ([[if-alternative]] [[exp]])

  (if (not (null? (cdddr [[exp]])))

      (cadddr [[exp]])

      'false))

</details>

```scheme
(define (if? exp) (tagged-list? exp 'if))
(define (if-predicate exp) (cadr exp))
(define (if-consequent exp) (caddr exp))
(define (if-alternative exp)

  (if (not (null? (cdddr exp)))

      (cadddr exp)

      'false))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p27 -->

## 4.1.2 · We also provide

> [!summary] Takeaway
> We also provide a constructor for if expressions, to be used by cond->if to transform cond expressions into if expressions:

**Key:** We also provide a constructor for if expressions, to be used by cond->if to transform cond expressions into if expressions: The source illustrates we also provide.

<details><summary>Brief (verbatim)</summary>

- We also provide a constructor for if expressions, to be used by cond->if to transform cond expressions into if expressions:

</details>

<details><summary>Full source</summary>

We also provide a constructor for if expressions,
to be used by [[cond-]]>if to transform cond expressions
into if expressions:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p28 -->

## 4.1.2 · define (make-if predicate

> [!summary] Takeaway
> (define (make-if predicate consequent alternative) (list 'if predicate consequent alternative))

**Key:** (define (make-if predicate consequent alternative) (list 'if predicate consequent alternative)) The source illustrates define (make-if predicate.

<details><summary>Brief (verbatim)</summary>

- (define (make-if predicate consequent alternative) (list 'if predicate consequent alternative))

</details>

<details><summary>Full source</summary>

(define ([[make]]-if predicate consequent alternative)

  ([[list]] 'if predicate consequent alternative))

</details>

```scheme
(define (make-if predicate consequent alternative)

  (list 'if predicate consequent alternative))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p29 -->

## 4.1.2 · Begin packages a

> [!summary] Takeaway
> ¤ Begin packages a sequence of expressions into a single expression.

**Key:** ¤ Begin packages a sequence of expressions into a single expression. We include syntax operations on begin expressions to extract the actual sequence from the begin expression, as well as selectors that return the first expression and the rest of the expressions in the sequence.

<details><summary>Brief (verbatim)</summary>

- ¤ Begin packages a sequence of expressions into a single expression.
- We include syntax operations on begin expressions to extract the actual sequence from the begin expression, as well as selectors that return the first expression and the rest of the expressions in the sequence.

</details>

<details><summary>Full source</summary>

¤ [[Begin]] packages a sequence of expressions into a single
expression.  We include syntax operations on [[begin]] expressions
to extract the actual sequence from the [[begin]] expression, as
well as selectors that return the first expression [[and]] the rest of the
expressions in the sequence. 11

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p30 -->

## 4.1.2 · define (begin? exp

> [!summary] Takeaway
> (define (begin? exp) (tagged-list? exp 'begin)) (define (begin-actions exp) (cdr exp)) (define (last-exp? seq) (null? (cdr seq))) (define (first-exp seq) (car seq)) (define (rest-exps seq) (cdr seq))

**Key:** (define (begin? exp) (tagged-list? exp 'begin)) (define (begin-actions exp) (cdr exp)) (define (last-exp? seq) (null? (cdr seq))) (define (first-exp seq) (car seq)) (define (rest-exps seq) (cdr seq)) The source illustrates define (begin? exp.

<details><summary>Brief (verbatim)</summary>

- (define (begin? exp) (tagged-list? exp 'begin)) (define (begin-actions exp) (cdr exp)) (define (last-exp? seq) (null? (cdr seq))) (define (first-exp seq) (car seq)) (define (rest-exps seq) (cdr seq))

</details>

<details><summary>Full source</summary>

(define ([[begin]]? [[exp]]) ([[tagged-list]]? [[exp]] '[[begin]]))
(define ([[begin-actions]] [[exp]]) (cdr [[exp]]))
(define ([[last-exp]]? seq) (null? (cdr seq)))
(define ([[first-exp]] seq) (car seq))
(define (rest-exps seq) (cdr seq))

</details>

```scheme
(define (begin? exp) (tagged-list? exp 'begin))
(define (begin-actions exp) (cdr exp))
(define (last-exp? seq) (null? (cdr seq)))
(define (first-exp seq) (car seq))
(define (rest-exps seq) (cdr seq))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p31 -->

## 4.1.2 · We also include

> [!summary] Takeaway
> We also include a constructor sequence->exp (for use by cond->if ) that transforms a sequence into a single expression, using begin if necessary:

**Key:** We also include a constructor sequence->exp (for use by cond->if ) that transforms a sequence into a single expression, using begin if necessary: The source illustrates we also include.

<details><summary>Brief (verbatim)</summary>

- We also include a constructor sequence->exp (for use by cond->if ) that transforms a sequence into a single expression, using begin if necessary:

</details>

<details><summary>Full source</summary>

We also include a constructor sequence->[[exp]] (for [[use]] by [[cond-]]>if ) that transforms a sequence into a single expression,
[[using]] [[begin]] if necessary:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p32 -->

## 4.1.2 · define (sequence->exp

> [!summary] Takeaway
> (define (sequence->exp seq) (cond ((null? seq) seq) ((last-exp? seq) (first-exp seq)) (else (make-begin seq)))) (define (make-begin seq) (cons 'begin seq))

**Key:** (define (sequence->exp seq) (cond ((null? seq) seq) ((last-exp? seq) (first-exp seq)) (else (make-begin seq)))) (define (make-begin seq) (cons 'begin seq)) The source illustrates define (sequence->exp.

<details><summary>Brief (verbatim)</summary>

- (define (sequence->exp seq) (cond ((null? seq) seq) ((last-exp? seq) (first-exp seq)) (else (make-begin seq)))) (define (make-begin seq) (cons 'begin seq))

</details>

<details><summary>Full source</summary>

(define (sequence->[[exp]] seq)

  (cond ((null? seq) seq)

        (([[last-exp]]? seq) ([[first-exp]] seq))

        ([[else]] ([[make]]-[[begin]] seq))))
(define ([[make]]-[[begin]] seq) ([[cons]] '[[begin]] seq))

</details>

```scheme
(define (sequence->exp seq)

  (cond ((null? seq) seq)

        ((last-exp? seq) (first-exp seq))

        (else (make-begin seq))))
(define (make-begin seq) (cons 'begin seq))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p33 -->

## 4.1.2 · A procedure application

> [!summary] Takeaway
> ¤ A procedure application is any compound expression that is not one of the above expression types.

**Key:** ¤ A procedure application is any compound expression that is not one of the above expression types. The car of the expression is the operator, and the cdr is the list of operands:

<details><summary>Brief (verbatim)</summary>

- ¤ A procedure application is any compound expression that is not one of the above expression types.
- The car of the expression is the operator, and the cdr is the list of operands:

</details>

<details><summary>Full source</summary>

¤ A procedure [[application]] is [[any]] [[compound]] expression
that is not [[one]] of the above expression types.  The car of the
expression is the operator, [[and]] the cdr is the [[list]] of operands:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p34 -->

## 4.1.2 · define (application? exp

> [!summary] Takeaway
> (define (application? exp) (pair? exp)) (define (operator exp) (car exp)) (define (operands exp) (cdr exp)) (define (no-operands? ops) (null? ops)) (define (first-operand ops) (car ops)) (define (rest-operands ops) (cdr ops))

**Key:** (define (application? exp) (pair? exp)) (define (operator exp) (car exp)) (define (operands exp) (cdr exp)) (define (no-operands? ops) (null? ops)) (define (first-operand ops) (car ops)) (define (rest-operands ops) (cdr ops)) The source illustrates define (application? exp.

<details><summary>Brief (verbatim)</summary>

- (define (application? exp) (pair? exp)) (define (operator exp) (car exp)) (define (operands exp) (cdr exp)) (define (no-operands? ops) (null? ops)) (define (first-operand ops) (car ops)) (define (rest-operands ops) (cdr ops))

</details>

<details><summary>Full source</summary>

(define ([[application]]? [[exp]]) (pair? [[exp]]))
(define (operator [[exp]]) (car [[exp]]))
(define (operands [[exp]]) (cdr [[exp]]))
(define ([[no-operands]]? ops) (null? ops))
(define ([[first-operand]] ops) (car ops))
(define (rest-operands ops) (cdr ops))

</details>

```scheme
(define (application? exp) (pair? exp))
(define (operator exp) (car exp))
(define (operands exp) (cdr exp))
(define (no-operands? ops) (null? ops))
(define (first-operand ops) (car ops))
(define (rest-operands ops) (cdr ops))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p35 -->

## 4.1.2 · Some special forms

> [!summary] Takeaway
> Some special forms in our language can be defined in terms of expressions involving other special forms, rather than being implemented directly.

**Key:** Some special forms in our language can be defined in terms of expressions involving other special forms, rather than being implemented directly. One example is cond , which can be implemented as a nest of if expressions.

<details><summary>Brief (verbatim)</summary>

- Some special forms in our language can be defined in terms of expressions involving other special forms, rather than being implemented directly.
- One example is cond , which can be implemented as a nest of if expressions.

</details>

<details><summary>Full source</summary>

Some special forms in [[our]] language can be defined in [[terms]] of
expressions involving other special forms, [[rather]] than being
implemented directly.  [[One]] example is cond , which can be
implemented as a nest of if expressions.  For example,
we can reduce the problem of evaluating the expression

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p36 -->

## 4.1.2 · cond ((> x 0

> [!summary] Takeaway
> (cond ((> x 0) x) ((= x 0) (display 'zero) 0) (else (- x)))

**Key:** (cond ((> x 0) x) ((= x 0) (display 'zero) 0) (else (- x))) The source illustrates cond ((> x 0.

<details><summary>Brief (verbatim)</summary>

- (cond ((> x 0) x) ((= x 0) (display 'zero) 0) (else (- x)))

</details>

<details><summary>Full source</summary>

(cond ((> x 0) x)

      ((= x 0) (display 'zero) 0)

      ([[else]] (- x)))

</details>

```scheme
(cond ((> x 0) x)

      ((= x 0) (display 'zero) 0)

      (else (- x)))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p37 -->

## 4.1.2 · to the problem

> [!summary] Takeaway
> to the problem of evaluating the following expression involving if and begin expressions:

**Key:** to the problem of evaluating the following expression involving if and begin expressions: The source illustrates to the problem.

<details><summary>Brief (verbatim)</summary>

- to the problem of evaluating the following expression involving if and begin expressions:

</details>

<details><summary>Full source</summary>

to the problem of evaluating the following
expression involving if [[and]] [[begin]] expressions:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p38 -->

## 4.1.2 · if (> x 0

> [!summary] Takeaway
> (if (> x 0) x (if (= x 0) (begin (display 'zero) 0) (- x)))

**Key:** (if (> x 0) x (if (= x 0) (begin (display 'zero) 0) (- x))) The source illustrates if (> x 0.

<details><summary>Brief (verbatim)</summary>

- (if (> x 0) x (if (= x 0) (begin (display 'zero) 0) (- x)))

</details>

<details><summary>Full source</summary>

(if (> x 0)

    x

    (if (= x 0)

        ([[begin]] (display 'zero)

               0)

        (- x)))

</details>

```scheme
(if (> x 0)

    x

    (if (= x 0)

        (begin (display 'zero)

               0)

        (- x)))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p39 -->

## 4.1.2 · Implementing the evaluation

> [!summary] Takeaway
> Implementing the evaluation of cond in this way simplifies the evaluator because it reduces the number of special forms for which the evaluation process must be explicitly specified.

**Key:** Implementing the evaluation of cond in this way simplifies the evaluator because it reduces the number of special forms for which the evaluation process must be explicitly specified. The source illustrates implementing the evaluation.

<details><summary>Brief (verbatim)</summary>

- Implementing the evaluation of cond in this way simplifies the evaluator because it reduces the number of special forms for which the evaluation process must be explicitly specified.

</details>

<details><summary>Full source</summary>

[[Implementing]] the [[evaluation]] of cond in this way
simplifies the evaluator because it reduces the number of special
forms for which the [[evaluation]] process must be explicitly specified.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p40 -->

## 4.1.2 · We include syntax

> [!summary] Takeaway
> We include syntax procedures that extract the parts of a cond expression, and a procedure cond->if that transforms cond expressions into if expressions.

**Key:** We include syntax procedures that extract the parts of a cond expression, and a procedure cond->if that transforms cond expressions into if expressions. A case analysis begins with cond and has a list of predicate-action clauses.

<details><summary>Brief (verbatim)</summary>

- We include syntax procedures that extract the parts of a cond expression, and a procedure cond->if that transforms cond expressions into if expressions.
- A case analysis begins with cond and has a list of predicate-action clauses.

</details>

<details><summary>Full source</summary>

We include syntax [[procedures]] that extract the parts of a cond expression, [[and]] a procedure [[cond-]]>if that transforms cond expressions into if expressions.  A case analysis begins with cond [[and]] has a [[list]] of predicate-action clauses.  A clause is an [[else]] clause if [[its]] predicate is the symbol [[else]] . 12

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p41 -->

## 4.1.2 · define (cond? exp

> [!summary] Takeaway
> (define (cond? exp) (tagged-list? exp 'cond)) (define (cond-clauses exp) (cdr exp)) (define (cond-else-clause? clause) (eq? (cond-predicate clause) 'else)) (define (cond-predicate clause) (car clause)) (define (cond-actions clause) (cdr clause)) (define (cond->if exp) (expand-clauses (cond-clauses exp))) (define (expand-clauses clauses) (if (null? clauses) 'false ; no else clause (let ((first (car clauses)) (rest (cdr clauses))) (if (cond-else-clause? first) (if (null? rest) (sequence->exp (cond-actions first)) (error "ELSE clause isn't last -- COND->IF" clauses)) (make-if (cond-predicate first) (sequence->exp (cond-actions first)) (expand-clauses rest))))))

**Key:** (define (cond? exp) (tagged-list? exp 'cond)) (define (cond-clauses exp) (cdr exp)) (define (cond-else-clause? clause) (eq? (cond-predicate clause) 'else)) (define (cond-predicate clause) (car clause)) (define (cond-actions clause) (cdr clause)) (define (cond->if exp) (expand-clauses (cond-clauses exp))) (define (expand-clauses clauses) (if (null? clauses) 'false ; no else clause (let ((first (car clauses)) (rest (cdr clauses))) (if (cond-else-clause? first) (if (null? rest) (sequence->exp (cond-actions first)) (error "ELSE clause isn't last -- COND->IF" clauses)) (make-if (cond-predicate first) (sequence->exp (cond-actions first)) (expand-clauses rest)))))) The source illustrates define (cond? exp.

<details><summary>Brief (verbatim)</summary>

- (define (cond? exp) (tagged-list? exp 'cond)) (define (cond-clauses exp) (cdr exp)) (define (cond-else-clause? clause) (eq? (cond-predicate clause) 'else)) (define (cond-predicate clause) (car clause)) (define (cond-actions clause) (cdr clause)) (define (cond->if exp) (expand-clauses (cond-clauses exp))) (define (expand-clauses clauses) (if (null? clauses) 'false ; no else clause (let ((first (car clauses)) (rest (cdr clauses))) (if (cond-else-clause? first) (if (null? rest) (sequence->exp (cond-actions first)) (error "ELSE clause isn't last -- COND->IF" clauses)) (make-if (cond-predicate first) (sequence->exp (cond-actions first)) (expand-clauses rest))))))

</details>

<details><summary>Full source</summary>

(define (cond? [[exp]]) ([[tagged-list]]? [[exp]] 'cond))
(define (cond-clauses [[exp]]) (cdr [[exp]]))
(define (cond-[[else-clause]]? clause)

  (eq? (cond-predicate clause) '[[else]]))
(define (cond-predicate clause) (car clause))
(define ([[cond-actions]] clause) (cdr clause))
(define ([[cond-]]>if [[exp]])

  (expand-clauses (cond-clauses [[exp]])))

(define (expand-clauses clauses)

  (if (null? clauses)

      'false                          ; no [[else]] clause

      ([[let]] ((first (car clauses))

            (rest (cdr clauses)))

        (if (cond-[[else-clause]]? first)

            (if (null? rest)

                (sequence->[[exp]] ([[cond-actions]] first))

                ([[error]] "[[ELSE]] clause isn't last -- [[COND-]]>IF"

                       clauses))

            ([[make]]-if (cond-predicate first)

                     (sequence->[[exp]] ([[cond-actions]] first))

                     (expand-clauses rest))))))

</details>

```scheme
(define (cond? exp) (tagged-list? exp 'cond))
(define (cond-clauses exp) (cdr exp))
(define (cond-else-clause? clause)

  (eq? (cond-predicate clause) 'else))
(define (cond-predicate clause) (car clause))
(define (cond-actions clause) (cdr clause))
(define (cond->if exp)

  (expand-clauses (cond-clauses exp)))

(define (expand-clauses clauses)

  (if (null? clauses)

      'false                          ; no else clause

      (let ((first (car clauses))

            (rest (cdr clauses)))

        (if (cond-else-clause? first)

            (if (null? rest)

                (sequence->exp (cond-actions first))

                (error "ELSE clause isn't last -- COND->IF"

                       clauses))

            (make-if (cond-predicate first)

                     (sequence->exp (cond-actions first))

                     (expand-clauses rest))))))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p42 -->

## 4.1.2 · Expressions (such as

> [!summary] Takeaway
> Expressions (such as cond ) that we choose to implement as syntactic transformations are called derived expressions .

**Key:** Expressions (such as cond ) that we choose to implement as syntactic transformations are called derived expressions . Let expressions are also derived expressions (see exercise 4.6 ).

<details><summary>Brief (verbatim)</summary>

- Expressions (such as cond ) that we choose to implement as syntactic transformations are called derived expressions .
- Let expressions are also derived expressions (see exercise 4.6 ).

</details>

<details><summary>Full source</summary>

Expressions (such as cond ) that we [[choose]] to [[implement]] as syntactic
transformations [[are]] called derived expressions . [[Let]] expressions [[are]] also derived expressions
([[see]] exercise 4.6 ). 13

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p43 -->

## 4.1.2 · Exercise 4.2

> [!summary] Takeaway
> Exercise 4.2.

**Key:** Exercise 4.2. Louis Reasoner plans to reorder the cond clauses in eval so that the clause for procedure applications appears before the clause for assignments.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.2.
- Louis Reasoner plans to reorder the cond clauses in eval so that the clause for procedure applications appears before the clause for assignments.

</details>

<details><summary>Full source</summary>

Exercise 4.2. [[Louis Reasoner]] plans to reorder the cond clauses
in [[eval]] so that the clause for procedure applications appears
[[before]] the clause for [[assignments]].  He argues that this will [[make]] the
interpreter more efficient:  [[Since]] [[programs]] [[usually]] contain more
applications than [[assignments]], [[definitions]], [[and]] so on,
[[his]] modified [[eval]] will [[usually]] [[check]] fewer
clauses than the original [[eval]] [[before]] identifying the [[type]] of an
expression.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p44 -->

## 4.1.2 · What is wrong

> [!summary] Takeaway
> What is wrong with Louis's plan?

**Key:** What is wrong with Louis's plan? (Hint: What will Louis's evaluator do with the expression (define x 3) ?)

<details><summary>Brief (verbatim)</summary>

- What is wrong with Louis's plan?
- (Hint: What will Louis's evaluator do with the expression (define x 3) ?)

</details>

<details><summary>Full source</summary>

a. What is wrong with [[Louis]]'s plan?  ([[Hint]]: What will
[[Louis]]'s evaluator do with the expression (define x 3) ?)

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p45 -->

## 4.1.2 · Louis is upset

> [!summary] Takeaway
> Louis is upset that his plan didn't work.

**Key:** Louis is upset that his plan didn't work. He is willing to go to any lengths to make his evaluator recognize procedure applications before it checks for most other kinds of expressions.

<details><summary>Brief (verbatim)</summary>

- Louis is upset that his plan didn't work.
- He is willing to go to any lengths to make his evaluator recognize procedure applications before it checks for most other kinds of expressions.

</details>

<details><summary>Full source</summary>

b. [[Louis]] is upset that [[his]] plan didn't work.
He is willing to go to [[any]] lengths to [[make]] [[his]] evaluator
recognize procedure applications [[before]] it checks for most other
kinds of expressions.
[[Help]] him by changing the syntax of the evaluated language so that
procedure applications [[start]] with [[call]] .  For example, [[instead]] of (factorial 3) we will now have to [[write]] ([[call]] factorial 3) [[and]] [[instead]] of (+ 1 2) we will have to [[write]] ([[call]] + 1 2) .

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p46 -->

## 4.1.2 · Exercise 4.3

> [!summary] Takeaway
> Exercise 4.3.

**Key:** Exercise 4.3. Rewrite eval so that the dispatch is done in data-directed style.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.3.
- Rewrite eval so that the dispatch is done in data-directed style.

</details>

<details><summary>Full source</summary>

Exercise 4.3. Rewrite [[eval]] so that the dispatch is done in [[data-directed]]
style.  [[Compare]] this with the [[data-directed]]
[[differentiation]] procedure of
exercise 2.73 .
([[You]] may [[use]] the car of a [[compound]] expression as the
[[type]] of the expression, as is appropriate for the syntax implemented
in this [[section]].)
.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p47 -->

## 4.1.2 · Exercise 4.4

> [!summary] Takeaway
> Exercise 4.4.

**Key:** Exercise 4.4. Recall the definitions of the special forms and and or from chapter 1:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.4.
- Recall the definitions of the special forms and and or from chapter 1:

</details>

<details><summary>Full source</summary>

Exercise 4.4. [[Recall]] the [[definitions]] of the special forms [[and]] [[and]] or from chapter 1:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p48 -->

## 4.1.2 · and : The expressions

> [!summary] Takeaway
> and : The expressions are evaluated from left to right.

**Key:** and : The expressions are evaluated from left to right. If any expression evaluates to false, false is returned; any remaining expressions are not evaluated.

<details><summary>Brief (verbatim)</summary>

- and : The expressions are evaluated from left to right.
- If any expression evaluates to false, false is returned; any remaining expressions are not evaluated.

</details>

<details><summary>Full source</summary>

[[and]] : The expressions [[are]] evaluated from
left to right.  If [[any]] expression evaluates to
false, false is returned; [[any]] remaining expressions [[are]] not
evaluated.  If all the expressions [[evaluate]] to true values, the value
of the last expression is returned.  If there [[are]] no expressions then
true is returned.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p49 -->

## 4.1.2 · or : The expressions

> [!summary] Takeaway
> or : The expressions are evaluated from left to right.

**Key:** or : The expressions are evaluated from left to right. If any expression evaluates to a true value, that value is returned; any remaining expressions are not evaluated.

<details><summary>Brief (verbatim)</summary>

- or : The expressions are evaluated from left to right.
- If any expression evaluates to a true value, that value is returned; any remaining expressions are not evaluated.

</details>

<details><summary>Full source</summary>

or : The expressions [[are]] evaluated from left to right.  If [[any]]
expression evaluates to a true value, that value is
returned; [[any]] remaining expressions [[are]] not evaluated.  If all
expressions [[evaluate]] to false, or if there [[are]] no expressions,
then false is returned.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p50 -->

## 4.1.2 · Install and and

> [!summary] Takeaway
> Install and and or as new special forms for the evaluator by defining appropriate syntax procedures and evaluation procedures eval-and and eval-or .

**Key:** Install and and or as new special forms for the evaluator by defining appropriate syntax procedures and evaluation procedures eval-and and eval-or . Alternatively, show how to implement and and or as derived expressions.

<details><summary>Brief (verbatim)</summary>

- Install and and or as new special forms for the evaluator by defining appropriate syntax procedures and evaluation procedures eval-and and eval-or .
- Alternatively, show how to implement and and or as derived expressions.

</details>

<details><summary>Full source</summary>

[[Install]] [[and]] [[and]] or as new special forms for the evaluator
by [[defining]] appropriate syntax [[procedures]] [[and]] [[evaluation]]
[[procedures]] [[eval-and]] [[and]] [[eval]]-or .  [[Alternatively]], [[show]] [[how]]
to [[implement]] [[and]] [[and]] or as derived expressions.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p51 -->

## 4.1.2 · Exercise 4.5

> [!summary] Takeaway
> Exercise 4.5.

**Key:** Exercise 4.5. Scheme allows an additional syntax for cond clauses, (< test > => < recipient >) .

<details><summary>Brief (verbatim)</summary>

- Exercise 4.5.
- Scheme allows an additional syntax for cond clauses, (< test > => < recipient >) .

</details>

<details><summary>Full source</summary>

Exercise 4.5. [[Scheme]] allows an [[additional]] syntax for cond clauses, (< [[test]] > => < recipient >) .  If < [[test]] >
evaluates to a true value, then < recipient > is evaluated.  [[Its]]
value must be a procedure of [[one]] [[argument]]; this procedure is then
invoked on the value of the < [[test]] >, [[and]] the result is returned as
the value of the cond expression.  For example

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p52 -->

## 4.1.2 · cond ((assoc 'b

> [!summary] Takeaway
> (cond ((assoc 'b '((a 1) (b 2))) => cadr) (else false))

**Key:** (cond ((assoc 'b '((a 1) (b 2))) => cadr) (else false)) The source illustrates cond ((assoc 'b.

<details><summary>Brief (verbatim)</summary>

- (cond ((assoc 'b '((a 1) (b 2))) => cadr) (else false))

</details>

<details><summary>Full source</summary>

(cond (([[assoc]] 'b '((a 1) (b 2))) => cadr)

      ([[else]] false))

</details>

```scheme
(cond ((assoc 'b '((a 1) (b 2))) => cadr)

      (else false))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p53 -->

## 4.1.2 · returns 2

> [!summary] Takeaway
> returns 2.

**Key:** returns 2. Modify the handling of cond so that it supports this extended syntax.

<details><summary>Brief (verbatim)</summary>

- returns 2.
- Modify the handling of cond so that it supports this extended syntax.

</details>

<details><summary>Full source</summary>

returns 2.
[[Modify]] the handling of cond so that it supports this extended
syntax.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p54 -->

## 4.1.2 · Exercise 4.6

> [!summary] Takeaway
> Exercise 4.6.

**Key:** Exercise 4.6. Let expressions are derived expressions, because

<details><summary>Brief (verbatim)</summary>

- Exercise 4.6.
- Let expressions are derived expressions, because

</details>

<details><summary>Full source</summary>

Exercise 4.6. [[Let]] expressions [[are]] derived expressions, because

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p55 -->

## 4.1.2 · let ((<var1> <exp1

> [!summary] Takeaway
> (let ((<var1> <exp1>) ... (<varn> <expn>)) <body>)

**Key:** (let ((<var1> <exp1>) ... (<varn> <expn>)) <body>) The source illustrates let ((<var1> <exp1.

<details><summary>Brief (verbatim)</summary>

- (let ((<var1> <exp1>) ... (<varn> <expn>)) <body>)

</details>

<details><summary>Full source</summary>

([[let]] ((<var1> <exp1>) ... (<varn> <expn>))

  <body>)

</details>

```scheme
(let ((<var1> <exp1>) ... (<varn> <expn>))

  <body>)
```

<!-- uri: book://sicp/ch4/sec4.1.2/p56 -->

## 4.1.2 · is equivalent to

> [!summary] Takeaway
> is equivalent to

**Key:** is equivalent to The source illustrates is equivalent to.

<details><summary>Brief (verbatim)</summary>

- is equivalent to

</details>

<details><summary>Full source</summary>

is equivalent to

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p57 -->

## 4.1.2 · lambda (< var 1

> [!summary] Takeaway
> ((lambda (< var 1 > ... < var n >) < body >) < exp 1 > ⋮ < exp n >)

**Key:** ((lambda (< var 1 > ... < var n >) < body >) < exp 1 > ⋮ < exp n >) The source illustrates lambda (< var 1.

<details><summary>Brief (verbatim)</summary>

- ((lambda (< var 1 > ... < var n >) < body >) < exp 1 > ⋮ < exp n >)

</details>

<details><summary>Full source</summary>

((lambda (< var 1 > ... < var n >) < body >) < [[exp]] 1 > ⋮ < [[exp]] n >)

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p58 -->

## 4.1.2 · Implement a syntactic

> [!summary] Takeaway
> Implement a syntactic transformation let->combination that reduces evaluating let expressions to evaluating combinations of the type shown above, and add the appropriate clause to eval to handle let expressions.

**Key:** Implement a syntactic transformation let->combination that reduces evaluating let expressions to evaluating combinations of the type shown above, and add the appropriate clause to eval to handle let expressions. The source illustrates implement a syntactic.

<details><summary>Brief (verbatim)</summary>

- Implement a syntactic transformation let->combination that reduces evaluating let expressions to evaluating combinations of the type shown above, and add the appropriate clause to eval to handle let expressions.

</details>

<details><summary>Full source</summary>

[[Implement]] a syntactic transformation [[let]]->combination that
reduces evaluating [[let]] expressions to evaluating combinations of
the [[type]] shown above, [[and]] [[add]] the appropriate clause to [[eval]] to
handle [[let]] expressions.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p59 -->

## 4.1.2 · Exercise 4.7

> [!summary] Takeaway
> Exercise 4.7.

**Key:** Exercise 4.7. Let* is similar to let , except that the bindings of the let variables are performed sequentially from left to right, and each binding is made in an environment in which all of the preceding bindings are visible.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.7.
- Let* is similar to let , except that the bindings of the let variables are performed sequentially from left to right, and each binding is made in an environment in which all of the preceding bindings are visible.

</details>

<details><summary>Full source</summary>

Exercise 4.7. [[Let]]* is similar to [[let]] , except that the bindings of the [[let]] variables [[are]] performed sequentially from left to right, [[and]] each
binding is made in an environment in which all of the preceding
bindings [[are]] visible.  For example

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p60 -->

## 4.1.2 · let* ((x 3

> [!summary] Takeaway
> (let* ((x 3) (y (+ x 2)) (z (+ x y 5))) (* x z))

**Key:** (let* ((x 3) (y (+ x 2)) (z (+ x y 5))) (* x z)) The source illustrates let* ((x 3.

<details><summary>Brief (verbatim)</summary>

- (let* ((x 3) (y (+ x 2)) (z (+ x y 5))) (* x z))

</details>

<details><summary>Full source</summary>

([[let]]* ((x 3)

       (y (+ x 2))

       (z (+ x y 5)))

  (* x z))

</details>

```scheme
(let* ((x 3)

       (y (+ x 2))

       (z (+ x y 5)))

  (* x z))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p61 -->

## 4.1.2 · returns 39

> [!summary] Takeaway
> returns 39.

**Key:** returns 39. Explain how a let* expression can be rewritten as a set of nested let expressions, and write a procedure let*->nested-lets that performs this transformation.

<details><summary>Brief (verbatim)</summary>

- returns 39.
- Explain how a let* expression can be rewritten as a set of nested let expressions, and write a procedure let*->nested-lets that performs this transformation.

</details>

<details><summary>Full source</summary>

returns 39.  [[Explain]] [[how]] a [[let]]* expression can be rewritten as a
set of nested [[let]] expressions, [[and]] [[write]] a procedure [[let]]*->[[nested-lets]] that performs this transformation.  If we
have [[already]] implemented [[let]] (exercise 4.6 )
[[and]] we want to
[[extend]] the evaluator to handle [[let]]* , is it sufficient to [[add]]
a clause to [[eval]] whose action is

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p62 -->

## 4.1.2 · eval (let*-

> [!summary] Takeaway
> (eval (let*->nested-lets exp) env)

**Key:** (eval (let*->nested-lets exp) env) The source illustrates eval (let*-.

<details><summary>Brief (verbatim)</summary>

- (eval (let*->nested-lets exp) env)

</details>

<details><summary>Full source</summary>

([[eval]] ([[let]]*->[[nested-lets]] [[exp]]) [[env]])

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p63 -->

## 4.1.2 · or must we

> [!summary] Takeaway
> or must we explicitly expand let* in terms of non-derived expressions?

**Key:** or must we explicitly expand let* in terms of non-derived expressions? The source illustrates or must we.

<details><summary>Brief (verbatim)</summary>

- or must we explicitly expand let* in terms of non-derived expressions?

</details>

<details><summary>Full source</summary>

or must we
explicitly expand [[let]]* in [[terms]] of non-derived expressions?

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p64 -->

## 4.1.2 · Exercise 4.8

> [!summary] Takeaway
> Exercise 4.8.

**Key:** Exercise 4.8. “Named let ” is a variant of let that has the form

<details><summary>Brief (verbatim)</summary>

- Exercise 4.8.
- “Named let ” is a variant of let that has the form

</details>

<details><summary>Full source</summary>

Exercise 4.8. “Named [[let]] ” is a variant of [[let]] that has the form

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p65 -->

## 4.1.2 · let < var > < bindings

> [!summary] Takeaway
> (let < var > < bindings > < body >)

**Key:** (let < var > < bindings > < body >) The source illustrates let < var > < bindings.

<details><summary>Brief (verbatim)</summary>

- (let < var > < bindings > < body >)

</details>

<details><summary>Full source</summary>

([[let]] < var > < bindings > < body >)

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p66 -->

## 4.1.2 · The < bindings > and

> [!summary] Takeaway
> The < bindings > and < body > are just as in ordinary let , except that < var > is bound within < body > to a procedure whose body is < body > and whose parameters are the variables in the < bindings >.

**Key:** The < bindings > and < body > are just as in ordinary let , except that < var > is bound within < body > to a procedure whose body is < body > and whose parameters are the variables in the < bindings >. Thus, one can repeatedly execute the < body > by invoking the procedure named < var >.

<details><summary>Brief (verbatim)</summary>

- The < bindings > and < body > are just as in ordinary let , except that < var > is bound within < body > to a procedure whose body is < body > and whose parameters are the variables in the < bindings >.
- Thus, one can repeatedly execute the < body > by invoking the procedure named < var >.

</details>

<details><summary>Full source</summary>

The < bindings > [[and]] < body > [[are]] [[just]] as in ordinary [[let]] , except that < var > is bound [[within]] < body > to a
procedure whose body is < body > [[and]] whose parameters [[are]] the
variables in the < bindings >.  Thus, [[one]] can repeatedly [[execute]] the
< body > by invoking the procedure named < var >.  For example,
the [[iterative]] [[Fibonacci]] procedure ([[section]] 1.2.2 )
can be rewritten [[using]] named [[let]] as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p67 -->

## 4.1.2 · define (fib n

> [!summary] Takeaway
> (define (fib n) (let fib-iter ((a 1) (b 0) (count n)) (if (= count 0) b (fib-iter (+ a b) a (- count 1)))))

**Key:** (define (fib n) (let fib-iter ((a 1) (b 0) (count n)) (if (= count 0) b (fib-iter (+ a b) a (- count 1))))) The source illustrates define (fib n.

<details><summary>Brief (verbatim)</summary>

- (define (fib n) (let fib-iter ((a 1) (b 0) (count n)) (if (= count 0) b (fib-iter (+ a b) a (- count 1)))))

</details>

<details><summary>Full source</summary>

(define ([[fib]] n)

  ([[let]] [[fib]]-iter ((a 1)

                 (b 0)

                 (count n))

    (if (= count 0)

        b

        ([[fib]]-iter (+ a b) a (- count 1)))))

</details>

```scheme
(define (fib n)

  (let fib-iter ((a 1)

                 (b 0)

                 (count n))

    (if (= count 0)

        b

        (fib-iter (+ a b) a (- count 1)))))
```

<!-- uri: book://sicp/ch4/sec4.1.2/p68 -->

## 4.1.2 · Modify let->combination

> [!summary] Takeaway
> Modify let->combination of exercise 4.6 to also support named let .

**Key:** Modify let->combination of exercise 4.6 to also support named let . The source illustrates modify let->combination.

<details><summary>Brief (verbatim)</summary>

- Modify let->combination of exercise 4.6 to also support named let .

</details>

<details><summary>Full source</summary>

[[Modify]] [[let]]->combination of exercise 4.6 to
also support named [[let]] .

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p69 -->

## 4.1.2 · Exercise 4.9

> [!summary] Takeaway
> Exercise 4.9.

**Key:** Exercise 4.9. Many languages support a variety of iteration constructs, such as do , for , while , and until .

<details><summary>Brief (verbatim)</summary>

- Exercise 4.9.
- Many languages support a variety of iteration constructs, such as do , for , while , and until .

</details>

<details><summary>Full source</summary>

Exercise 4.9. Many languages support a variety of iteration constructs, such as do , for , while , [[and]] until .  In [[Scheme]],
[[iterative]] [[processes]] can be expressed in [[terms]] of ordinary procedure
[[calls]], so special iteration constructs provide no essential gain in
[[computational]] power.  On the other hand, such constructs [[are]] [[often]]
convenient.  [[Design]] some iteration constructs, [[give]] examples of [[their]]
[[use]], [[and]] [[show]] [[how]] to [[implement]] them as derived expressions.

</details>

<!-- uri: book://sicp/ch4/sec4.1.2/p70 -->

## 4.1.2 · Exercise 4.10

> [!summary] Takeaway
> Exercise 4.10.

**Key:** Exercise 4.10. By using data abstraction, we were able to write an eval procedure that is independent of the particular syntax of the language to be evaluated.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.10.
- By using data abstraction, we were able to write an eval procedure that is independent of the particular syntax of the language to be evaluated.

</details>

<details><summary>Full source</summary>

Exercise 4.10. By [[using]] [[data]] abstraction, we were able to [[write]] an [[eval]] procedure that is independent of the particular syntax of the language
to be evaluated.  To [[illustrate]] this, [[design]] [[and]] [[implement]] a new
syntax for [[Scheme]] by modifying the [[procedures]] in this [[section]], without
changing [[eval]] or [[apply]] .

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p1 -->

## 4.1.3 · In addition to

> [!summary] Takeaway
> In addition to defining the external syntax of expressions, the evaluator implementation must also define the data structures that the evaluator manipulates internally, as part of the execution of a program, such as the representation of procedures and environments and the representation of true and false.

**Key:** In addition to defining the external syntax of expressions, the evaluator implementation must also define the data structures that the evaluator manipulates internally, as part of the execution of a program, such as the representation of procedures and environments and the representation of true and false. The source illustrates in addition to.

<details><summary>Brief (verbatim)</summary>

- In addition to defining the external syntax of expressions, the evaluator implementation must also define the data structures that the evaluator manipulates internally, as part of the execution of a program, such as the representation of procedures and environments and the representation of true and false.

</details>

<details><summary>Full source</summary>

In [[addition]] to [[defining]] the external syntax of expressions, the
evaluator implementation must also define the [[data]] structures that the
evaluator manipulates internally, as [[part]] of the [[execution]] of a
program, such as the representation of [[procedures]] [[and]] environments [[and]]
the representation of true [[and]] false.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p2 -->

## 4.1.3 · For conditionals, we

> [!summary] Takeaway
> For conditionals, we accept anything to be true that is not the explicit false object.

**Key:** For conditionals, we accept anything to be true that is not the explicit false object. The source illustrates for conditionals, we.

<details><summary>Brief (verbatim)</summary>

- For conditionals, we accept anything to be true that is not the explicit false object.

</details>

<details><summary>Full source</summary>

For [[conditionals]], we accept anything to be true that is not
the [[explicit]] false object.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p3 -->

## 4.1.3 · define (true? x

> [!summary] Takeaway
> (define (true? x) (not (eq? x false))) (define (false? x) (eq? x false))

**Key:** (define (true? x) (not (eq? x false))) (define (false? x) (eq? x false)) The source illustrates define (true? x.

<details><summary>Brief (verbatim)</summary>

- (define (true? x) (not (eq? x false))) (define (false? x) (eq? x false))

</details>

<details><summary>Full source</summary>

(define (true? x)

  (not (eq? x false)))
(define (false? x)

  (eq? x false))

</details>

```scheme
(define (true? x)

  (not (eq? x false)))
(define (false? x)

  (eq? x false))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p4 -->

## 4.1.3 · To handle primitives

> [!summary] Takeaway
> To handle primitives, we assume that we have available the following procedures:

**Key:** To handle primitives, we assume that we have available the following procedures: The source illustrates to handle primitives.

<details><summary>Brief (verbatim)</summary>

- To handle primitives, we assume that we have available the following procedures:

</details>

<details><summary>Full source</summary>

To handle primitives, we assume that we have available the
following [[procedures]]:

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p5 -->

## 4.1.3 · apply-primitive-procedure < proc > < args

> [!summary] Takeaway
> (apply-primitive-procedure < proc > < args >) applies the given primitive procedure to the argument values in the list < args > and returns the result of the application.

**Key:** (apply-primitive-procedure < proc > < args >) applies the given primitive procedure to the argument values in the list < args > and returns the result of the application. The source illustrates apply-primitive-procedure < proc > < args.

<details><summary>Brief (verbatim)</summary>

- (apply-primitive-procedure < proc > < args >) applies the given primitive procedure to the argument values in the list < args > and returns the result of the application.

</details>

<details><summary>Full source</summary>

([[apply-primitive-procedure]] < proc > < args >) applies the [[given]] primitive procedure to the [[argument]] values in the
[[list]] < args > [[and]] returns the result of the [[application]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p6 -->

## 4.1.3 · primitive-procedure? < proc >) tests

> [!summary] Takeaway
> (primitive-procedure? < proc >) tests whether < proc > is a primitive procedure.

**Key:** (primitive-procedure? < proc >) tests whether < proc > is a primitive procedure. The source illustrates primitive-procedure? < proc >) tests.

<details><summary>Brief (verbatim)</summary>

- (primitive-procedure? < proc >) tests whether < proc > is a primitive procedure.

</details>

<details><summary>Full source</summary>

([[primitive-procedure]]? < proc >) tests whether < proc > is a primitive procedure.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p7 -->

## 4.1.3 · These mechanisms for

> [!summary] Takeaway
> These mechanisms for handling primitives are further described in section 4.1.4 .

**Key:** These mechanisms for handling primitives are further described in section 4.1.4 . The source illustrates these mechanisms for.

<details><summary>Brief (verbatim)</summary>

- These mechanisms for handling primitives are further described in section 4.1.4 .

</details>

<details><summary>Full source</summary>

These [[mechanisms]] for handling primitives [[are]] further described in
[[section]] 4.1.4 .

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p8 -->

## 4.1.3 · Compound procedures are

> [!summary] Takeaway
> Compound procedures are constructed from parameters, procedure bodies, and environments using the constructor make-procedure :

**Key:** Compound procedures are constructed from parameters, procedure bodies, and environments using the constructor make-procedure : The source illustrates compound procedures are.

<details><summary>Brief (verbatim)</summary>

- Compound procedures are constructed from parameters, procedure bodies, and environments using the constructor make-procedure :

</details>

<details><summary>Full source</summary>

[[Compound]] [[procedures]] [[are]] constructed from parameters, procedure
bodies, [[and]] environments [[using]] the constructor [[make-procedure]] :

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p9 -->

## 4.1.3 · define (make-procedure parameters

> [!summary] Takeaway
> (define (make-procedure parameters body env) (list 'procedure parameters body env)) (define (compound-procedure? p) (tagged-list? p 'procedure)) (define (procedure-parameters p) (cadr p)) (define (procedure-body p) (caddr p)) (define (procedure-environment p) (cadddr p))

**Key:** (define (make-procedure parameters body env) (list 'procedure parameters body env)) (define (compound-procedure? p) (tagged-list? p 'procedure)) (define (procedure-parameters p) (cadr p)) (define (procedure-body p) (caddr p)) (define (procedure-environment p) (cadddr p)) The source illustrates define (make-procedure parameters.

<details><summary>Brief (verbatim)</summary>

- (define (make-procedure parameters body env) (list 'procedure parameters body env)) (define (compound-procedure? p) (tagged-list? p 'procedure)) (define (procedure-parameters p) (cadr p)) (define (procedure-body p) (caddr p)) (define (procedure-environment p) (cadddr p))

</details>

<details><summary>Full source</summary>

(define ([[make-procedure]] parameters body [[env]])

  ([[list]] 'procedure parameters body [[env]]))
(define ([[compound-procedure]]? p)

  ([[tagged-list]]? p 'procedure))
(define (procedure-parameters p) (cadr p))
(define ([[procedure-body]] p) (caddr p))
(define (procedure-environment p) (cadddr p))

</details>

```scheme
(define (make-procedure parameters body env)

  (list 'procedure parameters body env))
(define (compound-procedure? p)

  (tagged-list? p 'procedure))
(define (procedure-parameters p) (cadr p))
(define (procedure-body p) (caddr p))
(define (procedure-environment p) (cadddr p))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p10 -->

## 4.1.3 · The evaluator needs

> [!summary] Takeaway
> The evaluator needs operations for manipulating environments.

**Key:** The evaluator needs operations for manipulating environments. As explained in section 3.2 , an environment is a sequence of frames, where each frame is a table of bindings that associate variables with their corresponding values.

<details><summary>Brief (verbatim)</summary>

- The evaluator needs operations for manipulating environments.
- As explained in section 3.2 , an environment is a sequence of frames, where each frame is a table of bindings that associate variables with their corresponding values.

</details>

<details><summary>Full source</summary>

The evaluator needs operations for manipulating environments.  As
explained in [[section]] 3.2 , an environment is a
sequence of [[frames]], where each frame is a table of bindings that
associate variables with [[their]] corresponding values.  We [[use]]
the following operations for manipulating environments:

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p11 -->

## 4.1.3 · lookup-variable-value < var > < env

> [!summary] Takeaway
> (lookup-variable-value < var > < env >) returns the value that is bound to the symbol < var > in the environment < env >, or signals an error if the variable is unbound.

**Key:** (lookup-variable-value < var > < env >) returns the value that is bound to the symbol < var > in the environment < env >, or signals an error if the variable is unbound. The source illustrates lookup-variable-value < var > < env.

<details><summary>Brief (verbatim)</summary>

- (lookup-variable-value < var > < env >) returns the value that is bound to the symbol < var > in the environment < env >, or signals an error if the variable is unbound.

</details>

<details><summary>Full source</summary>

([[lookup-variable-value]] < var > < [[env]] >) returns the value that is bound to the symbol < var > in the
environment < [[env]] >, or signals an [[error]] if the variable is unbound.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p12 -->

## 4.1.3 · extend-environment < variables > < values

> [!summary] Takeaway
> (extend-environment < variables > < values > < base-env >) returns a new environment, consisting of a new frame in which the symbols in the list < variables > are bound to the corresponding elements in the list < values >, where the enclosing environment is the environment < base-env >.

**Key:** (extend-environment < variables > < values > < base-env >) returns a new environment, consisting of a new frame in which the symbols in the list < variables > are bound to the corresponding elements in the list < values >, where the enclosing environment is the environment < base-env >. The source illustrates extend-environment < variables > < values.

<details><summary>Brief (verbatim)</summary>

- (extend-environment < variables > < values > < base-env >) returns a new environment, consisting of a new frame in which the symbols in the list < variables > are bound to the corresponding elements in the list < values >, where the enclosing environment is the environment < base-env >.

</details>

<details><summary>Full source</summary>

([[extend-environment]] < variables > < values > < [[base-env]] >) returns a new environment, consisting of a new frame in which the
symbols in the [[list]] < variables > [[are]] bound to the corresponding
[[elements]] in the [[list]] < values >, where the enclosing environment is
the environment < [[base-env]] >.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p13 -->

## 4.1.3 · define-variable! < var > < value

> [!summary] Takeaway
> (define-variable! < var > < value > < env >) adds to the first frame in the environment < env > a new binding that associates the variable < var > with the value < value >.

**Key:** (define-variable! < var > < value > < env >) adds to the first frame in the environment < env > a new binding that associates the variable < var > with the value < value >. The source illustrates define-variable! < var > < value.

<details><summary>Brief (verbatim)</summary>

- (define-variable! < var > < value > < env >) adds to the first frame in the environment < env > a new binding that associates the variable < var > with the value < value >.

</details>

<details><summary>Full source</summary>

([[define-variable]]! < var > < value > < [[env]] >) adds to the first frame in the environment < [[env]] > a new binding that
associates the variable < var > with the value < value >.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p14 -->

## 4.1.3 · set-variable-value! < var > < value

> [!summary] Takeaway
> (set-variable-value! < var > < value > < env >) changes the binding of the variable < var > in the environment < env > so that the variable is now bound to the value < value >, or signals an error if the variable is unbound.

**Key:** (set-variable-value! < var > < value > < env >) changes the binding of the variable < var > in the environment < env > so that the variable is now bound to the value < value >, or signals an error if the variable is unbound. The source illustrates set-variable-value! < var > < value.

<details><summary>Brief (verbatim)</summary>

- (set-variable-value! < var > < value > < env >) changes the binding of the variable < var > in the environment < env > so that the variable is now bound to the value < value >, or signals an error if the variable is unbound.

</details>

<details><summary>Full source</summary>

(set-[[variable-value]]! < var > < value > < [[env]] >) changes the binding of the variable < var > in the environment < [[env]] >
so that the variable is now bound to the value < value >, or signals
an [[error]] if the variable is unbound.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p15 -->

## 4.1.3 · To implement these

> [!summary] Takeaway
> To implement these operations we represent an environment as a list of frames.

**Key:** To implement these operations we represent an environment as a list of frames. The enclosing environment of an environment is the cdr of the list.

<details><summary>Brief (verbatim)</summary>

- To implement these operations we represent an environment as a list of frames.
- The enclosing environment of an environment is the cdr of the list.

</details>

<details><summary>Full source</summary>

To [[implement]] these operations we represent an environment as a [[list]] of
[[frames]].  The enclosing environment of an environment is the cdr of
the [[list]].  The [[empty]] environment is simply the [[empty]] [[list]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p16 -->

## 4.1.3 · define (enclosing-environment env

> [!summary] Takeaway
> (define (enclosing-environment env) (cdr env)) (define (first-frame env) (car env)) (define the-empty-environment '())

**Key:** (define (enclosing-environment env) (cdr env)) (define (first-frame env) (car env)) (define the-empty-environment '()) The source illustrates define (enclosing-environment env.

<details><summary>Brief (verbatim)</summary>

- (define (enclosing-environment env) (cdr env)) (define (first-frame env) (car env)) (define the-empty-environment '())

</details>

<details><summary>Full source</summary>

(define ([[enclosing-environment]] [[env]]) (cdr [[env]]))
(define ([[first-frame]] [[env]]) (car [[env]]))

(define the-[[empty]]-environment '())

</details>

```scheme
(define (enclosing-environment env) (cdr env))
(define (first-frame env) (car env))

(define the-empty-environment '())
```

<!-- uri: book://sicp/ch4/sec4.1.3/p17 -->

## 4.1.3 · Each frame of

> [!summary] Takeaway
> Each frame of an environment is represented as a pair of lists: a list of the variables bound in that frame and a list of the associated values.

**Key:** Each frame of an environment is represented as a pair of lists: a list of the variables bound in that frame and a list of the associated values. 14

<details><summary>Brief (verbatim)</summary>

- Each frame of an environment is represented as a pair of lists: a list of the variables bound in that frame and a list of the associated values.
- 14

</details>

<details><summary>Full source</summary>

Each frame of an environment is represented as a pair of lists: a [[list]]
of the variables bound in that frame [[and]] a [[list]] of the associated values. 14

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p18 -->

## 4.1.3 · define (make-frame variables

> [!summary] Takeaway
> (define (make-frame variables values) (cons variables values)) (define (frame-variables frame) (car frame)) (define (frame-values frame) (cdr frame)) (define (add-binding-to-frame! var val frame) (set-car! frame (cons var (car frame))) (set-cdr! frame (cons val (cdr frame))))

**Key:** (define (make-frame variables values) (cons variables values)) (define (frame-variables frame) (car frame)) (define (frame-values frame) (cdr frame)) (define (add-binding-to-frame! var val frame) (set-car! frame (cons var (car frame))) (set-cdr! frame (cons val (cdr frame)))) The source illustrates define (make-frame variables.

<details><summary>Brief (verbatim)</summary>

- (define (make-frame variables values) (cons variables values)) (define (frame-variables frame) (car frame)) (define (frame-values frame) (cdr frame)) (define (add-binding-to-frame! var val frame) (set-car! frame (cons var (car frame))) (set-cdr! frame (cons val (cdr frame))))

</details>

<details><summary>Full source</summary>

(define ([[make-frame]] variables values)

  ([[cons]] variables values))
(define (frame-variables frame) (car frame))
(define ([[frame-values]] frame) (cdr frame))
(define ([[add-binding-to-frame]]! var val frame)

  ([[set-car]]! frame ([[cons]] var (car frame)))

  ([[set-cdr]]! frame ([[cons]] val (cdr frame))))

</details>

```scheme
(define (make-frame variables values)

  (cons variables values))
(define (frame-variables frame) (car frame))
(define (frame-values frame) (cdr frame))
(define (add-binding-to-frame! var val frame)

  (set-car! frame (cons var (car frame)))

  (set-cdr! frame (cons val (cdr frame))))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p19 -->

## 4.1.3 · To extend an

> [!summary] Takeaway
> To extend an environment by a new frame that associates variables with values, we make a frame consisting of the list of variables and the list of values, and we adjoin this to the environment.

**Key:** To extend an environment by a new frame that associates variables with values, we make a frame consisting of the list of variables and the list of values, and we adjoin this to the environment. We signal an error if the number of variables does not match the number of values.

<details><summary>Brief (verbatim)</summary>

- To extend an environment by a new frame that associates variables with values, we make a frame consisting of the list of variables and the list of values, and we adjoin this to the environment.
- We signal an error if the number of variables does not match the number of values.

</details>

<details><summary>Full source</summary>

To [[extend]] an environment by a new frame that associates variables with
values, we [[make]] a frame consisting of the [[list]] of variables [[and]] the
[[list]] of values, [[and]] we adjoin this to the environment.  We signal
an [[error]] if the number of variables [[does]] not match the number of values.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p20 -->

## 4.1.3 · define (extend-environment vars

> [!summary] Takeaway
> (define (extend-environment vars vals base-env) (if (= (length vars) (length vals)) (cons (make-frame vars vals) base-env) (if (< (length vars) (length vals)) (error "Too many arguments supplied" vars vals) (error "Too few arguments supplied" vars vals))))

**Key:** (define (extend-environment vars vals base-env) (if (= (length vars) (length vals)) (cons (make-frame vars vals) base-env) (if (< (length vars) (length vals)) (error "Too many arguments supplied" vars vals) (error "Too few arguments supplied" vars vals)))) The source illustrates define (extend-environment vars.

<details><summary>Brief (verbatim)</summary>

- (define (extend-environment vars vals base-env) (if (= (length vars) (length vals)) (cons (make-frame vars vals) base-env) (if (< (length vars) (length vals)) (error "Too many arguments supplied" vars vals) (error "Too few arguments supplied" vars vals))))

</details>

<details><summary>Full source</summary>

(define ([[extend-environment]] vars vals [[base-env]])

  (if (= (length vars) (length vals))

      ([[cons]] ([[make-frame]] vars vals) [[base-env]])

      (if (< (length vars) (length vals))

          ([[error]] "Too many arguments supplied" vars vals)

          ([[error]] "Too few arguments supplied" vars vals))))

</details>

```scheme
(define (extend-environment vars vals base-env)

  (if (= (length vars) (length vals))

      (cons (make-frame vars vals) base-env)

      (if (< (length vars) (length vals))

          (error "Too many arguments supplied" vars vals)

          (error "Too few arguments supplied" vars vals))))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p21 -->

## 4.1.3 · To look up

> [!summary] Takeaway
> To look up a variable in an environment, we scan the list of variables in the first frame.

**Key:** To look up a variable in an environment, we scan the list of variables in the first frame. If we find the desired variable, we return the corresponding element in the list of values.

<details><summary>Brief (verbatim)</summary>

- To look up a variable in an environment, we scan the list of variables in the first frame.
- If we find the desired variable, we return the corresponding element in the list of values.

</details>

<details><summary>Full source</summary>

To look up a variable in an environment, we scan the [[list]] of variables
in the first frame.  If we [[find]] the desired variable, we return
the corresponding element in the [[list]] of values.  If we do not [[find]]
the variable in the current frame, we search the enclosing environment,
[[and]] so on.  If we reach the [[empty]] environment, we signal an “unbound
variable” [[error]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p22 -->

## 4.1.3 · define (lookup-variable-value var

> [!summary] Takeaway
> (define (lookup-variable-value var env) (define (env-loop env) (define (scan vars vals) (cond ((null? vars) (env-loop (enclosing-environment env))) ((eq? var (car vars)) (car vals)) (else (scan (cdr vars) (cdr vals))))) (if (eq? env the-empty-environment) (error "Unbound variable" var) (let ((frame (first-frame env))) (scan (frame-variables frame) (frame-values frame))))) (env-loop env))

**Key:** (define (lookup-variable-value var env) (define (env-loop env) (define (scan vars vals) (cond ((null? vars) (env-loop (enclosing-environment env))) ((eq? var (car vars)) (car vals)) (else (scan (cdr vars) (cdr vals))))) (if (eq? env the-empty-environment) (error "Unbound variable" var) (let ((frame (first-frame env))) (scan (frame-variables frame) (frame-values frame))))) (env-loop env)) The source illustrates define (lookup-variable-value var.

<details><summary>Brief (verbatim)</summary>

- (define (lookup-variable-value var env) (define (env-loop env) (define (scan vars vals) (cond ((null? vars) (env-loop (enclosing-environment env))) ((eq? var (car vars)) (car vals)) (else (scan (cdr vars) (cdr vals))))) (if (eq? env the-empty-environment) (error "Unbound variable" var) (let ((frame (first-frame env))) (scan (frame-variables frame) (frame-values frame))))) (env-loop env))

</details>

<details><summary>Full source</summary>

(define ([[lookup-variable-value]] var [[env]])

  (define ([[env-loop]] [[env]])

    (define (scan vars vals)

      (cond ((null? vars)

             ([[env-loop]] ([[enclosing-environment]] [[env]])))

            ((eq? var (car vars))

             (car vals))

            ([[else]] (scan (cdr vars) (cdr vals)))))

    (if (eq? [[env]] the-[[empty]]-environment)

        ([[error]] "Unbound variable" var)

        ([[let]] ((frame ([[first-frame]] [[env]])))

          (scan (frame-variables frame)

                ([[frame-values]] frame)))))

  ([[env-loop]] [[env]]))

</details>

```scheme
(define (lookup-variable-value var env)

  (define (env-loop env)

    (define (scan vars vals)

      (cond ((null? vars)

             (env-loop (enclosing-environment env)))

            ((eq? var (car vars))

             (car vals))

            (else (scan (cdr vars) (cdr vals)))))

    (if (eq? env the-empty-environment)

        (error "Unbound variable" var)

        (let ((frame (first-frame env)))

          (scan (frame-variables frame)

                (frame-values frame)))))

  (env-loop env))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p23 -->

## 4.1.3 · To set a

> [!summary] Takeaway
> To set a variable to a new value in a specified environment, we scan for the variable, just as in lookup-variable-value , and change the corresponding value when we find it.

**Key:** To set a variable to a new value in a specified environment, we scan for the variable, just as in lookup-variable-value , and change the corresponding value when we find it. The source illustrates to set a.

<details><summary>Brief (verbatim)</summary>

- To set a variable to a new value in a specified environment, we scan for the variable, just as in lookup-variable-value , and change the corresponding value when we find it.

</details>

<details><summary>Full source</summary>

To set a variable to a new value in a specified environment, we scan
for the variable, [[just]] as in [[lookup-variable-value]] , [[and]] [[change]]
the corresponding value when we [[find]] it.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p24 -->

## 4.1.3 · define (set-variable-value! var

> [!summary] Takeaway
> (define (set-variable-value! var val env) (define (env-loop env) (define (scan vars vals) (cond ((null? vars) (env-loop (enclosing-environment env))) ((eq? var (car vars)) (set-car! vals val)) (else (scan (cdr vars) (cdr vals))))) (if (eq? env the-empty-environment) (error "Unbound variable -- SET!" var) (let ((frame (first-frame env))) (scan (frame-variables frame) (frame-values frame))))) (env-loop env))

**Key:** (define (set-variable-value! var val env) (define (env-loop env) (define (scan vars vals) (cond ((null? vars) (env-loop (enclosing-environment env))) ((eq? var (car vars)) (set-car! vals val)) (else (scan (cdr vars) (cdr vals))))) (if (eq? env the-empty-environment) (error "Unbound variable -- SET!" var) (let ((frame (first-frame env))) (scan (frame-variables frame) (frame-values frame))))) (env-loop env)) The source illustrates define (set-variable-value! var.

<details><summary>Brief (verbatim)</summary>

- (define (set-variable-value! var val env) (define (env-loop env) (define (scan vars vals) (cond ((null? vars) (env-loop (enclosing-environment env))) ((eq? var (car vars)) (set-car! vals val)) (else (scan (cdr vars) (cdr vals))))) (if (eq? env the-empty-environment) (error "Unbound variable -- SET!" var) (let ((frame (first-frame env))) (scan (frame-variables frame) (frame-values frame))))) (env-loop env))

</details>

<details><summary>Full source</summary>

(define (set-[[variable-value]]! var val [[env]])

  (define ([[env-loop]] [[env]])

    (define (scan vars vals)

      (cond ((null? vars)

             ([[env-loop]] ([[enclosing-environment]] [[env]])))

            ((eq? var (car vars))

             ([[set-car]]! vals val))

            ([[else]] (scan (cdr vars) (cdr vals)))))

    (if (eq? [[env]] the-[[empty]]-environment)

        ([[error]] "Unbound variable -- SET!" var)

        ([[let]] ((frame ([[first-frame]] [[env]])))

          (scan (frame-variables frame)

                ([[frame-values]] frame)))))

  ([[env-loop]] [[env]]))

</details>

```scheme
(define (set-variable-value! var val env)

  (define (env-loop env)

    (define (scan vars vals)

      (cond ((null? vars)

             (env-loop (enclosing-environment env)))

            ((eq? var (car vars))

             (set-car! vals val))

            (else (scan (cdr vars) (cdr vals)))))

    (if (eq? env the-empty-environment)

        (error "Unbound variable -- SET!" var)

        (let ((frame (first-frame env)))

          (scan (frame-variables frame)

                (frame-values frame)))))

  (env-loop env))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p25 -->

## 4.1.3 · To define a

> [!summary] Takeaway
> To define a variable, we search the first frame for a binding for the variable, and change the binding if it exists (just as in set-variable-value! ).

**Key:** To define a variable, we search the first frame for a binding for the variable, and change the binding if it exists (just as in set-variable-value! ). If no such binding exists, we adjoin one to the first frame.

<details><summary>Brief (verbatim)</summary>

- To define a variable, we search the first frame for a binding for the variable, and change the binding if it exists (just as in set-variable-value! ).
- If no such binding exists, we adjoin one to the first frame.

</details>

<details><summary>Full source</summary>

To define a variable, we search the first frame for a binding for
the variable, [[and]] [[change]] the binding if it exists
([[just]] as in set-[[variable-value]]! ).  If no such binding
exists, we adjoin [[one]] to the first frame.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p26 -->

## 4.1.3 · define (define-variable! var

> [!summary] Takeaway
> (define (define-variable! var val env) (let ((frame (first-frame env))) (define (scan vars vals) (cond ((null? vars) (add-binding-to-frame! var val frame)) ((eq? var (car vars)) (set-car! vals val)) (else (scan (cdr vars) (cdr vals))))) (scan (frame-variables frame) (frame-values frame))))

**Key:** (define (define-variable! var val env) (let ((frame (first-frame env))) (define (scan vars vals) (cond ((null? vars) (add-binding-to-frame! var val frame)) ((eq? var (car vars)) (set-car! vals val)) (else (scan (cdr vars) (cdr vals))))) (scan (frame-variables frame) (frame-values frame)))) The source illustrates define (define-variable! var.

<details><summary>Brief (verbatim)</summary>

- (define (define-variable! var val env) (let ((frame (first-frame env))) (define (scan vars vals) (cond ((null? vars) (add-binding-to-frame! var val frame)) ((eq? var (car vars)) (set-car! vals val)) (else (scan (cdr vars) (cdr vals))))) (scan (frame-variables frame) (frame-values frame))))

</details>

<details><summary>Full source</summary>

(define ([[define-variable]]! var val [[env]])

  ([[let]] ((frame ([[first-frame]] [[env]])))

    (define (scan vars vals)

      (cond ((null? vars)

             ([[add-binding-to-frame]]! var val frame))

            ((eq? var (car vars))

             ([[set-car]]! vals val))

            ([[else]] (scan (cdr vars) (cdr vals)))))

    (scan (frame-variables frame)

          ([[frame-values]] frame))))

</details>

```scheme
(define (define-variable! var val env)

  (let ((frame (first-frame env)))

    (define (scan vars vals)

      (cond ((null? vars)

             (add-binding-to-frame! var val frame))

            ((eq? var (car vars))

             (set-car! vals val))

            (else (scan (cdr vars) (cdr vals)))))

    (scan (frame-variables frame)

          (frame-values frame))))
```

<!-- uri: book://sicp/ch4/sec4.1.3/p27 -->

## 4.1.3 · The method described

> [!summary] Takeaway
> The method described here is only one of many plausible ways to represent environments.

**Key:** The method described here is only one of many plausible ways to represent environments. Since we used data abstraction to isolate the rest of the evaluator from the detailed choice of representation, we could change the environment representation if we wanted to.

<details><summary>Brief (verbatim)</summary>

- The method described here is only one of many plausible ways to represent environments.
- Since we used data abstraction to isolate the rest of the evaluator from the detailed choice of representation, we could change the environment representation if we wanted to.

</details>

<details><summary>Full source</summary>

The method described [[here]] is only [[one]] of many plausible ways to
represent environments.  [[Since]] we used [[data]] abstraction to isolate the
rest of the evaluator from the detailed choice of representation, we
could [[change]] the environment representation if we wanted to.  ([[See]]
exercise 4.11 .)  In a
[[production-quality]] [[Lisp]] system, the speed of the evaluator's
environment operations – especially that of variable [[lookup]] – has a
major impact on the performance of the system.  The representation
described [[here]], [[although]] conceptually simple, is not efficient [[and]]
would not [[ordinarily]] be used in a production system. 15

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p28 -->

## 4.1.3 · Exercise 4.11

> [!summary] Takeaway
> Exercise 4.11.

**Key:** Exercise 4.11. Instead of representing a frame as a pair of lists, we can represent a frame as a list of bindings, where each binding is a name-value pair.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.11.
- Instead of representing a frame as a pair of lists, we can represent a frame as a list of bindings, where each binding is a name-value pair.

</details>

<details><summary>Full source</summary>

Exercise 4.11. [[Instead]] of [[representing]] a frame as a pair of lists, we can represent a
frame as a [[list]] of bindings, where each binding is a [[name-value]] pair.
Rewrite the environment operations to [[use]] this alternative
representation.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p29 -->

## 4.1.3 · Exercise 4.12

> [!summary] Takeaway
> Exercise 4.12.

**Key:** Exercise 4.12. The procedures set-variable-value! , define-variable! , and lookup-variable-value can be expressed in terms of more abstract procedures for traversing the environment structure.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.12.
- The procedures set-variable-value! , define-variable! , and lookup-variable-value can be expressed in terms of more abstract procedures for traversing the environment structure.

</details>

<details><summary>Full source</summary>

Exercise 4.12. The [[procedures]] set-[[variable-value]]! , [[define-variable]]! ,
[[and]] [[lookup-variable-value]] can be expressed in [[terms]] of
more [[abstract]] [[procedures]] for traversing the environment structure.
Define abstractions that capture the common patterns [[and]] [[redefine]]
the three [[procedures]] in [[terms]] of these abstractions.

</details>

<!-- uri: book://sicp/ch4/sec4.1.3/p30 -->

## 4.1.3 · Exercise 4.13

> [!summary] Takeaway
> Exercise 4.13.

**Key:** Exercise 4.13. Scheme allows us to create new bindings for variables by means of define , but provides no way to get rid of bindings.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.13.
- Scheme allows us to create new bindings for variables by means of define , but provides no way to get rid of bindings.

</details>

<details><summary>Full source</summary>

Exercise 4.13. [[Scheme]] allows us to create new bindings for variables by means of define , [[but]] provides no way to [[get]] rid of bindings.  [[Implement]] for
the evaluator a special form [[make]]-unbound! that removes the
binding of a [[given]] symbol from the environment in which the [[make]]-unbound! expression is evaluated.
This problem is not completely specified.  For example,
should we remove only the binding in the first frame of the
environment?  [[Complete]] the specification [[and]] justify [[any]] choices [[you]]
[[make]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p1 -->

## 4.1.4 · Given the evaluator

> [!summary] Takeaway
> Given the evaluator, we have in our hands a description (expressed in Lisp) of the process by which Lisp expressions are evaluated.

**Key:** Given the evaluator, we have in our hands a description (expressed in Lisp) of the process by which Lisp expressions are evaluated. One advantage of expressing the evaluator as a program is that we can run the program.

<details><summary>Brief (verbatim)</summary>

- Given the evaluator, we have in our hands a description (expressed in Lisp) of the process by which Lisp expressions are evaluated.
- One advantage of expressing the evaluator as a program is that we can run the program.

</details>

<details><summary>Full source</summary>

[[Given]] the evaluator, we have in [[our]] hands a description
(expressed in [[Lisp]]) of the process
by which [[Lisp]] expressions [[are]] evaluated.  [[One]] advantage of expressing the
evaluator as a program is that we can [[run]] the program.  This gives us,
[[running]] [[within]] [[Lisp]], a working model of [[how]] [[Lisp]] itself evaluates
expressions.  This can serve as a framework for experimenting with
[[evaluation]] [[rules]], as we shall do later in this chapter.

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p2 -->

## 4.1.4 · Our evaluator program

> [!summary] Takeaway
> Our evaluator program reduces expressions ultimately to the application of primitive procedures.

**Key:** Our evaluator program reduces expressions ultimately to the application of primitive procedures. Therefore, all that we need to run the evaluator is to create a mechanism that calls on the underlying Lisp system to model the application of primitive procedures.

<details><summary>Brief (verbatim)</summary>

- Our evaluator program reduces expressions ultimately to the application of primitive procedures.
- Therefore, all that we need to run the evaluator is to create a mechanism that calls on the underlying Lisp system to model the application of primitive procedures.

</details>

<details><summary>Full source</summary>

[[Our]] evaluator program reduces expressions ultimately to the
[[application]] of primitive [[procedures]].  [[Therefore]], all that we need to
[[run]] the evaluator is to create a mechanism that [[calls]] on the underlying
[[Lisp]] system to model the [[application]] of primitive [[procedures]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p3 -->

## 4.1.4 · There must be

> [!summary] Takeaway
> There must be a binding for each primitive procedure name, so that when eval evaluates the operator of an application of a primitive, it will find an object to pass to apply .

**Key:** There must be a binding for each primitive procedure name, so that when eval evaluates the operator of an application of a primitive, it will find an object to pass to apply . We thus set up a global environment that associates unique objects with the names of the primitive procedures that can appear in the expressions we will be evaluating.

<details><summary>Brief (verbatim)</summary>

- There must be a binding for each primitive procedure name, so that when eval evaluates the operator of an application of a primitive, it will find an object to pass to apply .
- We thus set up a global environment that associates unique objects with the names of the primitive procedures that can appear in the expressions we will be evaluating.

</details>

<details><summary>Full source</summary>

There must be a binding for each primitive procedure name, so that when [[eval]] evaluates the operator of an [[application]] of a primitive, it
will [[find]] an object to pass to [[apply]] .  We thus set up a global
environment that associates [[unique]] [[objects]] with the names of the
primitive [[procedures]] that can appear
in the expressions we will be evaluating.  The
global environment also includes bindings for the symbols true [[and]] false , so that [[they]] can be used as variables in expressions
to be evaluated.

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p4 -->

## 4.1.4 · define (setup-environment) (let

> [!summary] Takeaway
> (define (setup-environment) (let ((initial-env (extend-environment (primitive-procedure-names) (primitive-procedure-objects) the-empty-environment))) (define-variable! 'true true initial-env) (define-variable! 'false false initial-env) initial-env)) (define the-global-environment (setup-environment))

**Key:** (define (setup-environment) (let ((initial-env (extend-environment (primitive-procedure-names) (primitive-procedure-objects) the-empty-environment))) (define-variable! 'true true initial-env) (define-variable! 'false false initial-env) initial-env)) (define the-global-environment (setup-environment)) The source illustrates define (setup-environment) (let.

<details><summary>Brief (verbatim)</summary>

- (define (setup-environment) (let ((initial-env (extend-environment (primitive-procedure-names) (primitive-procedure-objects) the-empty-environment))) (define-variable! 'true true initial-env) (define-variable! 'false false initial-env) initial-env)) (define the-global-environment (setup-environment))

</details>

<details><summary>Full source</summary>

(define ([[setup-environment]])

  ([[let]] ((initial-[[env]]

         ([[extend-environment]] ([[primitive-procedure-names]])

                             ([[primitive-procedure-objects]])

                             the-[[empty]]-environment)))

    ([[define-variable]]! 'true true initial-[[env]])

    ([[define-variable]]! 'false false initial-[[env]])

    initial-[[env]]))
(define the-global-environment ([[setup-environment]]))

</details>

```scheme
(define (setup-environment)

  (let ((initial-env

         (extend-environment (primitive-procedure-names)

                             (primitive-procedure-objects)

                             the-empty-environment)))

    (define-variable! 'true true initial-env)

    (define-variable! 'false false initial-env)

    initial-env))
(define the-global-environment (setup-environment))
```

<!-- uri: book://sicp/ch4/sec4.1.4/p5 -->

## 4.1.4 · It does not

> [!summary] Takeaway
> It does not matter how we represent the primitive procedure objects, so long as apply can identify and apply them by using the procedures primitive-procedure? and apply-primitive-procedure .

**Key:** It does not matter how we represent the primitive procedure objects, so long as apply can identify and apply them by using the procedures primitive-procedure? and apply-primitive-procedure . We have chosen to represent a primitive procedure as a list beginning with the symbol primitive and containing a procedure in the underlying Lisp that implements that primitive.

<details><summary>Brief (verbatim)</summary>

- It does not matter how we represent the primitive procedure objects, so long as apply can identify and apply them by using the procedures primitive-procedure? and apply-primitive-procedure .
- We have chosen to represent a primitive procedure as a list beginning with the symbol primitive and containing a procedure in the underlying Lisp that implements that primitive.

</details>

<details><summary>Full source</summary>

It [[does]] not matter [[how]] we represent the primitive procedure [[objects]],
so long as [[apply]] can identify [[and]] [[apply]] them by [[using]] the
[[procedures]] [[primitive-procedure]]? [[and]] [[apply-primitive-procedure]] .  We have chosen to represent a primitive
procedure as a [[list]] beginning with the symbol primitive [[and]]
containing a procedure in the underlying [[Lisp]] that implements that primitive.

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p6 -->

## 4.1.4 · define (primitive-procedure? proc

> [!summary] Takeaway
> (define (primitive-procedure? proc) (tagged-list? proc 'primitive)) (define (primitive-implementation proc) (cadr proc))

**Key:** (define (primitive-procedure? proc) (tagged-list? proc 'primitive)) (define (primitive-implementation proc) (cadr proc)) The source illustrates define (primitive-procedure? proc.

<details><summary>Brief (verbatim)</summary>

- (define (primitive-procedure? proc) (tagged-list? proc 'primitive)) (define (primitive-implementation proc) (cadr proc))

</details>

<details><summary>Full source</summary>

(define ([[primitive-procedure]]? proc)

  ([[tagged-list]]? proc 'primitive))

(define ([[primitive-implementation]] proc) (cadr proc))

</details>

```scheme
(define (primitive-procedure? proc)

  (tagged-list? proc 'primitive))

(define (primitive-implementation proc) (cadr proc))
```

<!-- uri: book://sicp/ch4/sec4.1.4/p7 -->

## 4.1.4 · Setup-environment will get

> [!summary] Takeaway
> Setup-environment will get the primitive names and implementation procedures from a list: 16

**Key:** Setup-environment will get the primitive names and implementation procedures from a list: 16 The source illustrates setup-environment will get.

<details><summary>Brief (verbatim)</summary>

- Setup-environment will get the primitive names and implementation procedures from a list: 16

</details>

<details><summary>Full source</summary>

[[Setup-environment]] will [[get]] the primitive names [[and]] implementation
[[procedures]] from a [[list]]: 16

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p8 -->

## 4.1.4 · define primitive-procedures (list

> [!summary] Takeaway
> (define primitive-procedures (list (list 'car car) (list 'cdr cdr) (list 'cons cons) (list 'null? null?) <more primitives> )) (define (primitive-procedure-names) (map car primitive-procedures)) (define (primitive-procedure-objects) (map (lambda (proc) (list 'primitive (cadr proc))) primitive-procedures))

**Key:** (define primitive-procedures (list (list 'car car) (list 'cdr cdr) (list 'cons cons) (list 'null? null?) <more primitives> )) (define (primitive-procedure-names) (map car primitive-procedures)) (define (primitive-procedure-objects) (map (lambda (proc) (list 'primitive (cadr proc))) primitive-procedures)) The source illustrates define primitive-procedures (list.

<details><summary>Brief (verbatim)</summary>

- (define primitive-procedures (list (list 'car car) (list 'cdr cdr) (list 'cons cons) (list 'null? null?) <more primitives> )) (define (primitive-procedure-names) (map car primitive-procedures)) (define (primitive-procedure-objects) (map (lambda (proc) (list 'primitive (cadr proc))) primitive-procedures))

</details>

<details><summary>Full source</summary>

(define primitive-[[procedures]]

  ([[list]] ([[list]] 'car car)

        ([[list]] 'cdr cdr)

        ([[list]] '[[cons]] [[cons]])

        ([[list]] 'null? null?)

        <more primitives>

        ))
(define ([[primitive-procedure-names]])

  ([[map]] car

       primitive-[[procedures]]))


(define ([[primitive-procedure-objects]])
  ([[map]] (lambda (proc) ([[list]] 'primitive (cadr proc)))

       primitive-[[procedures]]))

</details>

```scheme
(define primitive-procedures

  (list (list 'car car)

        (list 'cdr cdr)

        (list 'cons cons)

        (list 'null? null?)

        <more primitives>

        ))
(define (primitive-procedure-names)

  (map car

       primitive-procedures))


(define (primitive-procedure-objects)
  (map (lambda (proc) (list 'primitive (cadr proc)))

       primitive-procedures))
```

<!-- uri: book://sicp/ch4/sec4.1.4/p9 -->

## 4.1.4 · To apply a

> [!summary] Takeaway
> To apply a primitive procedure, we simply apply the implementation procedure to the arguments, using the underlying Lisp system: 17

**Key:** To apply a primitive procedure, we simply apply the implementation procedure to the arguments, using the underlying Lisp system: 17 The source illustrates to apply a.

<details><summary>Brief (verbatim)</summary>

- To apply a primitive procedure, we simply apply the implementation procedure to the arguments, using the underlying Lisp system: 17

</details>

<details><summary>Full source</summary>

To [[apply]] a primitive procedure, we simply [[apply]] the implementation
procedure to the arguments, [[using]] the underlying [[Lisp]] system: 17

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p10 -->

## 4.1.4 · define (apply-primitive-procedure proc

> [!summary] Takeaway
> (define (apply-primitive-procedure proc args) (apply-in-underlying-scheme (primitive-implementation proc) args))

**Key:** (define (apply-primitive-procedure proc args) (apply-in-underlying-scheme (primitive-implementation proc) args)) The source illustrates define (apply-primitive-procedure proc.

<details><summary>Brief (verbatim)</summary>

- (define (apply-primitive-procedure proc args) (apply-in-underlying-scheme (primitive-implementation proc) args))

</details>

<details><summary>Full source</summary>

(define ([[apply-primitive-procedure]] proc args)

  ([[apply-in-underlying-scheme]]

   ([[primitive-implementation]] proc) args))

</details>

```scheme
(define (apply-primitive-procedure proc args)

  (apply-in-underlying-scheme

   (primitive-implementation proc) args))
```

<!-- uri: book://sicp/ch4/sec4.1.4/p11 -->

## 4.1.4 · For convenience in

> [!summary] Takeaway
> For convenience in running the metacircular evaluator, we provide a driver loop that models the read-eval-print loop of the underlying Lisp system.

**Key:** For convenience in running the metacircular evaluator, we provide a driver loop that models the read-eval-print loop of the underlying Lisp system. It prints a prompt , reads an input expression, evaluates this expression in the global environment, and prints the result.

<details><summary>Brief (verbatim)</summary>

- For convenience in running the metacircular evaluator, we provide a driver loop that models the read-eval-print loop of the underlying Lisp system.
- It prints a prompt , reads an input expression, evaluates this expression in the global environment, and prints the result.

</details>

<details><summary>Full source</summary>

For convenience in [[running]] the metacircular evaluator, we provide a driver loop that models the [[read-eval-print]] loop of the underlying
[[Lisp]] system.  It prints a prompt , reads an input expression,
evaluates this expression in the global environment, [[and]] prints the
result.  We precede each printed result by an output prompt so
as to distinguish the value of the expression from other
output that may be printed. 18

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p12 -->

## 4.1.4 · define input-prompt ";;; M-Eval

> [!summary] Takeaway
> (define input-prompt ";;; M-Eval input:") (define output-prompt ";;; M-Eval value:") (define (driver-loop) (prompt-for-input input-prompt) (let ((input (read))) (let ((output (eval input the-global-environment))) (announce-output output-prompt) (user-print output))) (driver-loop)) (define (prompt-for-input string) (newline) (newline) (display string) (newline)) (define (announce-output string) (newline) (display string) (newline))

**Key:** (define input-prompt ";;; M-Eval input:") (define output-prompt ";;; M-Eval value:") (define (driver-loop) (prompt-for-input input-prompt) (let ((input (read))) (let ((output (eval input the-global-environment))) (announce-output output-prompt) (user-print output))) (driver-loop)) (define (prompt-for-input string) (newline) (newline) (display string) (newline)) (define (announce-output string) (newline) (display string) (newline)) The source illustrates define input-prompt ";;; m-eval.

<details><summary>Brief (verbatim)</summary>

- (define input-prompt ";;; M-Eval input:") (define output-prompt ";;; M-Eval value:") (define (driver-loop) (prompt-for-input input-prompt) (let ((input (read))) (let ((output (eval input the-global-environment))) (announce-output output-prompt) (user-print output))) (driver-loop)) (define (prompt-for-input string) (newline) (newline) (display string) (newline)) (define (announce-output string) (newline) (display string) (newline))

</details>

<details><summary>Full source</summary>

(define input-prompt ";;; [[M-Eval]] input:")

(define output-prompt ";;; [[M-Eval]] value:")
(define ([[driver-loop]])

  (prompt-for-input input-prompt)

  ([[let]] ((input ([[read]])))

    ([[let]] ((output ([[eval]] input the-global-environment)))

      ([[announce-output]] output-prompt)

      (user-print output)))

  ([[driver-loop]]))
(define (prompt-for-input string)

  (newline) (newline) (display string) (newline))

(define ([[announce-output]] string)

  (newline) (display string) (newline))

</details>

```scheme
(define input-prompt ";;; M-Eval input:")

(define output-prompt ";;; M-Eval value:")
(define (driver-loop)

  (prompt-for-input input-prompt)

  (let ((input (read)))

    (let ((output (eval input the-global-environment)))

      (announce-output output-prompt)

      (user-print output)))

  (driver-loop))
(define (prompt-for-input string)

  (newline) (newline) (display string) (newline))

(define (announce-output string)

  (newline) (display string) (newline))
```

<!-- uri: book://sicp/ch4/sec4.1.4/p13 -->

## 4.1.4 · We use a

> [!summary] Takeaway
> We use a special printing procedure, user-print , to avoid printing the environment part of a compound procedure, which may be a very long list (or may even contain cycles).

**Key:** We use a special printing procedure, user-print , to avoid printing the environment part of a compound procedure, which may be a very long list (or may even contain cycles). The source illustrates we use a.

<details><summary>Brief (verbatim)</summary>

- We use a special printing procedure, user-print , to avoid printing the environment part of a compound procedure, which may be a very long list (or may even contain cycles).

</details>

<details><summary>Full source</summary>

We [[use]] a special printing procedure, user-print , to avoid printing the
environment [[part]] of a [[compound]] procedure, which may be a very long [[list]]
(or may [[even]] contain cycles).

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p14 -->

## 4.1.4 · define (user-print object

> [!summary] Takeaway
> (define (user-print object) (if (compound-procedure? object) (display (list 'compound-procedure (procedure-parameters object) (procedure-body object) '<procedure-env>)) (display object)))

**Key:** (define (user-print object) (if (compound-procedure? object) (display (list 'compound-procedure (procedure-parameters object) (procedure-body object) '<procedure-env>)) (display object))) The source illustrates define (user-print object.

<details><summary>Brief (verbatim)</summary>

- (define (user-print object) (if (compound-procedure? object) (display (list 'compound-procedure (procedure-parameters object) (procedure-body object) '<procedure-env>)) (display object)))

</details>

<details><summary>Full source</summary>

(define (user-print object)

  (if ([[compound-procedure]]? object)

      (display ([[list]] '[[compound-procedure]]

                     (procedure-parameters object)

                     ([[procedure-body]] object)

                     '<procedure-[[env]]>))

      (display object)))

</details>

```scheme
(define (user-print object)

  (if (compound-procedure? object)

      (display (list 'compound-procedure

                     (procedure-parameters object)

                     (procedure-body object)

                     '<procedure-env>))

      (display object)))
```

<!-- uri: book://sicp/ch4/sec4.1.4/p15 -->

## 4.1.4 · Now all we

> [!summary] Takeaway
> Now all we need to do to run the evaluator is to initialize the global environment and start the driver loop.

**Key:** Now all we need to do to run the evaluator is to initialize the global environment and start the driver loop. Here is a sample interaction:

<details><summary>Brief (verbatim)</summary>

- Now all we need to do to run the evaluator is to initialize the global environment and start the driver loop.
- Here is a sample interaction:

</details>

<details><summary>Full source</summary>

Now all we need to do to [[run]] the evaluator is to initialize the
global environment [[and]] [[start]] the driver loop.  [[Here]] is a sample
interaction:

</details>

<!-- uri: book://sicp/ch4/sec4.1.4/p16 -->

## 4.1.4 · define the-global-environment (setup-environment

> [!summary] Takeaway
> (define the-global-environment (setup-environment)) (driver-loop) ;;; M-Eval input: (define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y)))) ;;; M-Eval value: ok ;;; M-Eval input: (append '(a b c) '(d e f)) ;;; M-Eval value: (a b c d e f)

**Key:** (define the-global-environment (setup-environment)) (driver-loop) ;;; M-Eval input: (define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y)))) ;;; M-Eval value: ok ;;; M-Eval input: (append '(a b c) '(d e f)) ;;; M-Eval value: (a b c d e f) The source illustrates define the-global-environment (setup-environment.

<details><summary>Brief (verbatim)</summary>

- (define the-global-environment (setup-environment)) (driver-loop) ;;; M-Eval input: (define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y)))) ;;; M-Eval value: ok ;;; M-Eval input: (append '(a b c) '(d e f)) ;;; M-Eval value: (a b c d e f)

</details>

<details><summary>Full source</summary>

(define the-global-environment ([[setup-environment]]))

([[driver-loop]])
;;; [[M-Eval]] input:

(define (append x y)

  (if (null? x)

      y

      ([[cons]] (car x)

            (append (cdr x) y))))
;;; [[M-Eval]] value:
ok
;;; [[M-Eval]] input:

(append '(a b c) '(d e f))
;;; [[M-Eval]] value:
(a b c d e f)

</details>

```scheme
(define the-global-environment (setup-environment))

(driver-loop)
;;; M-Eval input:

(define (append x y)

  (if (null? x)

      y

      (cons (car x)

            (append (cdr x) y))))
;;; M-Eval value:
ok
;;; M-Eval input:

(append '(a b c) '(d e f))
;;; M-Eval value:
(a b c d e f)
```

<!-- uri: book://sicp/ch4/sec4.1.4/p17 -->

## 4.1.4 · Exercise 4.14

> [!summary] Takeaway
> Exercise 4.14.

**Key:** Exercise 4.14. Eva Lu Ator and Louis Reasoner are each experimenting with the metacircular evaluator.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.14.
- Eva Lu Ator and Louis Reasoner are each experimenting with the metacircular evaluator.

</details>

<details><summary>Full source</summary>

Exercise 4.14. [[Eva Lu Ator]] [[and]] [[Louis Reasoner]] [[are]] each experimenting with the
metacircular evaluator.  [[Eva]] types in the definition of [[map]] , [[and]]
runs some [[test]] [[programs]] that [[use]] it.  [[They]] work fine.  [[Louis]], in [[contrast]],
has installed the system version of [[map]] as a primitive for the
metacircular evaluator.  When he tries it, things go terribly
wrong.  [[Explain]] [[why]] [[Louis]]'s [[map]] fails [[even]] though [[Eva]]'s works.

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p1 -->

## 4.1.5 · In thinking about

> [!summary] Takeaway
> In thinking about a Lisp program that evaluates Lisp expressions, an analogy might be helpful.

**Key:** In thinking about a Lisp program that evaluates Lisp expressions, an analogy might be helpful. One operational view of the meaning of a program is that a program is a description of an abstract (perhaps infinitely large) machine.

<details><summary>Brief (verbatim)</summary>

- In thinking about a Lisp program that evaluates Lisp expressions, an analogy might be helpful.
- One operational view of the meaning of a program is that a program is a description of an abstract (perhaps infinitely large) machine.

</details>

<details><summary>Full source</summary>

In thinking about a [[Lisp]] program that evaluates [[Lisp]] expressions, an
analogy might be helpful.  [[One]] operational view of the meaning of a
program is that a program is a description of an [[abstract]] (perhaps
infinitely large) machine.  For example, consider the familiar
program to [[compute]] factorials:

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p2 -->

## 4.1.5 · define (factorial n

> [!summary] Takeaway
> (define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n)))

**Key:** (define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n))) The source illustrates define (factorial n.

<details><summary>Brief (verbatim)</summary>

- (define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n)))

</details>

<details><summary>Full source</summary>

(define (factorial n)

  (if (= n 1)

      1

      (* (factorial (- n 1)) n)))

</details>

```scheme
(define (factorial n)

  (if (= n 1)

      1

      (* (factorial (- n 1)) n)))
```

<!-- uri: book://sicp/ch4/sec4.1.5/p3 -->

## 4.1.5 · We may regard

> [!summary] Takeaway
> We may regard this program as the description of a machine containing parts that decrement, multiply, and test for equality, together with a two-position switch and another factorial machine.

**Key:** We may regard this program as the description of a machine containing parts that decrement, multiply, and test for equality, together with a two-position switch and another factorial machine. (The factorial machine is infinite because it contains another factorial machine within it.) Figure 4.2 is a flow diagram for the factorial machine, showing how the parts are wired together.

<details><summary>Brief (verbatim)</summary>

- We may regard this program as the description of a machine containing parts that decrement, multiply, and test for equality, together with a two-position switch and another factorial machine.
- (The factorial machine is infinite because it contains another factorial machine within it.) Figure 4.2 is a flow diagram for the factorial machine, showing how the parts are wired together.

</details>

<details><summary>Full source</summary>

We may regard this program as the description of a machine containing
parts that decrement, multiply, [[and]] [[test]] for equality, together with a
[[two-position]] switch [[and]] [[another]] factorial machine. (The factorial
machine is infinite because it contains [[another]] factorial machine
[[within]] it.)  [[Figure]] 4.2 is a flow diagram for the
factorial machine, showing [[how]] the parts [[are]] wired together.

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p4 -->

## 4.1.5 · In a similar

> [!summary] Takeaway
> In a similar way, we can regard the evaluator as a very special machine that takes as input a description of a machine.

**Key:** In a similar way, we can regard the evaluator as a very special machine that takes as input a description of a machine. Given this input, the evaluator configures itself to emulate the machine described.

<details><summary>Brief (verbatim)</summary>

- In a similar way, we can regard the evaluator as a very special machine that takes as input a description of a machine.
- Given this input, the evaluator configures itself to emulate the machine described.

</details>

<details><summary>Full source</summary>

In a similar way, we can regard the evaluator as a very special
machine that takes as input a description of a machine.  [[Given]] this
input, the evaluator configures itself to emulate the machine
described.  For example, if we feed [[our]] evaluator the definition of factorial , as shown in [[figure]] 4.3 , the
evaluator will be able to [[compute]] factorials.

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p5 -->

## 4.1.5 · From this perspective

> [!summary] Takeaway
> From this perspective, our evaluator is seen to be a universal machine .

**Key:** From this perspective, our evaluator is seen to be a universal machine . It mimics other machines when these are described as Lisp programs.

<details><summary>Brief (verbatim)</summary>

- From this perspective, our evaluator is seen to be a universal machine .
- It mimics other machines when these are described as Lisp programs.

</details>

<details><summary>Full source</summary>

From this perspective, [[our]] evaluator is seen to be a universal machine .
It mimics other machines when these [[are]] described as [[Lisp]] [[programs]]. 19 This is striking. [[Try]] to [[imagine]] an analogous evaluator for [[electrical]]
[[circuits]].  This would be a circuit that takes as input a signal
encoding the plans for some other circuit, such as a filter.  [[Given]]
this input, the circuit evaluator would then behave [[like]] a filter with
the same description.  Such a universal [[electrical]] circuit is
[[almost]] unimaginably complex.  It is remarkable that the program
evaluator is a [[rather]] simple program. 20

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p6 -->

## 4.1.5 · Another striking aspect

> [!summary] Takeaway
> Another striking aspect of the evaluator is that it acts as a bridge between the data objects that are manipulated by our programming language and the programming language itself.

**Key:** Another striking aspect of the evaluator is that it acts as a bridge between the data objects that are manipulated by our programming language and the programming language itself. Imagine that the evaluator program (implemented in Lisp) is running, and that a user is typing expressions to the evaluator and observing the results.

<details><summary>Brief (verbatim)</summary>

- Another striking aspect of the evaluator is that it acts as a bridge between the data objects that are manipulated by our programming language and the programming language itself.
- Imagine that the evaluator program (implemented in Lisp) is running, and that a user is typing expressions to the evaluator and observing the results.

</details>

<details><summary>Full source</summary>

[[Another]] striking aspect of the evaluator is that it acts as a bridge
between the [[data]] [[objects]] that [[are]] manipulated by [[our]] programming
language [[and]] the programming language itself.  [[Imagine]] that the
evaluator program (implemented in [[Lisp]]) is [[running]], [[and]] that a user is
typing expressions to the evaluator [[and]] observing the results.  From
the perspective of the user, an input expression such as (* x x) is an expression in the programming language, which the evaluator
should [[execute]].  From the perspective of the evaluator, however, the
expression is simply a [[list]] (in this case, a [[list]] of three symbols: * , x , [[and]] x ) that is to be manipulated [[according]] to
a [[well-defined]] set of [[rules]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p7 -->

## 4.1.5 · That the user

> [!summary] Takeaway
> That the user's programs are the evaluator's data need not be a source of confusion.

**Key:** That the user's programs are the evaluator's data need not be a source of confusion. In fact, it is sometimes convenient to ignore this distinction, and to give the user the ability to explicitly evaluate a data object as a Lisp expression, by making eval available for use in programs.

<details><summary>Brief (verbatim)</summary>

- That the user's programs are the evaluator's data need not be a source of confusion.
- In fact, it is sometimes convenient to ignore this distinction, and to give the user the ability to explicitly evaluate a data object as a Lisp expression, by making eval available for use in programs.

</details>

<details><summary>Full source</summary>

That the user's [[programs]] [[are]] the evaluator's [[data]] need not be a source
of confusion.  In fact, it is [[sometimes]] convenient to ignore this
distinction, [[and]] to [[give]] the user the ability to explicitly [[evaluate]] a
[[data]] object as a [[Lisp]] expression, by making [[eval]] available for
[[use]] in [[programs]].  [[Many Lisp]] dialects provide a primitive [[eval]] procedure that takes as arguments an expression [[and]] an environment [[and]]
evaluates the expression relative to the environment. 21 Thus,

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p8 -->

## 4.1.5 · eval '(* 5 5

> [!summary] Takeaway
> (eval '(* 5 5) user-initial-environment)

**Key:** (eval '(* 5 5) user-initial-environment) The source illustrates eval '(* 5 5.

<details><summary>Brief (verbatim)</summary>

- (eval '(* 5 5) user-initial-environment)

</details>

<details><summary>Full source</summary>

([[eval]] '(* 5 5) user-initial-environment)

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p9 -->

## 4.1.5 · and

> [!summary] Takeaway
> and

**Key:** and The source illustrates and.

<details><summary>Brief (verbatim)</summary>

- and

</details>

<details><summary>Full source</summary>

[[and]]

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p10 -->

## 4.1.5 · eval (cons '* (list

> [!summary] Takeaway
> (eval (cons '* (list 5 5)) user-initial-environment)

**Key:** (eval (cons '* (list 5 5)) user-initial-environment) The source illustrates eval (cons '* (list.

<details><summary>Brief (verbatim)</summary>

- (eval (cons '* (list 5 5)) user-initial-environment)

</details>

<details><summary>Full source</summary>

([[eval]] ([[cons]] '* ([[list]] 5 5)) user-initial-environment)

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p11 -->

## 4.1.5 · will both return

> [!summary] Takeaway
> will both return 25.

**Key:** will both return 25. 22

<details><summary>Brief (verbatim)</summary>

- will both return 25.
- 22

</details>

<details><summary>Full source</summary>

will [[both]] return 25. 22

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p12 -->

## 4.1.5 · Exercise 4.15

> [!summary] Takeaway
> Exercise 4.15.

**Key:** Exercise 4.15. Given a one-argument procedure p and an object a , p is said to “halt” on a if evaluating the expression (p a) returns a value (as opposed to terminating with an error message or running forever).

<details><summary>Brief (verbatim)</summary>

- Exercise 4.15.
- Given a one-argument procedure p and an object a , p is said to “halt” on a if evaluating the expression (p a) returns a value (as opposed to terminating with an error message or running forever).

</details>

<details><summary>Full source</summary>

Exercise 4.15. [[Given]] a [[one-argument]] procedure p [[and]] an object a , p is said to “halt” on a if evaluating the expression (p
a) returns a value (as opposed to terminating with an [[error]] message
or [[running]] forever).  [[Show]] that it is impossible to [[write]] a procedure halts? that correctly determines whether p halts on a for [[any]] procedure p [[and]] object a .  [[Use]] the following
reasoning: If [[you]] had such a procedure halts? , [[you]] could
[[implement]] the following program:

</details>

<!-- uri: book://sicp/ch4/sec4.1.5/p13 -->

## 4.1.5 · define (run-forever) (run-forever

> [!summary] Takeaway
> (define (run-forever) (run-forever)) (define (try p) (if (halts? p p) (run-forever) 'halted))

**Key:** (define (run-forever) (run-forever)) (define (try p) (if (halts? p p) (run-forever) 'halted)) The source illustrates define (run-forever) (run-forever.

<details><summary>Brief (verbatim)</summary>

- (define (run-forever) (run-forever)) (define (try p) (if (halts? p p) (run-forever) 'halted))

</details>

<details><summary>Full source</summary>

(define ([[run]]-forever) ([[run]]-forever))


(define ([[try]] p)

  (if (halts? p p)

      ([[run]]-forever)

      'halted))

</details>

```scheme
(define (run-forever) (run-forever))


(define (try p)

  (if (halts? p p)

      (run-forever)

      'halted))
```

<!-- uri: book://sicp/ch4/sec4.1.5/p14 -->

## 4.1.5 · Now consider evaluating

> [!summary] Takeaway
> Now consider evaluating the expression (try try) and show that any possible outcome (either halting or running forever) violates the intended behavior of halts? .

**Key:** Now consider evaluating the expression (try try) and show that any possible outcome (either halting or running forever) violates the intended behavior of halts? . 23

<details><summary>Brief (verbatim)</summary>

- Now consider evaluating the expression (try try) and show that any possible outcome (either halting or running forever) violates the intended behavior of halts? .
- 23

</details>

<details><summary>Full source</summary>

Now consider evaluating the expression ([[try]] [[try]]) [[and]] [[show]] that
[[any]] possible outcome ([[either]] halting or [[running]] forever) violates the
intended behavior of halts? . 23

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p1 -->

## 4.1.6 · Our environment model

> [!summary] Takeaway
> Our environment model of evaluation and our metacircular evaluator execute definitions in sequence, extending the environment frame one definition at a time.

**Key:** Our environment model of evaluation and our metacircular evaluator execute definitions in sequence, extending the environment frame one definition at a time. This is particularly convenient for interactive program development, in which the programmer needs to freely mix the application of procedures with the definition of new procedures.

<details><summary>Brief (verbatim)</summary>

- Our environment model of evaluation and our metacircular evaluator execute definitions in sequence, extending the environment frame one definition at a time.
- This is particularly convenient for interactive program development, in which the programmer needs to freely mix the application of procedures with the definition of new procedures.

</details>

<details><summary>Full source</summary>

[[Our]] environment model of [[evaluation]] [[and]] [[our]] metacircular evaluator [[execute]]
[[definitions]] in sequence, extending the environment frame [[one]]
definition at a time.  This is particularly convenient for interactive
program development, in which the programmer needs to freely mix the
[[application]] of [[procedures]] with the definition of new [[procedures]].
However, if we [[think]] carefully about the internal [[definitions]]
used to [[implement]] block structure (introduced in
[[section]] 1.1.8 ), we will [[find]] that [[name-by-name]] extension
of the environment may not be the best way to define local variables.

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p2 -->

## 4.1.6 · Consider a procedure

> [!summary] Takeaway
> Consider a procedure with internal definitions, such as

**Key:** Consider a procedure with internal definitions, such as The source illustrates consider a procedure.

<details><summary>Brief (verbatim)</summary>

- Consider a procedure with internal definitions, such as

</details>

<details><summary>Full source</summary>

Consider a procedure with internal [[definitions]], such as

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p3 -->

## 4.1.6 · define (f x

> [!summary] Takeaway
> (define (f x) (define (even? n) (if (= n 0) true (odd? (- n 1)))) (define (odd? n) (if (= n 0) false (even? (- n 1)))) <rest of body of f>)

**Key:** (define (f x) (define (even? n) (if (= n 0) true (odd? (- n 1)))) (define (odd? n) (if (= n 0) false (even? (- n 1)))) <rest of body of f>) The source illustrates define (f x.

<details><summary>Brief (verbatim)</summary>

- (define (f x) (define (even? n) (if (= n 0) true (odd? (- n 1)))) (define (odd? n) (if (= n 0) false (even? (- n 1)))) <rest of body of f>)

</details>

<details><summary>Full source</summary>

(define (f x)

  (define ([[even]]? n)

    (if (= n 0)

        true

        (odd? (- n 1))))

  (define (odd? n)

    (if (= n 0)

        false

        ([[even]]? (- n 1))))

  <rest of body of f>)

</details>

```scheme
(define (f x)

  (define (even? n)

    (if (= n 0)

        true

        (odd? (- n 1))))

  (define (odd? n)

    (if (= n 0)

        false

        (even? (- n 1))))

  <rest of body of f>)
```

<!-- uri: book://sicp/ch4/sec4.1.6/p4 -->

## 4.1.6 · Our intention here

> [!summary] Takeaway
> Our intention here is that the name odd? in the body of the procedure even? should refer to the procedure odd? that is defined after even? .

**Key:** Our intention here is that the name odd? in the body of the procedure even? should refer to the procedure odd? that is defined after even? . The scope of the name odd? is the entire body of f , not just the portion of the body of f starting at the point where the define for odd? occurs.

<details><summary>Brief (verbatim)</summary>

- Our intention here is that the name odd? in the body of the procedure even? should refer to the procedure odd? that is defined after even? .
- The scope of the name odd? is the entire body of f , not just the portion of the body of f starting at the point where the define for odd? occurs.

</details>

<details><summary>Full source</summary>

[[Our]] intention [[here]] is that the name odd? in the body of the
procedure [[even]]? should refer to the procedure odd? that is
defined after [[even]]? .  The scope of the name odd? is the
entire body of f , not [[just]] the portion of the body of f starting at the point where the define for odd? occurs.
[[Indeed]], when we consider that odd? is itself defined in [[terms]] of [[even]]? – so that [[even]]? [[and]] odd? [[are]] mutually
[[recursive]] [[procedures]] – we [[see]] that the only satisfactory
interpretation of the [[two]] define s is to regard them as if the
names [[even]]? [[and]] odd? were being added to the environment
simultaneously.
More [[generally]], in block structure, the scope of a local name is the
entire procedure body in which the define is evaluated.

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p5 -->

## 4.1.6 · As it happens

> [!summary] Takeaway
> As it happens, our interpreter will evaluate calls to f correctly, but for an “accidental” reason: Since the definitions of the internal procedures come first, no calls to these procedures will be evaluated until all of them have been defined.

**Key:** As it happens, our interpreter will evaluate calls to f correctly, but for an “accidental” reason: Since the definitions of the internal procedures come first, no calls to these procedures will be evaluated until all of them have been defined. Hence, odd? will have been defined by the time even? is executed.

<details><summary>Brief (verbatim)</summary>

- As it happens, our interpreter will evaluate calls to f correctly, but for an “accidental” reason: Since the definitions of the internal procedures come first, no calls to these procedures will be evaluated until all of them have been defined.
- Hence, odd? will have been defined by the time even? is executed.

</details>

<details><summary>Full source</summary>

As it happens, [[our]] interpreter will [[evaluate]] [[calls]] to f correctly, [[but]] for an “accidental” reason: [[Since]] the [[definitions]] of
the internal [[procedures]] come first, no [[calls]] to these [[procedures]] will
be evaluated until all of them have been defined.  [[Hence]], odd? will have been defined by the time [[even]]? is executed.  In fact,
[[our]] sequential [[evaluation]] mechanism will [[give]] the same result as a
mechanism that directly implements simultaneous definition for [[any]]
procedure in which the internal [[definitions]] come first in a body [[and]]
[[evaluation]] of the value expressions for the defined variables doesn't
[[actually]] [[use]] [[any]] of the defined variables.
(For an example of a procedure that doesn't obey these restrictions,
so that sequential definition isn't equivalent to simultaneous definition,
[[see]] exercise 4.19 .) 24

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p6 -->

## 4.1.6 · There is, however

> [!summary] Takeaway
> There is, however, a simple way to treat definitions so that internally defined names have truly simultaneous scope – just create all local variables that will be in the current environment before evaluating any of the value expressions.

**Key:** There is, however, a simple way to treat definitions so that internally defined names have truly simultaneous scope – just create all local variables that will be in the current environment before evaluating any of the value expressions. One way to do this is by a syntax transformation on lambda expressions.

<details><summary>Brief (verbatim)</summary>

- There is, however, a simple way to treat definitions so that internally defined names have truly simultaneous scope – just create all local variables that will be in the current environment before evaluating any of the value expressions.
- One way to do this is by a syntax transformation on lambda expressions.

</details>

<details><summary>Full source</summary>

There is, however, a simple way to treat [[definitions]] so that
internally defined names have truly simultaneous scope – [[just]] create
all local variables that will be in the current environment [[before]]
evaluating [[any]] of the value expressions.  [[One]] way to do this is by a
syntax transformation on lambda expressions.  [[Before]] evaluating
the body of a lambda expression, we “scan out” [[and]] eliminate
all the internal [[definitions]] in the body.  The internally defined
variables will be created with a [[let]] [[and]] then set to [[their]]
values by [[assignment]].  For example, the procedure

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p7 -->

## 4.1.6 · lambda <vars> (define

> [!summary] Takeaway
> (lambda <vars> (define u <e1>) (define v <e2>) <e3>)

**Key:** (lambda <vars> (define u <e1>) (define v <e2>) <e3>) The source illustrates lambda <vars> (define.

<details><summary>Brief (verbatim)</summary>

- (lambda <vars> (define u <e1>) (define v <e2>) <e3>)

</details>

<details><summary>Full source</summary>

(lambda <vars>

  (define u <e1>)

  (define v <e2>)

  <e3>)

</details>

```scheme
(lambda <vars>

  (define u <e1>)

  (define v <e2>)

  <e3>)
```

<!-- uri: book://sicp/ch4/sec4.1.6/p8 -->

## 4.1.6 · would be transformed

> [!summary] Takeaway
> would be transformed into

**Key:** would be transformed into The source illustrates would be transformed.

<details><summary>Brief (verbatim)</summary>

- would be transformed into

</details>

<details><summary>Full source</summary>

would be transformed into

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p9 -->

## 4.1.6 · lambda <vars> (let

> [!summary] Takeaway
> (lambda <vars> (let ((u '*unassigned*) (v '*unassigned*)) (set! u <e1>) (set! v <e2>) <e3>))

**Key:** (lambda <vars> (let ((u '*unassigned*) (v '*unassigned*)) (set! u <e1>) (set! v <e2>) <e3>)) The source illustrates lambda <vars> (let.

<details><summary>Brief (verbatim)</summary>

- (lambda <vars> (let ((u '*unassigned*) (v '*unassigned*)) (set! u <e1>) (set! v <e2>) <e3>))

</details>

<details><summary>Full source</summary>

(lambda <vars>

  ([[let]] ((u '*unassigned*)

        (v '*unassigned*))

    (set! u <e1>)

    (set! v <e2>)

    <e3>))

</details>

```scheme
(lambda <vars>

  (let ((u '*unassigned*)

        (v '*unassigned*))

    (set! u <e1>)

    (set! v <e2>)

    <e3>))
```

<!-- uri: book://sicp/ch4/sec4.1.6/p10 -->

## 4.1.6 · where *unassigned* is

> [!summary] Takeaway
> where *unassigned* is a special symbol that causes looking up a variable to signal an error if an attempt is made to use the value of the not-yet-assigned variable.

**Key:** where *unassigned* is a special symbol that causes looking up a variable to signal an error if an attempt is made to use the value of the not-yet-assigned variable. The source illustrates where *unassigned* is.

<details><summary>Brief (verbatim)</summary>

- where *unassigned* is a special symbol that causes looking up a variable to signal an error if an attempt is made to use the value of the not-yet-assigned variable.

</details>

<details><summary>Full source</summary>

where *unassigned* is a special symbol that causes looking up a
variable to signal an [[error]] if an attempt is made to [[use]] the value of
the not-[[yet]]-assigned variable.

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p11 -->

## 4.1.6 · An alternative strategy

> [!summary] Takeaway
> An alternative strategy for scanning out internal definitions is shown in exercise 4.18 .

**Key:** An alternative strategy for scanning out internal definitions is shown in exercise 4.18 . Unlike the transformation shown above, this enforces the restriction that the defined variables' values can be evaluated without using any of the variables' values.

<details><summary>Brief (verbatim)</summary>

- An alternative strategy for scanning out internal definitions is shown in exercise 4.18 .
- Unlike the transformation shown above, this enforces the restriction that the defined variables' values can be evaluated without using any of the variables' values.

</details>

<details><summary>Full source</summary>

An alternative strategy for scanning out internal [[definitions]] is shown
in exercise 4.18 .  [[Unlike]] the transformation
shown above, this enforces the restriction that the defined variables'
values can be evaluated without [[using]] [[any]] of the variables' values. 25

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p12 -->

## 4.1.6 · Exercise 4.16

> [!summary] Takeaway
> Exercise 4.16.

**Key:** Exercise 4.16. In this exercise we implement the method just described for interpreting internal definitions.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.16.
- In this exercise we implement the method just described for interpreting internal definitions.

</details>

<details><summary>Full source</summary>

Exercise 4.16. In this exercise we [[implement]] the method [[just]] described for
interpreting internal [[definitions]].
We assume that the evaluator supports [[let]] ([[see]] exercise 4.6 ).

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p13 -->

## 4.1.6 · Change lookup-variable-value (section

> [!summary] Takeaway
> Change lookup-variable-value (section 4.1.3 ) to signal an error if the value it finds is the symbol *unassigned* .

**Key:** Change lookup-variable-value (section 4.1.3 ) to signal an error if the value it finds is the symbol *unassigned* . The source illustrates change lookup-variable-value (section.

<details><summary>Brief (verbatim)</summary>

- Change lookup-variable-value (section 4.1.3 ) to signal an error if the value it finds is the symbol *unassigned* .

</details>

<details><summary>Full source</summary>

a.  [[Change]] [[lookup-variable-value]] ([[section]] 4.1.3 ) to signal an [[error]] if
the value it finds is the symbol *unassigned* .

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p14 -->

## 4.1.6 · Write a procedure

> [!summary] Takeaway
> Write a procedure scan-out-defines that takes a procedure body and returns an equivalent one that has no internal definitions, by making the transformation described above.

**Key:** Write a procedure scan-out-defines that takes a procedure body and returns an equivalent one that has no internal definitions, by making the transformation described above. The source illustrates write a procedure.

<details><summary>Brief (verbatim)</summary>

- Write a procedure scan-out-defines that takes a procedure body and returns an equivalent one that has no internal definitions, by making the transformation described above.

</details>

<details><summary>Full source</summary>

b.  [[Write]] a procedure [[scan-out-defines]] that takes a
procedure body [[and]] returns an equivalent [[one]] that has no internal
[[definitions]], by making the transformation described above.

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p15 -->

## 4.1.6 · Install scan-out-defines in

> [!summary] Takeaway
> Install scan-out-defines in the interpreter, either in make-procedure or in procedure-body (see section 4.1.3 ).

**Key:** Install scan-out-defines in the interpreter, either in make-procedure or in procedure-body (see section 4.1.3 ). Which place is better?

<details><summary>Brief (verbatim)</summary>

- Install scan-out-defines in the interpreter, either in make-procedure or in procedure-body (see section 4.1.3 ).
- Which place is better?

</details>

<details><summary>Full source</summary>

c.  [[Install]] [[scan-out-defines]] in the interpreter, [[either]] in [[make-procedure]] or in [[procedure-body]] ([[see]]
[[section]] 4.1.3 ).  Which place is [[better]]?
[[Why]]?

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p16 -->

## 4.1.6 · Exercise 4.17

> [!summary] Takeaway
> Exercise 4.17.

**Key:** Exercise 4.17. Draw diagrams of the environment in effect when evaluating the expression < e3 > in the procedure in the text, comparing how this will be structured when definitions are interpreted sequentially with how it will be structured if definitions are scanned out as described.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.17.
- Draw diagrams of the environment in effect when evaluating the expression < e3 > in the procedure in the text, comparing how this will be structured when definitions are interpreted sequentially with how it will be structured if definitions are scanned out as described.

</details>

<details><summary>Full source</summary>

Exercise 4.17. [[Draw]] diagrams of the environment in effect when evaluating the
expression < e3 > in the procedure in the text, [[comparing]] [[how]] this
will be structured when [[definitions]] [[are]] interpreted sequentially with
[[how]] it will be structured if [[definitions]] [[are]] scanned out as described.
[[Why]] is there an extra frame in the transformed program?  [[Explain]] [[why]]
this difference in environment structure can never [[make]] a difference
in the behavior of a correct program.  [[Design]] a way to [[make]] the
interpreter [[implement]] the “simultaneous” scope [[rule]] for internal
[[definitions]] without [[constructing]] the extra frame.

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p17 -->

## 4.1.6 · Exercise 4.18

> [!summary] Takeaway
> Exercise 4.18.

**Key:** Exercise 4.18. Consider an alternative strategy for scanning out definitions that translates the example in the text to

<details><summary>Brief (verbatim)</summary>

- Exercise 4.18.
- Consider an alternative strategy for scanning out definitions that translates the example in the text to

</details>

<details><summary>Full source</summary>

Exercise 4.18. Consider an alternative strategy for scanning out [[definitions]] that
translates the example in the text to

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p18 -->

## 4.1.6 · lambda <vars> (let

> [!summary] Takeaway
> (lambda <vars> (let ((u '*unassigned*) (v '*unassigned*)) (let ((a <e1>) (b <e2>)) (set! u a) (set! v b)) <e3>))

**Key:** (lambda <vars> (let ((u '*unassigned*) (v '*unassigned*)) (let ((a <e1>) (b <e2>)) (set! u a) (set! v b)) <e3>)) The source illustrates lambda <vars> (let.

<details><summary>Brief (verbatim)</summary>

- (lambda <vars> (let ((u '*unassigned*) (v '*unassigned*)) (let ((a <e1>) (b <e2>)) (set! u a) (set! v b)) <e3>))

</details>

<details><summary>Full source</summary>

(lambda <vars>

  ([[let]] ((u '*unassigned*)

        (v '*unassigned*))

    ([[let]] ((a <e1>)

          (b <e2>))

      (set! u a)

      (set! v b))

    <e3>))

</details>

```scheme
(lambda <vars>

  (let ((u '*unassigned*)

        (v '*unassigned*))

    (let ((a <e1>)

          (b <e2>))

      (set! u a)

      (set! v b))

    <e3>))
```

<!-- uri: book://sicp/ch4/sec4.1.6/p19 -->

## 4.1.6 · Here a and

> [!summary] Takeaway
> Here a and b are meant to represent new variable names, created by the interpreter, that do not appear in the user's program.

**Key:** Here a and b are meant to represent new variable names, created by the interpreter, that do not appear in the user's program. Consider the solve procedure from section 3.5.4 :

<details><summary>Brief (verbatim)</summary>

- Here a and b are meant to represent new variable names, created by the interpreter, that do not appear in the user's program.
- Consider the solve procedure from section 3.5.4 :

</details>

<details><summary>Full source</summary>

[[Here]] a [[and]] b [[are]] meant to represent new variable names,
created by the interpreter, that do not appear in the user's
program.
Consider the solve procedure from
[[section]] 3.5.4 :

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p20 -->

## 4.1.6 · define (solve f

> [!summary] Takeaway
> (define (solve f y0 dt) (define y (integral (delay dy) y0 dt)) (define dy (stream-map f y)) y)

**Key:** (define (solve f y0 dt) (define y (integral (delay dy) y0 dt)) (define dy (stream-map f y)) y) The source illustrates define (solve f.

<details><summary>Brief (verbatim)</summary>

- (define (solve f y0 dt) (define y (integral (delay dy) y0 dt)) (define dy (stream-map f y)) y)

</details>

<details><summary>Full source</summary>

(define (solve f y0 dt)

  (define y (integral ([[delay]] dy) y0 dt))

  (define dy ([[stream-map]] f y))

  y)

</details>

```scheme
(define (solve f y0 dt)

  (define y (integral (delay dy) y0 dt))

  (define dy (stream-map f y))

  y)
```

<!-- uri: book://sicp/ch4/sec4.1.6/p21 -->

## 4.1.6 · Will this procedure

> [!summary] Takeaway
> Will this procedure work if internal definitions are scanned out as shown in this exercise?

**Key:** Will this procedure work if internal definitions are scanned out as shown in this exercise? What if they are scanned out as shown in the text?

<details><summary>Brief (verbatim)</summary>

- Will this procedure work if internal definitions are scanned out as shown in this exercise?
- What if they are scanned out as shown in the text?

</details>

<details><summary>Full source</summary>

Will this procedure work if internal [[definitions]] [[are]] scanned out as
shown in this exercise?  What if [[they]] [[are]] scanned out as shown in the
text?  [[Explain]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p22 -->

## 4.1.6 · Exercise 4.19

> [!summary] Takeaway
> Exercise 4.19.

**Key:** Exercise 4.19. Ben Bitdiddle, Alyssa P.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.19.
- Ben Bitdiddle, Alyssa P.

</details>

<details><summary>Full source</summary>

Exercise 4.19. [[Ben Bitdiddle]], [[Alyssa]] P. [[Hacker]], [[and]] [[Eva Lu Ator]] [[are]] arguing about
the desired result of evaluating the expression

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p23 -->

## 4.1.6 · let ((a 1

> [!summary] Takeaway
> (let ((a 1)) (define (f x) (define b (+ a x)) (define a 5) (+ a b)) (f 10))

**Key:** (let ((a 1)) (define (f x) (define b (+ a x)) (define a 5) (+ a b)) (f 10)) The source illustrates let ((a 1.

<details><summary>Brief (verbatim)</summary>

- (let ((a 1)) (define (f x) (define b (+ a x)) (define a 5) (+ a b)) (f 10))

</details>

<details><summary>Full source</summary>

([[let]] ((a 1))

  (define (f x)

    (define b (+ a x))

    (define a 5)

    (+ a b))

  (f 10))

</details>

```scheme
(let ((a 1))

  (define (f x)

    (define b (+ a x))

    (define a 5)

    (+ a b))

  (f 10))
```

<!-- uri: book://sicp/ch4/sec4.1.6/p24 -->

## 4.1.6 · Ben asserts that

> [!summary] Takeaway
> Ben asserts that the result should be obtained using the sequential rule for define : b is defined to be 11, then a is defined to be 5, so the result is 16.

**Key:** Ben asserts that the result should be obtained using the sequential rule for define : b is defined to be 11, then a is defined to be 5, so the result is 16. Alyssa objects that mutual recursion requires the simultaneous scope rule for internal procedure definitions, and that it is unreasonable to treat procedure names differently from other names.

<details><summary>Brief (verbatim)</summary>

- Ben asserts that the result should be obtained using the sequential rule for define : b is defined to be 11, then a is defined to be 5, so the result is 16.
- Alyssa objects that mutual recursion requires the simultaneous scope rule for internal procedure definitions, and that it is unreasonable to treat procedure names differently from other names.

</details>

<details><summary>Full source</summary>

[[Ben]] asserts that the result should be obtained [[using]] the sequential
[[rule]] for define : b is defined to be 11, then a is
defined to be 5, so the result is 16.  [[Alyssa]] [[objects]] that mutual
[[recursion]] requires the simultaneous scope [[rule]] for internal procedure
[[definitions]], [[and]] that it is unreasonable to treat procedure names
differently from other names.  Thus, she argues for the mechanism
implemented in exercise 4.16 .  This would lead to a being unassigned at the time that the value for b is to
be computed.  [[Hence]], in [[Alyssa]]'s view the procedure should [[produce]] an
[[error]].  [[Eva]] has a third opinion.  She says that if the [[definitions]] of a [[and]] b [[are]] truly meant to be simultaneous, then the value
5 for a should be used in evaluating b .  [[Hence]], in [[Eva]]'s
view a should be 5, b should be 15, [[and]] the result should
be 20.  Which (if [[any]]) of these viewpoints do [[you]] support?  Can [[you]]
[[devise]] a way to [[implement]] internal [[definitions]] so that [[they]] behave as
[[Eva]] prefers? 26

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p25 -->

## 4.1.6 · Exercise 4.20

> [!summary] Takeaway
> Exercise 4.20.

**Key:** Exercise 4.20. Because internal definitions look sequential but are actually simultaneous, some people prefer to avoid them entirely, and use the special form letrec instead.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.20.
- Because internal definitions look sequential but are actually simultaneous, some people prefer to avoid them entirely, and use the special form letrec instead.

</details>

<details><summary>Full source</summary>

Exercise 4.20. Because internal [[definitions]] look sequential [[but]] [[are]] [[actually]]
simultaneous, some [[people]] prefer to avoid them entirely, [[and]] [[use]] the
special form letrec [[instead]]. Letrec looks [[like]] [[let]] ,
so it is not surprising that the variables it binds [[are]] bound
simultaneously [[and]] have the same scope as each other.  The sample
procedure f above can be written without internal [[definitions]],
[[but]] with exactly the same meaning, as

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p26 -->

## 4.1.6 · define (f x

> [!summary] Takeaway
> (define (f x) (letrec ((even? (lambda (n) (if (= n 0) true (odd? (- n 1))))) (odd? (lambda (n) (if (= n 0) false (even? (- n 1)))))) <rest of body of f>))

**Key:** (define (f x) (letrec ((even? (lambda (n) (if (= n 0) true (odd? (- n 1))))) (odd? (lambda (n) (if (= n 0) false (even? (- n 1)))))) <rest of body of f>)) The source illustrates define (f x.

<details><summary>Brief (verbatim)</summary>

- (define (f x) (letrec ((even? (lambda (n) (if (= n 0) true (odd? (- n 1))))) (odd? (lambda (n) (if (= n 0) false (even? (- n 1)))))) <rest of body of f>))

</details>

<details><summary>Full source</summary>

(define (f x)

  (letrec (([[even]]?

            (lambda (n)

              (if (= n 0)

                  true

                  (odd? (- n 1)))))

           (odd?

            (lambda (n)

              (if (= n 0)

                  false

                  ([[even]]? (- n 1))))))

    <rest of body of f>))

</details>

```scheme
(define (f x)

  (letrec ((even?

            (lambda (n)

              (if (= n 0)

                  true

                  (odd? (- n 1)))))

           (odd?

            (lambda (n)

              (if (= n 0)

                  false

                  (even? (- n 1))))))

    <rest of body of f>))
```

<!-- uri: book://sicp/ch4/sec4.1.6/p27 -->

## 4.1.6 · Letrec expressions, which

> [!summary] Takeaway
> Letrec expressions, which have the form

**Key:** Letrec expressions, which have the form The source illustrates letrec expressions, which.

<details><summary>Brief (verbatim)</summary>

- Letrec expressions, which have the form

</details>

<details><summary>Full source</summary>

Letrec expressions, which have the form

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p28 -->

## 4.1.6 · letrec ((<var1> <exp1

> [!summary] Takeaway
> (letrec ((<var1> <exp1>) ... (<varn> <expn>)) <body>)

**Key:** (letrec ((<var1> <exp1>) ... (<varn> <expn>)) <body>) The source illustrates letrec ((<var1> <exp1.

<details><summary>Brief (verbatim)</summary>

- (letrec ((<var1> <exp1>) ... (<varn> <expn>)) <body>)

</details>

<details><summary>Full source</summary>

(letrec ((<var1> <exp1>) ... (<varn> <expn>))

  <body>)

</details>

```scheme
(letrec ((<var1> <exp1>) ... (<varn> <expn>))

  <body>)
```

<!-- uri: book://sicp/ch4/sec4.1.6/p29 -->

## 4.1.6 · are a variation

> [!summary] Takeaway
> are a variation on let in which the expressions < exp k > that provide the initial values for the variables < var k > are evaluated in an environment that includes all the letrec bindings.

**Key:** are a variation on let in which the expressions < exp k > that provide the initial values for the variables < var k > are evaluated in an environment that includes all the letrec bindings. This permits recursion in the bindings, such as the mutual recursion of even? and odd? in the example above, or the evaluation of 10 factorial with

<details><summary>Brief (verbatim)</summary>

- are a variation on let in which the expressions < exp k > that provide the initial values for the variables < var k > are evaluated in an environment that includes all the letrec bindings.
- This permits recursion in the bindings, such as the mutual recursion of even? and odd? in the example above, or the evaluation of 10 factorial with

</details>

<details><summary>Full source</summary>

[[are]] a variation on [[let]] in which the expressions
< [[exp]] k > that provide the initial values for the variables < var k >
[[are]] evaluated in an environment that includes all the letrec bindings.  This permits [[recursion]] in the bindings, such as the mutual
[[recursion]] of [[even]]? [[and]] odd? in the example above, or the [[evaluation]] of 10 factorial with

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p30 -->

## 4.1.6 · letrec ((fact (lambda

> [!summary] Takeaway
> (letrec ((fact (lambda (n) (if (= n 1) 1 (* n (fact (- n 1))))))) (fact 10))

**Key:** (letrec ((fact (lambda (n) (if (= n 1) 1 (* n (fact (- n 1))))))) (fact 10)) The source illustrates letrec ((fact (lambda.

<details><summary>Brief (verbatim)</summary>

- (letrec ((fact (lambda (n) (if (= n 1) 1 (* n (fact (- n 1))))))) (fact 10))

</details>

<details><summary>Full source</summary>

(letrec ((fact

          (lambda (n)

            (if (= n 1)

                1

                (* n (fact (- n 1)))))))

  (fact 10))

</details>

```scheme
(letrec ((fact

          (lambda (n)

            (if (= n 1)

                1

                (* n (fact (- n 1)))))))

  (fact 10))
```

<!-- uri: book://sicp/ch4/sec4.1.6/p31 -->

## 4.1.6 · Implement letrec as

> [!summary] Takeaway
> Implement letrec as a derived expression, by transforming a letrec expression into a let expression as shown in the text above or in exercise 4.18 .

**Key:** Implement letrec as a derived expression, by transforming a letrec expression into a let expression as shown in the text above or in exercise 4.18 . That is, the letrec variables should be created with a let and then be assigned their values with set! .

<details><summary>Brief (verbatim)</summary>

- Implement letrec as a derived expression, by transforming a letrec expression into a let expression as shown in the text above or in exercise 4.18 .
- That is, the letrec variables should be created with a let and then be assigned their values with set! .

</details>

<details><summary>Full source</summary>

a. [[Implement]] letrec as a derived expression, by transforming
a letrec expression into a [[let]] expression as shown in
the text above or in exercise 4.18 .
That is, the letrec variables should be created with a [[let]] [[and]] then be assigned [[their]] values with set! .

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p32 -->

## 4.1.6 · Louis Reasoner is

> [!summary] Takeaway
> Louis Reasoner is confused by all this fuss about internal definitions.

**Key:** Louis Reasoner is confused by all this fuss about internal definitions. The way he sees it, if you don't like to use define inside a procedure, you can just use let .

<details><summary>Brief (verbatim)</summary>

- Louis Reasoner is confused by all this fuss about internal definitions.
- The way he sees it, if you don't like to use define inside a procedure, you can just use let .

</details>

<details><summary>Full source</summary>

b. [[Louis Reasoner]] is confused by all this fuss about internal
[[definitions]].  The way he sees it, if [[you]] [[don]]'t [[like]] to [[use]] define inside a procedure, [[you]] can [[just]] [[use]] [[let]] .  [[Illustrate]]
what is loose about [[his]] reasoning by drawing an environment diagram
that shows the environment in which the < rest of body of f >
is evaluated during [[evaluation]] of the expression (f 5) , with f defined as in this exercise.  [[Draw]]
an environment diagram for the same [[evaluation]], [[but]] with [[let]] in
place of letrec in the definition of f .

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p33 -->

## 4.1.6 · Exercise 4.21

> [!summary] Takeaway
> Exercise 4.21.

**Key:** Exercise 4.21. Amazingly, Louis's intuition in exercise 4.20 is correct.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.21.
- Amazingly, Louis's intuition in exercise 4.20 is correct.

</details>

<details><summary>Full source</summary>

Exercise 4.21. [[Amazingly]], [[Louis]]'s intuition in exercise 4.20 is correct.  It is [[indeed]] possible to specify [[recursive]] [[procedures]]
without [[using]] letrec (or [[even]] define ), [[although]] the method
for accomplishing this is much more subtle than [[Louis]] imagined.  The
following expression computes 10 factorial by [[applying]] a [[recursive]] factorial procedure: 27

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p34 -->

## 4.1.6 · lambda (n) ((lambda

> [!summary] Takeaway
> ((lambda (n) ((lambda (fact) (fact fact n)) (lambda (ft k) (if (= k 1) 1 (* k (ft ft (- k 1))))))) 10)

**Key:** ((lambda (n) ((lambda (fact) (fact fact n)) (lambda (ft k) (if (= k 1) 1 (* k (ft ft (- k 1))))))) 10) The source illustrates lambda (n) ((lambda.

<details><summary>Brief (verbatim)</summary>

- ((lambda (n) ((lambda (fact) (fact fact n)) (lambda (ft k) (if (= k 1) 1 (* k (ft ft (- k 1))))))) 10)

</details>

<details><summary>Full source</summary>

((lambda (n) ((lambda (fact) (fact fact n)) (lambda (ft k) (if (= k 1) 1 (* k (ft ft (- k 1))))))) 10)

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p35 -->

## 4.1.6 · Check (by evaluating

> [!summary] Takeaway
> Check (by evaluating the expression) that this really does compute factorials.

**Key:** Check (by evaluating the expression) that this really does compute factorials. Devise an analogous expression for computing Fibonacci numbers.

<details><summary>Brief (verbatim)</summary>

- Check (by evaluating the expression) that this really does compute factorials.
- Devise an analogous expression for computing Fibonacci numbers.

</details>

<details><summary>Full source</summary>

a. [[Check]] (by evaluating the expression) that this really [[does]] [[compute]]
factorials.  [[Devise]] an analogous expression for [[computing]] [[Fibonacci]] [[numbers]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p36 -->

## 4.1.6 · Consider the following

> [!summary] Takeaway
> Consider the following procedure, which includes mutually recursive internal definitions:

**Key:** Consider the following procedure, which includes mutually recursive internal definitions: The source illustrates consider the following.

<details><summary>Brief (verbatim)</summary>

- Consider the following procedure, which includes mutually recursive internal definitions:

</details>

<details><summary>Full source</summary>

b. Consider the following procedure, which includes mutually [[recursive]]
internal [[definitions]]:

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p37 -->

## 4.1.6 · define (f x

> [!summary] Takeaway
> (define (f x) (define (even? n) (if (= n 0) true (odd? (- n 1)))) (define (odd? n) (if (= n 0) false (even? (- n 1)))) (even? x))

**Key:** (define (f x) (define (even? n) (if (= n 0) true (odd? (- n 1)))) (define (odd? n) (if (= n 0) false (even? (- n 1)))) (even? x)) The source illustrates define (f x.

<details><summary>Brief (verbatim)</summary>

- (define (f x) (define (even? n) (if (= n 0) true (odd? (- n 1)))) (define (odd? n) (if (= n 0) false (even? (- n 1)))) (even? x))

</details>

<details><summary>Full source</summary>

(define (f x)

  (define ([[even]]? n)

    (if (= n 0)

        true

        (odd? (- n 1))))

  (define (odd? n)

    (if (= n 0)

        false

        ([[even]]? (- n 1))))

  ([[even]]? x))

</details>

```scheme
(define (f x)

  (define (even? n)

    (if (= n 0)

        true

        (odd? (- n 1))))

  (define (odd? n)

    (if (= n 0)

        false

        (even? (- n 1))))

  (even? x))
```

<!-- uri: book://sicp/ch4/sec4.1.6/p38 -->

## 4.1.6 · Fill in the

> [!summary] Takeaway
> Fill in the missing expressions to complete an alternative definition of f , which uses neither internal definitions nor letrec :

**Key:** Fill in the missing expressions to complete an alternative definition of f , which uses neither internal definitions nor letrec : The source illustrates fill in the.

<details><summary>Brief (verbatim)</summary>

- Fill in the missing expressions to complete an alternative definition of f , which uses neither internal definitions nor letrec :

</details>

<details><summary>Full source</summary>

[[Fill]] in the missing expressions to [[complete]] an alternative definition
of f , which uses [[neither]] internal [[definitions]] nor letrec :

</details>

<!-- uri: book://sicp/ch4/sec4.1.6/p39 -->

## 4.1.6 · define (f x

> [!summary] Takeaway
> (define (f x) ((lambda (even? odd?) (even? even? odd? x)) (lambda (ev? od? n) (if (= n 0) true (od? <??> <??> <??>))) (lambda (ev? od? n) (if (= n 0) false (ev? <??> <??> <??>)))))

**Key:** (define (f x) ((lambda (even? odd?) (even? even? odd? x)) (lambda (ev? od? n) (if (= n 0) true (od? <??> <??> <??>))) (lambda (ev? od? n) (if (= n 0) false (ev? <??> <??> <??>))))) The source illustrates define (f x.

<details><summary>Brief (verbatim)</summary>

- (define (f x) ((lambda (even? odd?) (even? even? odd? x)) (lambda (ev? od? n) (if (= n 0) true (od? <??> <??> <??>))) (lambda (ev? od? n) (if (= n 0) false (ev? <??> <??> <??>)))))

</details>

<details><summary>Full source</summary>

(define (f x)

  ((lambda ([[even]]? odd?)

     ([[even]]? [[even]]? odd? x))

   (lambda (ev? od? n)

     (if (= n 0) true (od? <??> <??> <??>)))

   (lambda (ev? od? n)

     (if (= n 0) false (ev? <??> <??> <??>)))))

</details>

```scheme
(define (f x)

  ((lambda (even? odd?)

     (even? even? odd? x))

   (lambda (ev? od? n)

     (if (= n 0) true (od? <??> <??> <??>)))

   (lambda (ev? od? n)

     (if (= n 0) false (ev? <??> <??> <??>)))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p1 -->

## 4.1.7 · The evaluator implemented

> [!summary] Takeaway
> The evaluator implemented above is simple, but it is very inefficient, because the syntactic analysis of expressions is interleaved with their execution.

**Key:** The evaluator implemented above is simple, but it is very inefficient, because the syntactic analysis of expressions is interleaved with their execution. Thus if a program is executed many times, its syntax is analyzed many times.

<details><summary>Brief (verbatim)</summary>

- The evaluator implemented above is simple, but it is very inefficient, because the syntactic analysis of expressions is interleaved with their execution.
- Thus if a program is executed many times, its syntax is analyzed many times.

</details>

<details><summary>Full source</summary>

The evaluator implemented above is simple, [[but]] it is very
inefficient, because the syntactic analysis of expressions is interleaved
with [[their]] [[execution]].  Thus if a program is executed many times, [[its]]
syntax is analyzed many times.  Consider, for example, evaluating (factorial 4) [[using]] the following definition of factorial :

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p2 -->

## 4.1.7 · define (factorial n

> [!summary] Takeaway
> (define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n)))

**Key:** (define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n))) The source illustrates define (factorial n.

<details><summary>Brief (verbatim)</summary>

- (define (factorial n) (if (= n 1) 1 (* (factorial (- n 1)) n)))

</details>

<details><summary>Full source</summary>

(define (factorial n)

  (if (= n 1)

      1

      (* (factorial (- n 1)) n)))

</details>

```scheme
(define (factorial n)

  (if (= n 1)

      1

      (* (factorial (- n 1)) n)))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p3 -->

## 4.1.7 · Each time factorial

> [!summary] Takeaway
> Each time factorial is called, the evaluator must determine that the body is an if expression and extract the predicate.

**Key:** Each time factorial is called, the evaluator must determine that the body is an if expression and extract the predicate. Only then can it evaluate the predicate and dispatch on its value.

<details><summary>Brief (verbatim)</summary>

- Each time factorial is called, the evaluator must determine that the body is an if expression and extract the predicate.
- Only then can it evaluate the predicate and dispatch on its value.

</details>

<details><summary>Full source</summary>

Each time factorial is called, the evaluator must [[determine]] that
the body is an if expression [[and]] extract the predicate.
Only then can it [[evaluate]] the
predicate [[and]] dispatch on [[its]] value.  Each time it evaluates the
expression (* (factorial (- n 1)) n) ,
or the subexpressions (factorial (- n 1)) [[and]] (- n 1) ,
the evaluator must perform
the case analysis in [[eval]] to [[determine]] that the expression is an
[[application]], [[and]] must extract [[its]] operator [[and]] operands.  This
analysis is expensive.  Performing it repeatedly is wasteful.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p4 -->

## 4.1.7 · We can transform

> [!summary] Takeaway
> We can transform the evaluator to be significantly more efficient by arranging things so that syntactic analysis is performed only once.

**Key:** We can transform the evaluator to be significantly more efficient by arranging things so that syntactic analysis is performed only once. 28 We split eval , which takes an expression and an environment, into two parts.

<details><summary>Brief (verbatim)</summary>

- We can transform the evaluator to be significantly more efficient by arranging things so that syntactic analysis is performed only once.
- 28 We split eval , which takes an expression and an environment, into two parts.

</details>

<details><summary>Full source</summary>

We can transform the evaluator to be significantly more efficient by
arranging things so that syntactic analysis is performed only
[[once]]. 28 We split [[eval]] , which takes an
expression [[and]] an environment, into [[two]] parts.  The procedure [[analyze]] takes only the expression.  It performs the syntactic
analysis [[and]] returns a new procedure, the [[execution]] procedure , that
encapsulates the work to be done in executing the analyzed
expression.  The [[execution]] procedure takes an environment as [[its]]
[[argument]] [[and]] completes the [[evaluation]].  This saves work because [[analyze]] will be called only [[once]] on an expression, while the
[[execution]] procedure may be called many times.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p5 -->

## 4.1.7 · With the separation

> [!summary] Takeaway
> With the separation into analysis and execution, eval now becomes

**Key:** With the separation into analysis and execution, eval now becomes The source illustrates with the separation.

<details><summary>Brief (verbatim)</summary>

- With the separation into analysis and execution, eval now becomes

</details>

<details><summary>Full source</summary>

With the separation into analysis [[and]] [[execution]], [[eval]] now becomes

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p6 -->

## 4.1.7 · define (eval exp

> [!summary] Takeaway
> (define (eval exp env) ((analyze exp) env))

**Key:** (define (eval exp env) ((analyze exp) env)) The source illustrates define (eval exp.

<details><summary>Brief (verbatim)</summary>

- (define (eval exp env) ((analyze exp) env))

</details>

<details><summary>Full source</summary>

(define ([[eval]] [[exp]] [[env]])

  (([[analyze]] [[exp]]) [[env]]))

</details>

```scheme
(define (eval exp env)

  ((analyze exp) env))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p7 -->

## 4.1.7 · The result of

> [!summary] Takeaway
> The result of calling analyze is the execution procedure to be applied to the environment.

**Key:** The result of calling analyze is the execution procedure to be applied to the environment. The analyze procedure is the same case analysis as performed by the original eval of section 4.1.1 , except that the procedures to which we dispatch perform only analysis, not full evaluation:

<details><summary>Brief (verbatim)</summary>

- The result of calling analyze is the execution procedure to be applied to the environment.
- The analyze procedure is the same case analysis as performed by the original eval of section 4.1.1 , except that the procedures to which we dispatch perform only analysis, not full evaluation:

</details>

<details><summary>Full source</summary>

The result of [[calling]] [[analyze]] is the [[execution]] procedure to
be applied to the environment.  The [[analyze]] procedure is
the same case analysis as performed by the original [[eval]] of
[[section]] 4.1.1 , except that the [[procedures]] to
which we dispatch perform only analysis, not full [[evaluation]]:

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p8 -->

## 4.1.7 · define (analyze exp

> [!summary] Takeaway
> (define (analyze exp) (cond ((self-evaluating? exp) (analyze-self-evaluating exp)) ((quoted? exp) (analyze-quoted exp)) ((variable? exp) (analyze-variable exp)) ((assignment? exp) (analyze-assignment exp)) ((definition? exp) (analyze-definition exp)) ((if? exp) (analyze-if exp)) ((lambda? exp) (analyze-lambda exp)) ((begin? exp) (analyze-sequence (begin-actions exp))) ((cond? exp) (analyze (cond->if exp))) ((application? exp) (analyze-application exp)) (else (error "Unknown expression type -- ANALYZE" exp))))

**Key:** (define (analyze exp) (cond ((self-evaluating? exp) (analyze-self-evaluating exp)) ((quoted? exp) (analyze-quoted exp)) ((variable? exp) (analyze-variable exp)) ((assignment? exp) (analyze-assignment exp)) ((definition? exp) (analyze-definition exp)) ((if? exp) (analyze-if exp)) ((lambda? exp) (analyze-lambda exp)) ((begin? exp) (analyze-sequence (begin-actions exp))) ((cond? exp) (analyze (cond->if exp))) ((application? exp) (analyze-application exp)) (else (error "Unknown expression type -- ANALYZE" exp)))) The source illustrates define (analyze exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze exp) (cond ((self-evaluating? exp) (analyze-self-evaluating exp)) ((quoted? exp) (analyze-quoted exp)) ((variable? exp) (analyze-variable exp)) ((assignment? exp) (analyze-assignment exp)) ((definition? exp) (analyze-definition exp)) ((if? exp) (analyze-if exp)) ((lambda? exp) (analyze-lambda exp)) ((begin? exp) (analyze-sequence (begin-actions exp))) ((cond? exp) (analyze (cond->if exp))) ((application? exp) (analyze-application exp)) (else (error "Unknown expression type -- ANALYZE" exp))))

</details>

<details><summary>Full source</summary>

(define ([[analyze]] [[exp]])

  (cond (([[self-evaluating]]? [[exp]])

         ([[analyze]]-[[self-evaluating]] [[exp]]))

        (([[quoted]]? [[exp]]) ([[analyze-quoted]] [[exp]]))

        ((variable? [[exp]]) ([[analyze-variable]] [[exp]]))

        (([[assignment]]? [[exp]]) ([[analyze-assignment]] [[exp]]))

        ((definition? [[exp]]) ([[analyze-definition]] [[exp]]))

        ((if? [[exp]]) ([[analyze-if]] [[exp]]))

        ((lambda? [[exp]]) ([[analyze-lambda]] [[exp]]))

        (([[begin]]? [[exp]]) ([[analyze-sequence]] ([[begin-actions]] [[exp]])))

        ((cond? [[exp]]) ([[analyze]] ([[cond-]]>if [[exp]])))

        (([[application]]? [[exp]]) ([[analyze-application]] [[exp]]))

        ([[else]]

         ([[error]] "Unknown expression [[type]] -- [[ANALYZE]]" [[exp]]))))

</details>

```scheme
(define (analyze exp)

  (cond ((self-evaluating? exp)

         (analyze-self-evaluating exp))

        ((quoted? exp) (analyze-quoted exp))

        ((variable? exp) (analyze-variable exp))

        ((assignment? exp) (analyze-assignment exp))

        ((definition? exp) (analyze-definition exp))

        ((if? exp) (analyze-if exp))

        ((lambda? exp) (analyze-lambda exp))

        ((begin? exp) (analyze-sequence (begin-actions exp)))

        ((cond? exp) (analyze (cond->if exp)))

        ((application? exp) (analyze-application exp))

        (else

         (error "Unknown expression type -- ANALYZE" exp))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p9 -->

## 4.1.7 · Here is the

> [!summary] Takeaway
> Here is the simplest syntactic analysis procedure, which handles self-evaluating expressions.

**Key:** Here is the simplest syntactic analysis procedure, which handles self-evaluating expressions. It returns an execution procedure that ignores its environment argument and just returns the expression:

<details><summary>Brief (verbatim)</summary>

- Here is the simplest syntactic analysis procedure, which handles self-evaluating expressions.
- It returns an execution procedure that ignores its environment argument and just returns the expression:

</details>

<details><summary>Full source</summary>

[[Here]] is the simplest syntactic analysis procedure, which handles
[[self-evaluating]] expressions.  It returns an [[execution]] procedure that
ignores [[its]] environment [[argument]] [[and]] [[just]] returns the expression:

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p10 -->

## 4.1.7 · define (analyze-self-evaluating exp

> [!summary] Takeaway
> (define (analyze-self-evaluating exp) (lambda (env) exp))

**Key:** (define (analyze-self-evaluating exp) (lambda (env) exp)) The source illustrates define (analyze-self-evaluating exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-self-evaluating exp) (lambda (env) exp))

</details>

<details><summary>Full source</summary>

(define ([[analyze]]-[[self-evaluating]] [[exp]])

  (lambda ([[env]]) [[exp]]))

</details>

```scheme
(define (analyze-self-evaluating exp)

  (lambda (env) exp))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p11 -->

## 4.1.7 · For a quoted

> [!summary] Takeaway
> For a quoted expression, we can gain a little efficiency by extracting the text of the quotation only once, in the analysis phase, rather than in the execution phase.

**Key:** For a quoted expression, we can gain a little efficiency by extracting the text of the quotation only once, in the analysis phase, rather than in the execution phase. The source illustrates for a quoted.

<details><summary>Brief (verbatim)</summary>

- For a quoted expression, we can gain a little efficiency by extracting the text of the quotation only once, in the analysis phase, rather than in the execution phase.

</details>

<details><summary>Full source</summary>

For a [[quoted]] expression, we can gain a little efficiency by
extracting the text of the quotation only [[once]], in the analysis phase,
[[rather]] than in the [[execution]] phase.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p12 -->

## 4.1.7 · define (analyze-quoted exp

> [!summary] Takeaway
> (define (analyze-quoted exp) (let ((qval (text-of-quotation exp))) (lambda (env) qval)))

**Key:** (define (analyze-quoted exp) (let ((qval (text-of-quotation exp))) (lambda (env) qval))) The source illustrates define (analyze-quoted exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-quoted exp) (let ((qval (text-of-quotation exp))) (lambda (env) qval)))

</details>

<details><summary>Full source</summary>

(define ([[analyze-quoted]] [[exp]])

  ([[let]] ((qval ([[text-of-quotation]] [[exp]])))

    (lambda ([[env]]) qval)))

</details>

```scheme
(define (analyze-quoted exp)

  (let ((qval (text-of-quotation exp)))

    (lambda (env) qval)))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p13 -->

## 4.1.7 · Looking up a

> [!summary] Takeaway
> Looking up a variable value must still be done in the execution phase, since this depends upon knowing the environment.

**Key:** Looking up a variable value must still be done in the execution phase, since this depends upon knowing the environment. 29

<details><summary>Brief (verbatim)</summary>

- Looking up a variable value must still be done in the execution phase, since this depends upon knowing the environment.
- 29

</details>

<details><summary>Full source</summary>

Looking up a variable value must still be done in the [[execution]] phase,
[[since]] this depends upon knowing the environment. 29

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p14 -->

## 4.1.7 · define (analyze-variable exp

> [!summary] Takeaway
> (define (analyze-variable exp) (lambda (env) (lookup-variable-value exp env)))

**Key:** (define (analyze-variable exp) (lambda (env) (lookup-variable-value exp env))) The source illustrates define (analyze-variable exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-variable exp) (lambda (env) (lookup-variable-value exp env)))

</details>

<details><summary>Full source</summary>

(define ([[analyze-variable]] [[exp]])

  (lambda ([[env]]) ([[lookup-variable-value]] [[exp]] [[env]])))

</details>

```scheme
(define (analyze-variable exp)

  (lambda (env) (lookup-variable-value exp env)))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p15 -->

## 4.1.7 · Analyze-assignment also must

> [!summary] Takeaway
> Analyze-assignment also must defer actually setting the variable until the execution, when the environment has been supplied.

**Key:** Analyze-assignment also must defer actually setting the variable until the execution, when the environment has been supplied. However, the fact that the assignment-value expression can be analyzed (recursively) during analysis is a major gain in efficiency, because the assignment-value expression will now be analyzed only once.

<details><summary>Brief (verbatim)</summary>

- Analyze-assignment also must defer actually setting the variable until the execution, when the environment has been supplied.
- However, the fact that the assignment-value expression can be analyzed (recursively) during analysis is a major gain in efficiency, because the assignment-value expression will now be analyzed only once.

</details>

<details><summary>Full source</summary>

[[Analyze-assignment]] also must defer [[actually]] setting the variable
until the [[execution]], when the environment has been supplied.  However,
the fact that the [[assignment-value]] expression can be
analyzed (recursively) during analysis is a major gain in efficiency,
because the [[assignment-value]] expression will now be analyzed
only [[once]].  The same holds true for [[definitions]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p16 -->

## 4.1.7 · define (analyze-assignment exp

> [!summary] Takeaway
> (define (analyze-assignment exp) (let ((var (assignment-variable exp)) (vproc (analyze (assignment-value exp)))) (lambda (env) (set-variable-value! var (vproc env) env) 'ok))) (define (analyze-definition exp) (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp)))) (lambda (env) (define-variable! var (vproc env) env) 'ok)))

**Key:** (define (analyze-assignment exp) (let ((var (assignment-variable exp)) (vproc (analyze (assignment-value exp)))) (lambda (env) (set-variable-value! var (vproc env) env) 'ok))) (define (analyze-definition exp) (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp)))) (lambda (env) (define-variable! var (vproc env) env) 'ok))) The source illustrates define (analyze-assignment exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-assignment exp) (let ((var (assignment-variable exp)) (vproc (analyze (assignment-value exp)))) (lambda (env) (set-variable-value! var (vproc env) env) 'ok))) (define (analyze-definition exp) (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp)))) (lambda (env) (define-variable! var (vproc env) env) 'ok)))

</details>

<details><summary>Full source</summary>

(define ([[analyze-assignment]] [[exp]])

  ([[let]] ((var ([[assignment-variable]] [[exp]]))

        (vproc ([[analyze]] ([[assignment-value]] [[exp]]))))

    (lambda ([[env]])

      (set-[[variable-value]]! var (vproc [[env]]) [[env]])

      'ok)))

(define ([[analyze-definition]] [[exp]])

  ([[let]] ((var ([[definition-variable]] [[exp]]))

        (vproc ([[analyze]] ([[definition-value]] [[exp]]))))

    (lambda ([[env]])

      ([[define-variable]]! var (vproc [[env]]) [[env]])

      'ok)))

</details>

```scheme
(define (analyze-assignment exp)

  (let ((var (assignment-variable exp))

        (vproc (analyze (assignment-value exp))))

    (lambda (env)

      (set-variable-value! var (vproc env) env)

      'ok)))

(define (analyze-definition exp)

  (let ((var (definition-variable exp))

        (vproc (analyze (definition-value exp))))

    (lambda (env)

      (define-variable! var (vproc env) env)

      'ok)))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p17 -->

## 4.1.7 · For if expressions

> [!summary] Takeaway
> For if expressions, we extract and analyze the predicate, consequent, and alternative at analysis time.

**Key:** For if expressions, we extract and analyze the predicate, consequent, and alternative at analysis time. The source illustrates for if expressions.

<details><summary>Brief (verbatim)</summary>

- For if expressions, we extract and analyze the predicate, consequent, and alternative at analysis time.

</details>

<details><summary>Full source</summary>

For if expressions, we extract [[and]] [[analyze]] the predicate,
consequent, [[and]] alternative at analysis time.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p18 -->

## 4.1.7 · define (analyze-if exp

> [!summary] Takeaway
> (define (analyze-if exp) (let ((pproc (analyze (if-predicate exp))) (cproc (analyze (if-consequent exp))) (aproc (analyze (if-alternative exp)))) (lambda (env) (if (true? (pproc env)) (cproc env) (aproc env)))))

**Key:** (define (analyze-if exp) (let ((pproc (analyze (if-predicate exp))) (cproc (analyze (if-consequent exp))) (aproc (analyze (if-alternative exp)))) (lambda (env) (if (true? (pproc env)) (cproc env) (aproc env))))) The source illustrates define (analyze-if exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-if exp) (let ((pproc (analyze (if-predicate exp))) (cproc (analyze (if-consequent exp))) (aproc (analyze (if-alternative exp)))) (lambda (env) (if (true? (pproc env)) (cproc env) (aproc env)))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-if]] [[exp]])

  ([[let]] ((pproc ([[analyze]] ([[if-predicate]] [[exp]])))

        (cproc ([[analyze]] ([[if-consequent]] [[exp]])))

        (aproc ([[analyze]] ([[if-alternative]] [[exp]]))))

    (lambda ([[env]])

      (if (true? (pproc [[env]]))

          (cproc [[env]])

          (aproc [[env]])))))

</details>

```scheme
(define (analyze-if exp)

  (let ((pproc (analyze (if-predicate exp)))

        (cproc (analyze (if-consequent exp)))

        (aproc (analyze (if-alternative exp))))

    (lambda (env)

      (if (true? (pproc env))

          (cproc env)

          (aproc env)))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p19 -->

## 4.1.7 · Analyzing a lambda

> [!summary] Takeaway
> Analyzing a lambda expression also achieves a major gain in efficiency: We analyze the lambda body only once, even though procedures resulting from evaluation of the lambda may be applied many times.

**Key:** Analyzing a lambda expression also achieves a major gain in efficiency: We analyze the lambda body only once, even though procedures resulting from evaluation of the lambda may be applied many times. The source illustrates analyzing a lambda.

<details><summary>Brief (verbatim)</summary>

- Analyzing a lambda expression also achieves a major gain in efficiency: We analyze the lambda body only once, even though procedures resulting from evaluation of the lambda may be applied many times.

</details>

<details><summary>Full source</summary>

Analyzing a lambda expression also achieves a major
gain in efficiency: We [[analyze]] the lambda body only [[once]], [[even]] though
[[procedures]] resulting from [[evaluation]] of the lambda may be applied many times.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p20 -->

## 4.1.7 · define (analyze-lambda exp

> [!summary] Takeaway
> (define (analyze-lambda exp) (let ((vars (lambda-parameters exp)) (bproc (analyze-sequence (lambda-body exp)))) (lambda (env) (make-procedure vars bproc env))))

**Key:** (define (analyze-lambda exp) (let ((vars (lambda-parameters exp)) (bproc (analyze-sequence (lambda-body exp)))) (lambda (env) (make-procedure vars bproc env)))) The source illustrates define (analyze-lambda exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-lambda exp) (let ((vars (lambda-parameters exp)) (bproc (analyze-sequence (lambda-body exp)))) (lambda (env) (make-procedure vars bproc env))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-lambda]] [[exp]])

  ([[let]] ((vars ([[lambda-parameters]] [[exp]]))

        (bproc ([[analyze-sequence]] ([[lambda-body]] [[exp]]))))

    (lambda ([[env]]) ([[make-procedure]] vars bproc [[env]]))))

</details>

```scheme
(define (analyze-lambda exp)

  (let ((vars (lambda-parameters exp))

        (bproc (analyze-sequence (lambda-body exp))))

    (lambda (env) (make-procedure vars bproc env))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p21 -->

## 4.1.7 · Analysis of a

> [!summary] Takeaway
> Analysis of a sequence of expressions (as in a begin or the body of a lambda expression) is more involved.

**Key:** Analysis of a sequence of expressions (as in a begin or the body of a lambda expression) is more involved. 30 Each expression in the sequence is analyzed, yielding an execution procedure.

<details><summary>Brief (verbatim)</summary>

- Analysis of a sequence of expressions (as in a begin or the body of a lambda expression) is more involved.
- 30 Each expression in the sequence is analyzed, yielding an execution procedure.

</details>

<details><summary>Full source</summary>

Analysis of a sequence of expressions (as in a [[begin]] or the body
of a lambda expression) is more involved. 30 Each expression
in the sequence is analyzed, yielding an [[execution]]
procedure.  These [[execution]] [[procedures]] [[are]] combined to [[produce]] an
[[execution]]
procedure that takes an environment as [[argument]] [[and]] sequentially [[calls]]
each individual [[execution]] procedure with the environment as [[argument]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p22 -->

## 4.1.7 · define (analyze-sequence exps

> [!summary] Takeaway
> (define (analyze-sequence exps) (define (sequentially proc1 proc2) (lambda (env) (proc1 env) (proc2 env))) (define (loop first-proc rest-procs) (if (null? rest-procs) first-proc (loop (sequentially first-proc (car rest-procs)) (cdr rest-procs)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (loop (car procs) (cdr procs))))

**Key:** (define (analyze-sequence exps) (define (sequentially proc1 proc2) (lambda (env) (proc1 env) (proc2 env))) (define (loop first-proc rest-procs) (if (null? rest-procs) first-proc (loop (sequentially first-proc (car rest-procs)) (cdr rest-procs)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (loop (car procs) (cdr procs)))) The source illustrates define (analyze-sequence exps.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-sequence exps) (define (sequentially proc1 proc2) (lambda (env) (proc1 env) (proc2 env))) (define (loop first-proc rest-procs) (if (null? rest-procs) first-proc (loop (sequentially first-proc (car rest-procs)) (cdr rest-procs)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (loop (car procs) (cdr procs))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-sequence]] exps)

  (define (sequentially proc1 proc2)

    (lambda ([[env]]) (proc1 [[env]]) (proc2 [[env]])))

  (define (loop first-proc rest-procs)

    (if (null? rest-procs)

        first-proc

        (loop (sequentially first-proc (car rest-procs))

              (cdr rest-procs))))

  ([[let]] ((procs ([[map]] [[analyze]] exps)))

    (if (null? procs)

        ([[error]] "[[Empty]] sequence -- [[ANALYZE]]"))

    (loop (car procs) (cdr procs))))

</details>

```scheme
(define (analyze-sequence exps)

  (define (sequentially proc1 proc2)

    (lambda (env) (proc1 env) (proc2 env)))

  (define (loop first-proc rest-procs)

    (if (null? rest-procs)

        first-proc

        (loop (sequentially first-proc (car rest-procs))

              (cdr rest-procs))))

  (let ((procs (map analyze exps)))

    (if (null? procs)

        (error "Empty sequence -- ANALYZE"))

    (loop (car procs) (cdr procs))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p23 -->

## 4.1.7 · To analyze an

> [!summary] Takeaway
> To analyze an application, we analyze the operator and operands and construct an execution procedure that calls the operator execution procedure (to obtain the actual procedure to be applied) and the operand execution procedures (to obtain the actual arguments).

**Key:** To analyze an application, we analyze the operator and operands and construct an execution procedure that calls the operator execution procedure (to obtain the actual procedure to be applied) and the operand execution procedures (to obtain the actual arguments). We then pass these to execute-application , which is the analog of apply in section 4.1.1 .

<details><summary>Brief (verbatim)</summary>

- To analyze an application, we analyze the operator and operands and construct an execution procedure that calls the operator execution procedure (to obtain the actual procedure to be applied) and the operand execution procedures (to obtain the actual arguments).
- We then pass these to execute-application , which is the analog of apply in section 4.1.1 .

</details>

<details><summary>Full source</summary>

To [[analyze]] an [[application]], we [[analyze]] the operator [[and]] operands [[and]]
construct an [[execution]] procedure that
[[calls]] the operator [[execution]] procedure (to obtain the
actual procedure to be applied) [[and]] the operand [[execution]]
[[procedures]] (to obtain the actual arguments).  We then pass these to [[execute-application]] , which is the analog of [[apply]] in
[[section]] 4.1.1 . [[Execute-application]] differs from [[apply]] in that the procedure body for a [[compound]] procedure has [[already]]
been analyzed, so there is no need to do further analysis.  [[Instead]],
we [[just]] [[call]] the [[execution]] procedure for the body on the extended
environment.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p24 -->

## 4.1.7 · define (analyze-application exp

> [!summary] Takeaway
> (define (analyze-application exp) (let ((fproc (analyze (operator exp))) (aprocs (map analyze (operands exp)))) (lambda (env) (execute-application (fproc env) (map (lambda (aproc) (aproc env)) aprocs))))) (define (execute-application proc args) (cond ((primitive-procedure? proc) (apply-primitive-procedure proc args)) ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc)))) (else (error "Unknown procedure type -- EXECUTE-APPLICATION" proc))))

**Key:** (define (analyze-application exp) (let ((fproc (analyze (operator exp))) (aprocs (map analyze (operands exp)))) (lambda (env) (execute-application (fproc env) (map (lambda (aproc) (aproc env)) aprocs))))) (define (execute-application proc args) (cond ((primitive-procedure? proc) (apply-primitive-procedure proc args)) ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc)))) (else (error "Unknown procedure type -- EXECUTE-APPLICATION" proc)))) The source illustrates define (analyze-application exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-application exp) (let ((fproc (analyze (operator exp))) (aprocs (map analyze (operands exp)))) (lambda (env) (execute-application (fproc env) (map (lambda (aproc) (aproc env)) aprocs))))) (define (execute-application proc args) (cond ((primitive-procedure? proc) (apply-primitive-procedure proc args)) ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc)))) (else (error "Unknown procedure type -- EXECUTE-APPLICATION" proc))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-application]] [[exp]])

  ([[let]] ((fproc ([[analyze]] (operator [[exp]])))

        (aprocs ([[map]] [[analyze]] (operands [[exp]]))))

    (lambda ([[env]])

      ([[execute-application]] (fproc [[env]])

                           ([[map]] (lambda (aproc) (aproc [[env]]))

                                aprocs)))))
(define ([[execute-application]] proc args)

  (cond (([[primitive-procedure]]? proc)

         ([[apply-primitive-procedure]] proc args))

        (([[compound-procedure]]? proc)

         (([[procedure-body]] proc)

          ([[extend-environment]] (procedure-parameters proc)

                              args

                              (procedure-environment proc))))

        ([[else]]

         ([[error]]

          "Unknown procedure [[type]] -- [[EXECUTE-APPLICATION]]"

          proc))))

</details>

```scheme
(define (analyze-application exp)

  (let ((fproc (analyze (operator exp)))

        (aprocs (map analyze (operands exp))))

    (lambda (env)

      (execute-application (fproc env)

                           (map (lambda (aproc) (aproc env))

                                aprocs)))))
(define (execute-application proc args)

  (cond ((primitive-procedure? proc)

         (apply-primitive-procedure proc args))

        ((compound-procedure? proc)

         ((procedure-body proc)

          (extend-environment (procedure-parameters proc)

                              args

                              (procedure-environment proc))))

        (else

         (error

          "Unknown procedure type -- EXECUTE-APPLICATION"

          proc))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p25 -->

## 4.1.7 · Our new evaluator

> [!summary] Takeaway
> Our new evaluator uses the same data structures, syntax procedures, and run-time support procedures as in sections 4.1.2 , 4.1.3 , and 4.1.4 .

**Key:** Our new evaluator uses the same data structures, syntax procedures, and run-time support procedures as in sections 4.1.2 , 4.1.3 , and 4.1.4 . The source illustrates our new evaluator.

<details><summary>Brief (verbatim)</summary>

- Our new evaluator uses the same data structures, syntax procedures, and run-time support procedures as in sections 4.1.2 , 4.1.3 , and 4.1.4 .

</details>

<details><summary>Full source</summary>

[[Our]] new evaluator uses the same [[data]] structures, syntax
[[procedures]], [[and]] [[run-time]] support [[procedures]] as in
sections 4.1.2 , 4.1.3 , [[and]] 4.1.4 .

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p26 -->

## 4.1.7 · Exercise 4.22

> [!summary] Takeaway
> Exercise 4.22.

**Key:** Exercise 4.22. Extend the evaluator in this section to support the special form let .

<details><summary>Brief (verbatim)</summary>

- Exercise 4.22.
- Extend the evaluator in this section to support the special form let .

</details>

<details><summary>Full source</summary>

Exercise 4.22. [[Extend]] the evaluator in this [[section]] to support the special form [[let]] .
([[See]] exercise 4.6 .)

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p27 -->

## 4.1.7 · Exercise 4.23

> [!summary] Takeaway
> Exercise 4.23.

**Key:** Exercise 4.23. Alyssa P.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.23.
- Alyssa P.

</details>

<details><summary>Full source</summary>

Exercise 4.23. [[Alyssa]] P. [[Hacker]] doesn't understand [[why]] [[analyze-sequence]] needs to be
so complicated.  All the other analysis [[procedures]]
[[are]] straightforward transformations of the corresponding [[evaluation]]
[[procedures]] (or [[eval]] clauses) in [[section]] 4.1.1 .
She expected [[analyze-sequence]] to look [[like]] this:

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p28 -->

## 4.1.7 · define (analyze-sequence exps

> [!summary] Takeaway
> (define (analyze-sequence exps) (define (execute-sequence procs env) (cond ((null? (cdr procs)) ((car procs) env)) (else ((car procs) env) (execute-sequence (cdr procs) env)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (lambda (env) (execute-sequence procs env))))

**Key:** (define (analyze-sequence exps) (define (execute-sequence procs env) (cond ((null? (cdr procs)) ((car procs) env)) (else ((car procs) env) (execute-sequence (cdr procs) env)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (lambda (env) (execute-sequence procs env)))) The source illustrates define (analyze-sequence exps.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-sequence exps) (define (execute-sequence procs env) (cond ((null? (cdr procs)) ((car procs) env)) (else ((car procs) env) (execute-sequence (cdr procs) env)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (lambda (env) (execute-sequence procs env))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-sequence]] exps)

  (define ([[execute]]-sequence procs [[env]])

    (cond ((null? (cdr procs)) ((car procs) [[env]]))

          ([[else]] ((car procs) [[env]])

                ([[execute]]-sequence (cdr procs) [[env]]))))

  ([[let]] ((procs ([[map]] [[analyze]] exps)))

    (if (null? procs)

        ([[error]] "[[Empty]] sequence -- [[ANALYZE]]"))

    (lambda ([[env]]) ([[execute]]-sequence procs [[env]]))))

</details>

```scheme
(define (analyze-sequence exps)

  (define (execute-sequence procs env)

    (cond ((null? (cdr procs)) ((car procs) env))

          (else ((car procs) env)

                (execute-sequence (cdr procs) env))))

  (let ((procs (map analyze exps)))

    (if (null? procs)

        (error "Empty sequence -- ANALYZE"))

    (lambda (env) (execute-sequence procs env))))
```

<!-- uri: book://sicp/ch4/sec4.1.7/p29 -->

## 4.1.7 · Eva Lu Ator

> [!summary] Takeaway
> Eva Lu Ator explains to Alyssa that the version in the text does more of the work of evaluating a sequence at analysis time.

**Key:** Eva Lu Ator explains to Alyssa that the version in the text does more of the work of evaluating a sequence at analysis time. Alyssa's sequence-execution procedure, rather than having the calls to the individual execution procedures built in, loops through the procedures in order to call them: In effect, although the individual expressions in the sequence have been analyzed, the sequence itself has not been.

<details><summary>Brief (verbatim)</summary>

- Eva Lu Ator explains to Alyssa that the version in the text does more of the work of evaluating a sequence at analysis time.
- Alyssa's sequence-execution procedure, rather than having the calls to the individual execution procedures built in, loops through the procedures in order to call them: In effect, although the individual expressions in the sequence have been analyzed, the sequence itself has not been.

</details>

<details><summary>Full source</summary>

[[Eva Lu Ator]] explains to [[Alyssa]] that the version in the text [[does]] more
of the work of evaluating a sequence at analysis time.  [[Alyssa]]'s
sequence-[[execution]] procedure, [[rather]] than [[having]] the [[calls]] to the
individual [[execution]] [[procedures]] built in, loops through the [[procedures]]
in order to [[call]] them: In effect, [[although]] the individual expressions
in the sequence have been analyzed, the sequence itself has not been.

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p30 -->

## 4.1.7 · Compare the two

> [!summary] Takeaway
> Compare the two versions of analyze-sequence .

**Key:** Compare the two versions of analyze-sequence . For example, consider the common case (typical of procedure bodies) where the sequence has just one expression.

<details><summary>Brief (verbatim)</summary>

- Compare the two versions of analyze-sequence .
- For example, consider the common case (typical of procedure bodies) where the sequence has just one expression.

</details>

<details><summary>Full source</summary>

[[Compare]] the [[two]] versions of [[analyze-sequence]] .  For example,
consider the common case ([[typical]] of procedure bodies) where the
sequence has [[just]] [[one]] expression.  What work will the [[execution]]
procedure produced by [[Alyssa]]'s program do?  What about the [[execution]]
procedure produced by the program in the text above?  [[How]] do the [[two]]
versions [[compare]] for a sequence with [[two]] expressions?

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p31 -->

## 4.1.7 · Exercise 4.24

> [!summary] Takeaway
> Exercise 4.24.

**Key:** Exercise 4.24. Design and carry out some experiments to compare the speed of the original metacircular evaluator with the version in this section.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.24.
- Design and carry out some experiments to compare the speed of the original metacircular evaluator with the version in this section.

</details>

<details><summary>Full source</summary>

Exercise 4.24. [[Design]] [[and]] [[carry]] out some experiments to
[[compare]] the speed of the original metacircular evaluator
with the version in this [[section]].  [[Use]] [[your]] results to [[estimate]] the fraction
of time that is spent in analysis versus [[execution]] for various
[[procedures]].

</details>

<!-- uri: book://sicp/ch4/sec4.1.7/p32 -->

## 4.1.7 · 3 Even so

> [!summary] Takeaway
> 3 Even so, there will remain important aspects of the evaluation process that are not elucidated by our evaluator.

**Key:** 3 Even so, there will remain important aspects of the evaluation process that are not elucidated by our evaluator. The most important of these are the detailed mechanisms by which procedures call other procedures and return values to their callers.

<details><summary>Brief (verbatim)</summary>

- 3 Even so, there will remain important aspects of the evaluation process that are not elucidated by our evaluator.
- The most important of these are the detailed mechanisms by which procedures call other procedures and return values to their callers.

</details>

<details><summary>Full source</summary>

3 [[Even]] so, there will remain important aspects of
the [[evaluation]] process that [[are]] not elucidated by [[our]] evaluator.  The
most important of these [[are]] the detailed [[mechanisms]] by which
[[procedures]] [[call]] other [[procedures]] [[and]] return values to [[their]] callers.
We will [[address]] these issues in chapter 5, where we take a closer look
at the [[evaluation]] process by [[implementing]] the evaluator as a simple
[[register]] machine. 4 If we grant ourselves the ability to [[apply]] primitives, then what remains for us to [[implement]] in the evaluator?  The job of
the evaluator is not to specify the primitives of the language, [[but]] [[rather]]
to provide the connective tissue – the means of combination [[and]] the
means of abstraction – that binds a collection of primitives to form a
language.  [[Specifically]]: The evaluator enables us to deal with nested expressions.  For
example, [[although]] simply [[applying]] primitives
would suffice for evaluating
the expression (+ 1 6) , it is not adequate for handling (+ 1 (* 2
3)) .  As far as the primitive procedure + is concerned,
[[its]] arguments must be [[numbers]], [[and]] it would choke if we passed it the
expression (* 2 3) as an [[argument]].  [[One]] important role of the
evaluator is to choreograph procedure composition so that (* 2
3) is reduced to 6 [[before]] being passed as an [[argument]] to + . The evaluator allows us to [[use]] variables.  For example, the
primitive procedure for [[addition]] has no way to deal with expressions such
as (+ x 1) .  We need an evaluator to keep track of variables [[and]]
obtain [[their]] values [[before]] invoking the primitive
[[procedures]]. The evaluator allows us to define [[compound]] [[procedures]].  This
involves keeping track of procedure [[definitions]], knowing [[how]] to [[use]]
these [[definitions]] in evaluating expressions, [[and]] providing a mechanism
that enables [[procedures]] to accept arguments. The evaluator provides the special forms, which must be
evaluated differently from procedure [[calls]]. 5 We could have simplified the [[application]]? clause in [[eval]] by [[using]] [[map]] ([[and]] stipulating that operands returns a [[list]]) [[rather]] than
writing an [[explicit]] [[list-of-values]] procedure.  We chose not to
[[use]] [[map]] [[here]] to emphasize the fact that the evaluator can be
implemented without [[any]] [[use]] of [[higher-order]] [[procedures]]
([[and]] thus could be written in a language that doesn't have
[[higher-order]] [[procedures]]), [[even]] though
the language that it supports will include [[higher-order]] [[procedures]]. 6 In this case, the language being implemented [[and]] the
implementation language [[are]] the same.  Contemplation of the meaning of true? [[here]] yields expansion of consciousness without the abuse
of substance. 7 This implementation of define ignores a subtle
issue in the handling of internal [[definitions]], [[although]] it works
correctly in most cases.  We will [[see]] what the problem is [[and]] [[how]] to
solve it in [[section]] 4.1.6 . 8 As we said when we
introduced define [[and]] set! , these values
[[are]] implementation-dependent in [[Scheme]] – that is, the implementor
can [[choose]] what value to return. 9 As mentioned in
[[section]] 2.3.1 , the evaluator sees a [[quoted]] expression as
a [[list]] beginning with quote , [[even]] if the
expression is typed with the quotation mark.  For example, the
expression 'a would be seen by the evaluator as (quote a) .
[[See]] exercise 2.55 . 10 The value of an if expression when the predicate
is false [[and]] there is no alternative
is unspecified in [[Scheme]]; we have chosen [[here]] to [[make]] it false.
We will support the [[use]] of the variables true [[and]] false in expressions to be evaluated by binding them in the global
environment.  [[See]] [[section]] 4.1.4 . 11 These selectors for a [[list]] of expressions – [[and]] the
corresponding ones for a [[list]] of operands – [[are]] not intended as a [[data]]
abstraction.  [[They]] [[are]] introduced as mnemonic names for the basic [[list]]
operations in order to [[make]] it easier to understand the [[explicit-control]]
evaluator in [[section]] 5.4 . 12 The value of a cond expression when all the predicates
[[are]] false [[and]] there is no [[else]] clause
is unspecified in [[Scheme]]; we have chosen [[here]] to [[make]] it false. 13 Practical [[Lisp]] systems provide a
mechanism that allows a user to [[add]] new derived expressions [[and]]
specify [[their]] implementation as syntactic transformations without
modifying the evaluator.  Such a user-defined transformation is called a macro .
[[Although]] it is easy to [[add]] an elementary mechanism for [[defining]] macros,
the resulting language has subtle name-conflict problems.
There has been much research on [[mechanisms]] for macro definition
that do not cause these difficulties.  [[See]], for example, Kohlbecker 1986, [[Clinger]] [[and]] Rees 1991, [[and]] [[Hanson]] 1991. 14 [[Frames]] [[are]] not really a [[data]] abstraction in the following code: Set-[[variable-value]]! [[and]] [[define-variable]]! [[use]] [[set-car]]! to directly [[modify]] the values in a frame.  The purpose of the frame
[[procedures]] is to [[make]] the environment-manipulation [[procedures]] easy to [[read]]. 15 The drawback of this representation (as well as the variant in
exercise 4.11 ) is that the evaluator
may have to search through many [[frames]] in order to [[find]] the binding
for a [[given]] variable. (Such an approach is referred to as deep binding .)
[[One]] way to avoid
this inefficiency is to [[make]] [[use]] of a strategy called lexical
addressing , which will be discussed in
[[section]] 5.5.6 . 16 [[Any]] procedure defined in the underlying [[Lisp]] can be used as
a primitive for the metacircular evaluator.  The name of a
primitive installed in the evaluator need not be the same as the name
of [[its]] implementation in the underlying [[Lisp]]; the names [[are]] the same
[[here]] because the metacircular evaluator implements [[Scheme]] itself.
Thus, for example, we could put ([[list]] 'first car) or ([[list]]
'square (lambda (x) (* x x))) in the [[list]] of primitive-[[procedures]] . 17 [[Apply-in-underlying-scheme]] is the [[apply]] procedure
we have used in [[earlier]] chapters.  The metacircular evaluator's [[apply]] procedure ([[section]] 4.1.1 ) models the
working of this primitive.  [[Having]] [[two]] different things called [[apply]] leads to a technical problem in [[running]] the metacircular
evaluator, because [[defining]] the metacircular evaluator's [[apply]] will mask the definition of the primitive.  [[One]] way around this is to
rename the metacircular [[apply]] to avoid conflict with the name of
the primitive procedure.  We have assumed [[instead]] that we have saved a
reference to the underlying [[apply]] by doing (define [[apply-in-underlying-scheme]] [[apply]]) [[before]] [[defining]] the metacircular [[apply]] .  This allows us to
access the original version of [[apply]] under a different name. 18 The primitive procedure [[read]] waits for input from the user,
[[and]] returns the [[next]] [[complete]] expression that is typed.
For example, if the user types (+ 23 x) , [[read]] returns
a three-element [[list]] containing the symbol + , the number 23,
[[and]] the symbol x . If the user types 'x , [[read]] returns a [[two]]-element [[list]]
containing the symbol quote [[and]] the symbol x . 19 The fact that the machines [[are]] described in [[Lisp]] is
inessential.  If we [[give]] [[our]] evaluator a [[Lisp]] program
that behaves as an evaluator for
some other language, say C, the [[Lisp]] evaluator will emulate the C
evaluator, which in turn can emulate [[any]] machine described as a C
program.  [[Similarly]], writing a [[Lisp]] evaluator in C produces a C
program that can [[execute]] [[any]] [[Lisp]] program.  The deep idea [[here]] is that
[[any]] evaluator can emulate [[any]] other.  Thus, the notion of “what can
in principle be computed” (ignoring practicalities of time [[and]]
[[memory]] required) is independent of the language or the [[computer]], [[and]]
[[instead]] reflects an underlying notion of computability .  This
was first demonstrated in a clear way by [[Alan]] M. Turing (1912-1954),
whose 1936 paper laid the foundations for theoretical [[computer]]
science.  In the paper, Turing presented a simple [[computational]]
model – now known as a Turing machine – [[and]] argued that [[any]]
“[[effective]] process” can be formulated as a program for such a
machine.  (This [[argument]] is known as the [[Church]]-Turing thesis .)
Turing then implemented a universal machine, i.e., a Turing machine
that behaves as an evaluator for Turing-machine [[programs]].  He used
this framework to [[demonstrate]] that there [[are]] well-posed problems that
cannot be computed by Turing machines ([[see]]
exercise 4.15 ), [[and]] so by implication cannot be
formulated as “[[effective]] [[processes]].”  Turing went on to [[make]]
fundamental contributions to practical [[computer science]] as well.  For
example, he invented the idea of structuring [[programs]] [[using]]
[[general-purpose]] subroutines.  [[See]] Hodges 1983 for a biography of
Turing. 20 Some [[people]] [[find]] it
counterintuitive that an evaluator, which is implemented by a
relatively simple procedure, can emulate [[programs]] that [[are]] more
complex than the evaluator itself.  The existence of a universal
evaluator machine is a deep [[and]] wonderful property of [[computation]]. [[Recursion]] [[theory]] , a [[branch]] of mathematical [[logic]], is concerned
with logical limits of [[computation]]. Douglas Hofstadter's beautiful
[[book]] Gödel, Escher, [[Bach]] (1979) explores some of these ideas. 21 Warning: This [[eval]] primitive is not
identical to the [[eval]] procedure we implemented in
[[section]] 4.1.1 , because it uses actual [[Scheme]] environments [[rather]] than the sample environment structures we
built in [[section]] 4.1.3 .  These actual
environments cannot be manipulated by the user as ordinary lists; [[they]]
must be accessed via [[eval]] or other special operations. [[Similarly]], the [[apply]] primitive we saw [[earlier]] is not identical
to the metacircular [[apply]] , because it uses actual [[Scheme]] [[procedures]]
[[rather]] than the procedure [[objects]] we constructed in
sections 4.1.3 [[and]] 4.1.4 . 22 The [[MIT]] implementation of [[Scheme]] includes [[eval]] , as well as a symbol user-initial-environment that is bound to the initial environment in
which the user's input expressions [[are]] evaluated. 23 [[Although]] we stipulated that halts? is [[given]] a procedure object,
notice that this reasoning still applies [[even]] if halts? can gain
access to the procedure's text [[and]] [[its]] environment. This is Turing's celebrated Halting Theorem , which gave
the first clear example of a non-computable problem, i.e., a
well-posed task that cannot be carried out as a [[computational]]
procedure. 24 Wanting [[programs]] to not depend on this [[evaluation]]
mechanism is the reason for the “management is not
responsible” remark in footnote 28 of chapter 1.
By insisting that internal [[definitions]] come first [[and]] do not [[use]] each
other while the [[definitions]] [[are]] being evaluated, the [[IEEE standard]]
for [[Scheme]] leaves implementors some choice in the mechanism used to
[[evaluate]] these [[definitions]].  The choice of [[one]] [[evaluation]] [[rule]] [[rather]]
than [[another]] [[here]] may seem [[like]] a small issue, affecting only the
interpretation of “badly formed” [[programs]].  However, we will [[see]] in
[[section]] 5.5.6 that moving to a model of
simultaneous scoping for internal [[definitions]] avoids some nasty
difficulties that would [[otherwise]] arise in [[implementing]] a compiler. 25 The [[IEEE standard]] for [[Scheme]]
allows for different implementation strategies by specifying that it
is up to the programmer to obey this restriction, not up to the
implementation to enforce it.  Some [[Scheme]] implementations, including [[MIT]] [[Scheme]], [[use]] the transformation shown above.  Thus, some [[programs]]
that [[don]]'t obey this restriction will in fact [[run]] in such implementations. 26 The [[MIT]] implementors of [[Scheme]] support [[Alyssa]] on
the following grounds: [[Eva]] is in principle correct – the [[definitions]]
should be regarded as simultaneous.  [[But]] it seems difficult to
[[implement]] a general, efficient mechanism that [[does]] what [[Eva]] requires.
In the absence of such a mechanism, it is [[better]] to generate an [[error]]
in the difficult cases of simultaneous [[definitions]] ([[Alyssa]]'s notion)
than to [[produce]] an [[incorrect]] answer (as [[Ben]] would have it). 27 This example illustrates a programming trick for
formulating [[recursive]] [[procedures]] without [[using]] define .  The most general trick of this sort is the Y operator , which can
be used to [[give]] a “pure λ-calculus” implementation of [[recursion]].  ([[See]] Stoy 1977 for details on the lambda calculus, [[and]]
[[Gabriel]] 1988 for an exposition of the Y operator in [[Scheme]].) 28 This technique is an integral [[part]] of the compilation
process, which we shall discuss in chapter 5.  [[Jonathan]] Rees wrote a [[Scheme]] interpreter [[like]] this in about 1982 for the T project (Rees [[and]] [[Adams]]
1982).  Marc [[Feeley]] (1986) ([[see]] also [[Feeley]] [[and]] Lapalme 1987)
independently invented this technique
in [[his]] [[master]]'s thesis. 29 There is,
however, an important [[part]] of the variable search that can be
done as [[part]] of the syntactic analysis.  As we will [[show]] in
[[section]] 5.5.6 , [[one]] can [[determine]] the position
in the environment structure where the value of the variable will be
found, thus obviating the need to scan the environment for the entry
that matches the variable. 30 [[See]] exercise 4.23 for some insight
into the processing of [[sequences]].

</details>

<!-- uri: book://sicp/ch4/sec4.2/p1 -->

## 4.2 · Now that we

> [!summary] Takeaway
> Now that we have an evaluator expressed as a Lisp program, we can experiment with alternative choices in language design simply by modifying the evaluator.

**Key:** Now that we have an evaluator expressed as a Lisp program, we can experiment with alternative choices in language design simply by modifying the evaluator. Indeed, new languages are often invented by first writing an evaluator that embeds the new language within an existing high-level language.

<details><summary>Brief (verbatim)</summary>

- Now that we have an evaluator expressed as a Lisp program, we can experiment with alternative choices in language design simply by modifying the evaluator.
- Indeed, new languages are often invented by first writing an evaluator that embeds the new language within an existing high-level language.

</details>

<details><summary>Full source</summary>

Now that we have an evaluator expressed as a [[Lisp]] program, we can
experiment with alternative choices in language [[design]] simply by
modifying the evaluator.  [[Indeed]], new languages [[are]] [[often]] invented by
first writing an evaluator that embeds the new language [[within]] an
existing [[high-level]] language.  For example, if we wish to discuss some
aspect of a proposed modification to [[Lisp]] with [[another]] member of the
[[Lisp]] community, we can supply an evaluator that embodies
the [[change]].  The recipient can then experiment with the new
evaluator [[and]] send back comments as further modifications.  Not only
[[does]] the [[high-level]] implementation base [[make]] it easier to [[test]] [[and]]
debug the evaluator; in [[addition]], the embedding enables the designer
to snarf 31 features
from the underlying language, [[just]] as [[our]] embedded [[Lisp]] evaluator
uses primitives [[and]] control structure from the underlying [[Lisp]].  Only
later (if ever) need the designer go to the trouble of [[building]] a
[[complete]] implementation in a [[low-level]] language or in hardware.  In
this [[section]] [[and]] the [[next]] we explore some variations on [[Scheme]] that
provide significant [[additional]] expressive power.

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p1 -->

## 4.2.1 · In section 1

> [!summary] Takeaway
> In section 1.1 , where we began our discussion of models of evaluation, we noted that Scheme is an applicative-order language, namely, that all the arguments to Scheme procedures are evaluated when the procedure is applied.

**Key:** In section 1.1 , where we began our discussion of models of evaluation, we noted that Scheme is an applicative-order language, namely, that all the arguments to Scheme procedures are evaluated when the procedure is applied. In contrast, normal-order languages delay evaluation of procedure arguments until the actual argument values are needed.

<details><summary>Brief (verbatim)</summary>

- In section 1.1 , where we began our discussion of models of evaluation, we noted that Scheme is an applicative-order language, namely, that all the arguments to Scheme procedures are evaluated when the procedure is applied.
- In contrast, normal-order languages delay evaluation of procedure arguments until the actual argument values are needed.

</details>

<details><summary>Full source</summary>

In [[section]] 1.1 , where we began [[our]] discussion
of models of [[evaluation]], we noted that [[Scheme]] is an [[applicative-order]] language, [[namely]], that all the arguments to [[Scheme]]
[[procedures]] [[are]] evaluated when the procedure is applied.  In
[[contrast]], [[normal-order]] languages [[delay]] [[evaluation]] of procedure arguments
until the actual [[argument]] values [[are]] needed.
[[Delaying]] [[evaluation]] of procedure arguments until the
last possible moment (e.g., until [[they]] [[are]] required by a primitive
operation) is called [[lazy]] [[evaluation]] . 32 Consider the procedure

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p2 -->

## 4.2.1 · define (try a

> [!summary] Takeaway
> (define (try a b) (if (= a 0) 1 b))

**Key:** (define (try a b) (if (= a 0) 1 b)) The source illustrates define (try a.

<details><summary>Brief (verbatim)</summary>

- (define (try a b) (if (= a 0) 1 b))

</details>

<details><summary>Full source</summary>

(define ([[try]] a b)

  (if (= a 0) 1 b))

</details>

```scheme
(define (try a b)

  (if (= a 0) 1 b))
```

<!-- uri: book://sicp/ch4/sec4.2.1/p3 -->

## 4.2.1 · Evaluating (try 0

> [!summary] Takeaway
> Evaluating (try 0 (/ 1 0)) generates an error in Scheme.

**Key:** Evaluating (try 0 (/ 1 0)) generates an error in Scheme. With lazy evaluation, there would be no error.

<details><summary>Brief (verbatim)</summary>

- Evaluating (try 0 (/ 1 0)) generates an error in Scheme.
- With lazy evaluation, there would be no error.

</details>

<details><summary>Full source</summary>

Evaluating ([[try]] 0 (/ 1 0)) generates an [[error]] in [[Scheme]].  With
[[lazy]] [[evaluation]], there would be no [[error]].  Evaluating the expression
would return 1, because the [[argument]] (/ 1 0) would
never be evaluated.

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p4 -->

## 4.2.1 · An example that

> [!summary] Takeaway
> An example that exploits lazy evaluation is the definition of a procedure unless

**Key:** An example that exploits lazy evaluation is the definition of a procedure unless The source illustrates an example that.

<details><summary>Brief (verbatim)</summary>

- An example that exploits lazy evaluation is the definition of a procedure unless

</details>

<details><summary>Full source</summary>

An example that exploits [[lazy]] [[evaluation]] is the
definition of a procedure unless

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p5 -->

## 4.2.1 · define (unless condition

> [!summary] Takeaway
> (define (unless condition usual-value exceptional-value) (if condition exceptional-value usual-value))

**Key:** (define (unless condition usual-value exceptional-value) (if condition exceptional-value usual-value)) The source illustrates define (unless condition.

<details><summary>Brief (verbatim)</summary>

- (define (unless condition usual-value exceptional-value) (if condition exceptional-value usual-value))

</details>

<details><summary>Full source</summary>

(define (unless condition [[usual-value]] [[exceptional-value]])

  (if condition [[exceptional-value]] [[usual-value]]))

</details>

```scheme
(define (unless condition usual-value exceptional-value)

  (if condition exceptional-value usual-value))
```

<!-- uri: book://sicp/ch4/sec4.2.1/p6 -->

## 4.2.1 · that can be

> [!summary] Takeaway
> that can be used in expressions such as

**Key:** that can be used in expressions such as The source illustrates that can be.

<details><summary>Brief (verbatim)</summary>

- that can be used in expressions such as

</details>

<details><summary>Full source</summary>

that can be used in expressions such as

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p7 -->

## 4.2.1 · unless (= b 0

> [!summary] Takeaway
> (unless (= b 0) (/ a b) (begin (display "exception: returning 0") 0))

**Key:** (unless (= b 0) (/ a b) (begin (display "exception: returning 0") 0)) The source illustrates unless (= b 0.

<details><summary>Brief (verbatim)</summary>

- (unless (= b 0) (/ a b) (begin (display "exception: returning 0") 0))

</details>

<details><summary>Full source</summary>

(unless (= b 0)

        (/ a b)

        ([[begin]] (display "exception: returning 0")

               0))

</details>

```scheme
(unless (= b 0)

        (/ a b)

        (begin (display "exception: returning 0")

               0))
```

<!-- uri: book://sicp/ch4/sec4.2.1/p8 -->

## 4.2.1 · This won't

> [!summary] Takeaway
> This won't work in an applicative-order language because both the usual value and the exceptional value will be evaluated before unless is called (compare exercise 1.6 ).

**Key:** This won't work in an applicative-order language because both the usual value and the exceptional value will be evaluated before unless is called (compare exercise 1.6 ). An advantage of lazy evaluation is that some procedures, such as unless , can do useful computation even if evaluation of some of their arguments would produce errors or would not terminate.

<details><summary>Brief (verbatim)</summary>

- This won't work in an applicative-order language because both the usual value and the exceptional value will be evaluated before unless is called (compare exercise 1.6 ).
- An advantage of lazy evaluation is that some procedures, such as unless , can do useful computation even if evaluation of some of their arguments would produce errors or would not terminate.

</details>

<details><summary>Full source</summary>

This won't work in an [[applicative-order]] language because [[both]] the
usual value [[and]] the exceptional value will be evaluated [[before]] unless is called ([[compare]] exercise 1.6 ).  An
advantage of [[lazy]] [[evaluation]] is that some [[procedures]], such as unless , can do useful [[computation]] [[even]] if [[evaluation]] of some of [[their]]
arguments would [[produce]] [[errors]] or would not terminate.

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p9 -->

## 4.2.1 · If the body

> [!summary] Takeaway
> If the body of a procedure is entered before an argument has been evaluated we say that the procedure is non-strict in that argument.

**Key:** If the body of a procedure is entered before an argument has been evaluated we say that the procedure is non-strict in that argument. If the argument is evaluated before the body of the procedure is entered we say that the procedure is strict in that argument.

<details><summary>Brief (verbatim)</summary>

- If the body of a procedure is entered before an argument has been evaluated we say that the procedure is non-strict in that argument.
- If the argument is evaluated before the body of the procedure is entered we say that the procedure is strict in that argument.

</details>

<details><summary>Full source</summary>

If the body of a procedure is entered [[before]] an [[argument]] has been
evaluated we say that the procedure is [[non-strict]] in that
[[argument]].  If the [[argument]] is evaluated [[before]] the body of the
procedure is entered we say that the procedure is strict in that
[[argument]]. 33 In a purely [[applicative-order]] language, all [[procedures]] [[are]] strict in
each [[argument]].  In a purely [[normal-order]] language, all [[compound]]
[[procedures]] [[are]] [[non-strict]] in each [[argument]], [[and]] primitive [[procedures]] may be
[[either]] strict or [[non-strict]].  There [[are]] also languages ([[see]]
exercise 4.31 ) that [[give]] programmers
detailed control over the strictness of the [[procedures]] [[they]] define.

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p10 -->

## 4.2.1 · A striking example

> [!summary] Takeaway
> A striking example of a procedure that can usefully be made non-strict is cons (or, in general, almost any constructor for data structures).

**Key:** A striking example of a procedure that can usefully be made non-strict is cons (or, in general, almost any constructor for data structures). One can do useful computation, combining elements to form data structures and operating on the resulting data structures, even if the values of the elements are not known.

<details><summary>Brief (verbatim)</summary>

- A striking example of a procedure that can usefully be made non-strict is cons (or, in general, almost any constructor for data structures).
- One can do useful computation, combining elements to form data structures and operating on the resulting data structures, even if the values of the elements are not known.

</details>

<details><summary>Full source</summary>

A striking example of a procedure that can usefully be made [[non-strict]]
is [[cons]] (or, in general, [[almost]] [[any]] constructor for [[data]]
structures).  [[One]] can do useful [[computation]], [[combining]] [[elements]] to
form [[data]] structures [[and]] operating on the resulting [[data]] structures,
[[even]] if the values of the [[elements]] [[are]] not known.  It makes perfect
sense, for instance, to [[compute]] the length of a [[list]] without knowing
the values of the individual [[elements]] in the [[list]].  We will exploit
this idea in [[section]] 4.2.3 to [[implement]] the
[[streams]] of chapter 3 as lists formed of [[non-strict]] [[cons]] [[pairs]].

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p11 -->

## 4.2.1 · Exercise 4.25

> [!summary] Takeaway
> Exercise 4.25.

**Key:** Exercise 4.25. Suppose that (in ordinary applicative-order Scheme) we define unless as shown above and then define factorial in terms of unless as

<details><summary>Brief (verbatim)</summary>

- Exercise 4.25.
- Suppose that (in ordinary applicative-order Scheme) we define unless as shown above and then define factorial in terms of unless as

</details>

<details><summary>Full source</summary>

Exercise 4.25. [[Suppose]] that (in ordinary [[applicative-order]] [[Scheme]]) we define unless as shown above [[and]] then define factorial in [[terms]] of unless as

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p12 -->

## 4.2.1 · define (factorial n

> [!summary] Takeaway
> (define (factorial n) (unless (= n 1) (* n (factorial (- n 1))) 1))

**Key:** (define (factorial n) (unless (= n 1) (* n (factorial (- n 1))) 1)) The source illustrates define (factorial n.

<details><summary>Brief (verbatim)</summary>

- (define (factorial n) (unless (= n 1) (* n (factorial (- n 1))) 1))

</details>

<details><summary>Full source</summary>

(define (factorial n)

  (unless (= n 1)

          (* n (factorial (- n 1)))

          1))

</details>

```scheme
(define (factorial n)

  (unless (= n 1)

          (* n (factorial (- n 1)))

          1))
```

<!-- uri: book://sicp/ch4/sec4.2.1/p13 -->

## 4.2.1 · What happens if

> [!summary] Takeaway
> What happens if we attempt to evaluate (factorial 5) ?

**Key:** What happens if we attempt to evaluate (factorial 5) ? Will our definitions work in a normal-order language?

<details><summary>Brief (verbatim)</summary>

- What happens if we attempt to evaluate (factorial 5) ?
- Will our definitions work in a normal-order language?

</details>

<details><summary>Full source</summary>

What happens if we attempt to [[evaluate]] (factorial 5) ?  Will [[our]]
[[definitions]] work in a [[normal-order]] language?

</details>

<!-- uri: book://sicp/ch4/sec4.2.1/p14 -->

## 4.2.1 · Exercise 4.26

> [!summary] Takeaway
> Exercise 4.26.

**Key:** Exercise 4.26. Ben Bitdiddle and Alyssa P.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.26.
- Ben Bitdiddle and Alyssa P.

</details>

<details><summary>Full source</summary>

Exercise 4.26. [[Ben Bitdiddle]] [[and]] [[Alyssa]] P. [[Hacker]] disagree over the importance of
[[lazy]] [[evaluation]] for [[implementing]] things such as unless .  [[Ben]]
points out that it's possible to [[implement]] unless in applicative
order as a special form.
[[Alyssa]] counters that, if [[one]] did that, unless would be merely
syntax, not a procedure that could be used in conjunction with
[[higher-order]] [[procedures]].  [[Fill]] in the details on [[both]] sides of the
[[argument]].  [[Show]] [[how]] to [[implement]] unless as a derived expression
([[like]] cond or [[let]] ),
[[and]] [[give]] an example of a situation where it might be useful to have unless available as a procedure, [[rather]] than as a special form.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p1 -->

## 4.2.2 · In this section

> [!summary] Takeaway
> In this section we will implement a normal-order language that is the same as Scheme except that compound procedures are non-strict in each argument.

**Key:** In this section we will implement a normal-order language that is the same as Scheme except that compound procedures are non-strict in each argument. Primitive procedures will still be strict.

<details><summary>Brief (verbatim)</summary>

- In this section we will implement a normal-order language that is the same as Scheme except that compound procedures are non-strict in each argument.
- Primitive procedures will still be strict.

</details>

<details><summary>Full source</summary>

In this [[section]] we will [[implement]] a [[normal-order]] language that is
the same as [[Scheme]] except that [[compound]] [[procedures]] [[are]] [[non-strict]]
in each [[argument]].  Primitive [[procedures]] will still be strict.
It is not difficult to [[modify]] the evaluator of
[[section]] 4.1.1 so that the language it interprets behaves
this way.  [[Almost]] all the required changes center around procedure
[[application]].

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p2 -->

## 4.2.2 · The basic idea

> [!summary] Takeaway
> The basic idea is that, when applying a procedure, the interpreter must determine which arguments are to be evaluated and which are to be delayed.

**Key:** The basic idea is that, when applying a procedure, the interpreter must determine which arguments are to be evaluated and which are to be delayed. The delayed arguments are not evaluated; instead, they are transformed into objects called thunk s.

<details><summary>Brief (verbatim)</summary>

- The basic idea is that, when applying a procedure, the interpreter must determine which arguments are to be evaluated and which are to be delayed.
- The delayed arguments are not evaluated; instead, they are transformed into objects called thunk s.

</details>

<details><summary>Full source</summary>

The basic idea is that, when [[applying]] a procedure, the interpreter
must [[determine]] which arguments [[are]] to be
evaluated [[and]] which [[are]] to be
delayed.  The delayed arguments [[are]] not
evaluated; [[instead]], [[they]] [[are]] transformed into [[objects]] called thunk s. 34 The thunk must contain the information required to [[produce]] the value
of the [[argument]] when it is needed, as if it had been evaluated at
the time of the [[application]].  Thus, the thunk must contain the
[[argument]] expression [[and]] the environment in
which the procedure [[application]] is being evaluated.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p3 -->

## 4.2.2 · The process of

> [!summary] Takeaway
> The process of evaluating the expression in a thunk is called forcing .

**Key:** The process of evaluating the expression in a thunk is called forcing . 35 In general, a thunk will be forced only when its value is needed: when it is passed to a primitive procedure that will use the value of the thunk; when it is the value of a predicate of a conditional; and when it is the value of an operator that is about to be applied as a procedure.

<details><summary>Brief (verbatim)</summary>

- The process of evaluating the expression in a thunk is called forcing .
- 35 In general, a thunk will be forced only when its value is needed: when it is passed to a primitive procedure that will use the value of the thunk; when it is the value of a predicate of a conditional; and when it is the value of an operator that is about to be applied as a procedure.

</details>

<details><summary>Full source</summary>

The process of evaluating the expression in a thunk is called forcing . 35 In general, a thunk will be forced only when [[its]] value is needed:
when it is passed to a primitive procedure that
will [[use]] the value of the thunk; when it is the
value of a predicate of a conditional; [[and]] when it
is the value of an operator that is about to be applied as a procedure.
[[One]] [[design]] choice we have available is whether or not to memoize thunks, as we did with delayed [[objects]] in
[[section]] 3.5.1 .  With [[memoization]], the first time a
thunk is forced, it stores the value that is computed.  [[Subsequent]]
forcings simply return the stored value without repeating the
[[computation]].  We'll [[make]] [[our]] interpreter memoize, because this is
more efficient for many applications.  There [[are]] tricky
considerations [[here]], however. 36

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p4 -->

## 4.2.2 · The main difference

> [!summary] Takeaway
> The main difference between the lazy evaluator and the one in section 4.1 is in the handling of procedure applications in eval and apply .

**Key:** The main difference between the lazy evaluator and the one in section 4.1 is in the handling of procedure applications in eval and apply . The source illustrates the main difference.

<details><summary>Brief (verbatim)</summary>

- The main difference between the lazy evaluator and the one in section 4.1 is in the handling of procedure applications in eval and apply .

</details>

<details><summary>Full source</summary>

The main difference between the [[lazy]] evaluator [[and]] the [[one]] in
[[section]] 4.1 is in the handling of procedure
applications in [[eval]] [[and]] [[apply]] .

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p5 -->

## 4.2.2 · The application? clause

> [!summary] Takeaway
> The application? clause of eval becomes

**Key:** The application? clause of eval becomes The source illustrates the application? clause.

<details><summary>Brief (verbatim)</summary>

- The application? clause of eval becomes

</details>

<details><summary>Full source</summary>

The [[application]]? clause of [[eval]] becomes

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p6 -->

## 4.2.2 · application? exp) (apply

> [!summary] Takeaway
> ((application? exp) (apply (actual-value (operator exp) env) (operands exp) env))

**Key:** ((application? exp) (apply (actual-value (operator exp) env) (operands exp) env)) The source illustrates application? exp) (apply.

<details><summary>Brief (verbatim)</summary>

- ((application? exp) (apply (actual-value (operator exp) env) (operands exp) env))

</details>

<details><summary>Full source</summary>

(([[application]]? [[exp]]) ([[apply]] ([[actual-value]] (operator [[exp]]) [[env]]) (operands [[exp]]) [[env]]))

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p7 -->

## 4.2.2 · This is almost

> [!summary] Takeaway
> This is almost the same as the application? clause of eval in section 4.1.1 .

**Key:** This is almost the same as the application? clause of eval in section 4.1.1 . For lazy evaluation, however, we call apply with the operand expressions, rather than the arguments produced by evaluating them.

<details><summary>Brief (verbatim)</summary>

- This is almost the same as the application? clause of eval in section 4.1.1 .
- For lazy evaluation, however, we call apply with the operand expressions, rather than the arguments produced by evaluating them.

</details>

<details><summary>Full source</summary>

This is [[almost]] the same as the [[application]]? clause of [[eval]] in [[section]] 4.1.1 .  For [[lazy]] [[evaluation]], however,
we [[call]] [[apply]] with the operand expressions, [[rather]] than the
arguments produced by evaluating them.  [[Since]] we will need the environment to
construct thunks if the arguments [[are]] to be delayed, we must pass this as well.
We still [[evaluate]] the
operator, because [[apply]] needs the actual procedure to be applied
in order to dispatch on [[its]] [[type]] (primitive versus [[compound]]) [[and]] [[apply]] it.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p8 -->

## 4.2.2 · Whenever we need

> [!summary] Takeaway
> Whenever we need the actual value of an expression, we use

**Key:** Whenever we need the actual value of an expression, we use The source illustrates whenever we need.

<details><summary>Brief (verbatim)</summary>

- Whenever we need the actual value of an expression, we use

</details>

<details><summary>Full source</summary>

Whenever we need the actual value of an expression, we [[use]]

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p9 -->

## 4.2.2 · define (actual-value exp

> [!summary] Takeaway
> (define (actual-value exp env) (force-it (eval exp env)))

**Key:** (define (actual-value exp env) (force-it (eval exp env))) The source illustrates define (actual-value exp.

<details><summary>Brief (verbatim)</summary>

- (define (actual-value exp env) (force-it (eval exp env)))

</details>

<details><summary>Full source</summary>

(define ([[actual-value]] [[exp]] [[env]])

  ([[force-it]] ([[eval]] [[exp]] [[env]])))

</details>

```scheme
(define (actual-value exp env)

  (force-it (eval exp env)))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p10 -->

## 4.2.2 · instead of just

> [!summary] Takeaway
> instead of just eval , so that if the expression's value is a thunk, it will be forced.

**Key:** instead of just eval , so that if the expression's value is a thunk, it will be forced. The source illustrates instead of just.

<details><summary>Brief (verbatim)</summary>

- instead of just eval , so that if the expression's value is a thunk, it will be forced.

</details>

<details><summary>Full source</summary>

[[instead]] of [[just]] [[eval]] , so that if the expression's value
is a thunk, it will be forced.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p11 -->

## 4.2.2 · Our new version

> [!summary] Takeaway
> Our new version of apply is also almost the same as the version in section 4.1.1 .

**Key:** Our new version of apply is also almost the same as the version in section 4.1.1 . The difference is that eval has passed in unevaluated operand expressions: For primitive procedures (which are strict), we evaluate all the arguments before applying the primitive; for compound procedures (which are non-strict) we delay all the arguments before applying the procedure.

<details><summary>Brief (verbatim)</summary>

- Our new version of apply is also almost the same as the version in section 4.1.1 .
- The difference is that eval has passed in unevaluated operand expressions: For primitive procedures (which are strict), we evaluate all the arguments before applying the primitive; for compound procedures (which are non-strict) we delay all the arguments before applying the procedure.

</details>

<details><summary>Full source</summary>

[[Our]] new version of [[apply]] is also [[almost]] the same as the
version in [[section]] 4.1.1 .  The difference is
that [[eval]] has passed in unevaluated operand expressions:
For primitive [[procedures]] (which [[are]] strict), we [[evaluate]] all the
arguments [[before]] [[applying]] the primitive;
for [[compound]] [[procedures]] (which [[are]] [[non-strict]]) we [[delay]] all the
arguments [[before]] [[applying]] the procedure.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p12 -->

## 4.2.2 · define (apply procedure

> [!summary] Takeaway
> (define (apply procedure arguments env) (cond ((primitive-procedure? procedure) (apply-primitive-procedure procedure (list-of-arg-values arguments env))) ; changed ((compound-procedure? procedure) (eval-sequence (procedure-body procedure) (extend-environment (procedure-parameters procedure) (list-of-delayed-args arguments env) ; changed (procedure-environment procedure)))) (else (error "Unknown procedure type -- APPLY" procedure))))

**Key:** (define (apply procedure arguments env) (cond ((primitive-procedure? procedure) (apply-primitive-procedure procedure (list-of-arg-values arguments env))) ; changed ((compound-procedure? procedure) (eval-sequence (procedure-body procedure) (extend-environment (procedure-parameters procedure) (list-of-delayed-args arguments env) ; changed (procedure-environment procedure)))) (else (error "Unknown procedure type -- APPLY" procedure)))) The source illustrates define (apply procedure.

<details><summary>Brief (verbatim)</summary>

- (define (apply procedure arguments env) (cond ((primitive-procedure? procedure) (apply-primitive-procedure procedure (list-of-arg-values arguments env))) ; changed ((compound-procedure? procedure) (eval-sequence (procedure-body procedure) (extend-environment (procedure-parameters procedure) (list-of-delayed-args arguments env) ; changed (procedure-environment procedure)))) (else (error "Unknown procedure type -- APPLY" procedure))))

</details>

<details><summary>Full source</summary>

(define ([[apply]] procedure arguments [[env]])

  (cond (([[primitive-procedure]]? procedure)

         ([[apply-primitive-procedure]]

          procedure

          ([[list-of-arg-values]] arguments [[env]])))  ; changed

        (([[compound-procedure]]? procedure)

         ([[eval-sequence]]

          ([[procedure-body]] procedure)

          ([[extend-environment]]

           (procedure-parameters procedure)

           ([[list]]-of-delayed-args arguments [[env]]) ; changed

           (procedure-environment procedure))))

        ([[else]]

         ([[error]]

          "Unknown procedure [[type]] -- [[APPLY]]" procedure))))

</details>

```scheme
(define (apply procedure arguments env)

  (cond ((primitive-procedure? procedure)

         (apply-primitive-procedure

          procedure

          (list-of-arg-values arguments env)))  ; changed

        ((compound-procedure? procedure)

         (eval-sequence

          (procedure-body procedure)

          (extend-environment

           (procedure-parameters procedure)

           (list-of-delayed-args arguments env) ; changed

           (procedure-environment procedure))))

        (else

         (error

          "Unknown procedure type -- APPLY" procedure))))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p13 -->

## 4.2.2 · The procedures that

> [!summary] Takeaway
> The procedures that process the arguments are just like list-of-values from section 4.1.1 , except that list-of-delayed-args delays the arguments instead of evaluating them, and list-of-arg-values uses actual-value instead of eval :

**Key:** The procedures that process the arguments are just like list-of-values from section 4.1.1 , except that list-of-delayed-args delays the arguments instead of evaluating them, and list-of-arg-values uses actual-value instead of eval : The source illustrates the procedures that.

<details><summary>Brief (verbatim)</summary>

- The procedures that process the arguments are just like list-of-values from section 4.1.1 , except that list-of-delayed-args delays the arguments instead of evaluating them, and list-of-arg-values uses actual-value instead of eval :

</details>

<details><summary>Full source</summary>

The [[procedures]] that process the arguments [[are]] [[just]] [[like]] [[list-of-values]] from [[section]] 4.1.1 , except that [[list]]-of-delayed-args delays the arguments [[instead]] of evaluating
them, [[and]] [[list-of-arg-values]] uses [[actual-value]] [[instead]]
of [[eval]] :

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p14 -->

## 4.2.2 · define (list-of-arg-values exps

> [!summary] Takeaway
> (define (list-of-arg-values exps env) (if (no-operands? exps) '() (cons (actual-value (first-operand exps) env) (list-of-arg-values (rest-operands exps) env)))) (define (list-of-delayed-args exps env) (if (no-operands? exps) '() (cons (delay-it (first-operand exps) env) (list-of-delayed-args (rest-operands exps) env))))

**Key:** (define (list-of-arg-values exps env) (if (no-operands? exps) '() (cons (actual-value (first-operand exps) env) (list-of-arg-values (rest-operands exps) env)))) (define (list-of-delayed-args exps env) (if (no-operands? exps) '() (cons (delay-it (first-operand exps) env) (list-of-delayed-args (rest-operands exps) env)))) The source illustrates define (list-of-arg-values exps.

<details><summary>Brief (verbatim)</summary>

- (define (list-of-arg-values exps env) (if (no-operands? exps) '() (cons (actual-value (first-operand exps) env) (list-of-arg-values (rest-operands exps) env)))) (define (list-of-delayed-args exps env) (if (no-operands? exps) '() (cons (delay-it (first-operand exps) env) (list-of-delayed-args (rest-operands exps) env))))

</details>

<details><summary>Full source</summary>

(define ([[list-of-arg-values]] exps [[env]])

  (if ([[no-operands]]? exps)

      '()

      ([[cons]] ([[actual-value]] ([[first-operand]] exps) [[env]])

            ([[list-of-arg-values]] (rest-operands exps)

                                [[env]]))))
(define ([[list]]-of-delayed-args exps [[env]])

  (if ([[no-operands]]? exps)

      '()

      ([[cons]] ([[delay-it]] ([[first-operand]] exps) [[env]])

            ([[list]]-of-delayed-args (rest-operands exps)

                                  [[env]]))))

</details>

```scheme
(define (list-of-arg-values exps env)

  (if (no-operands? exps)

      '()

      (cons (actual-value (first-operand exps) env)

            (list-of-arg-values (rest-operands exps)

                                env))))
(define (list-of-delayed-args exps env)

  (if (no-operands? exps)

      '()

      (cons (delay-it (first-operand exps) env)

            (list-of-delayed-args (rest-operands exps)

                                  env))))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p15 -->

## 4.2.2 · The other place

> [!summary] Takeaway
> The other place we must change the evaluator is in the handling of if , where we must use actual-value instead of eval to get the value of the predicate expression before testing whether it is true or false:

**Key:** The other place we must change the evaluator is in the handling of if , where we must use actual-value instead of eval to get the value of the predicate expression before testing whether it is true or false: The source illustrates the other place.

<details><summary>Brief (verbatim)</summary>

- The other place we must change the evaluator is in the handling of if , where we must use actual-value instead of eval to get the value of the predicate expression before testing whether it is true or false:

</details>

<details><summary>Full source</summary>

The other place we must [[change]] the evaluator is in the handling of if , where we must [[use]] [[actual-value]] [[instead]]
of [[eval]] to [[get]] the value of the predicate expression
[[before]] testing whether it is true or false:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p16 -->

## 4.2.2 · define (eval-if exp

> [!summary] Takeaway
> (define (eval-if exp env) (if (true? (actual-value (if-predicate exp) env)) (eval (if-consequent exp) env) (eval (if-alternative exp) env)))

**Key:** (define (eval-if exp env) (if (true? (actual-value (if-predicate exp) env)) (eval (if-consequent exp) env) (eval (if-alternative exp) env))) The source illustrates define (eval-if exp.

<details><summary>Brief (verbatim)</summary>

- (define (eval-if exp env) (if (true? (actual-value (if-predicate exp) env)) (eval (if-consequent exp) env) (eval (if-alternative exp) env)))

</details>

<details><summary>Full source</summary>

(define ([[eval-if]] [[exp]] [[env]])

  (if (true? ([[actual-value]] ([[if-predicate]] [[exp]]) [[env]]))

      ([[eval]] ([[if-consequent]] [[exp]]) [[env]])

      ([[eval]] ([[if-alternative]] [[exp]]) [[env]])))

</details>

```scheme
(define (eval-if exp env)

  (if (true? (actual-value (if-predicate exp) env))

      (eval (if-consequent exp) env)

      (eval (if-alternative exp) env)))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p17 -->

## 4.2.2 · Finally, we must

> [!summary] Takeaway
> Finally, we must change the driver-loop procedure (section 4.1.4 ) to use actual-value instead of eval , so that if a delayed value is propagated back to the read-eval-print loop, it will be forced before being printed.

**Key:** Finally, we must change the driver-loop procedure (section 4.1.4 ) to use actual-value instead of eval , so that if a delayed value is propagated back to the read-eval-print loop, it will be forced before being printed. We also change the prompts to indicate that this is the lazy evaluator:

<details><summary>Brief (verbatim)</summary>

- Finally, we must change the driver-loop procedure (section 4.1.4 ) to use actual-value instead of eval , so that if a delayed value is propagated back to the read-eval-print loop, it will be forced before being printed.
- We also change the prompts to indicate that this is the lazy evaluator:

</details>

<details><summary>Full source</summary>

Finally, we must [[change]] the [[driver-loop]] procedure ([[section]] 4.1.4 ) to [[use]] [[actual-value]] [[instead]]
of [[eval]] , so that if a delayed value
is propagated back to the [[read-eval-print]] loop, it will be forced
[[before]] being printed.  We also [[change]] the prompts to indicate that
this is the [[lazy]] evaluator:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p18 -->

## 4.2.2 · define input-prompt ";;; L-Eval

> [!summary] Takeaway
> (define input-prompt ";;; L-Eval input:") (define output-prompt ";;; L-Eval value:") (define (driver-loop) (prompt-for-input input-prompt) (let ((input (read))) (let ((output (actual-value input the-global-environment))) (announce-output output-prompt) (user-print output))) (driver-loop))

**Key:** (define input-prompt ";;; L-Eval input:") (define output-prompt ";;; L-Eval value:") (define (driver-loop) (prompt-for-input input-prompt) (let ((input (read))) (let ((output (actual-value input the-global-environment))) (announce-output output-prompt) (user-print output))) (driver-loop)) The source illustrates define input-prompt ";;; l-eval.

<details><summary>Brief (verbatim)</summary>

- (define input-prompt ";;; L-Eval input:") (define output-prompt ";;; L-Eval value:") (define (driver-loop) (prompt-for-input input-prompt) (let ((input (read))) (let ((output (actual-value input the-global-environment))) (announce-output output-prompt) (user-print output))) (driver-loop))

</details>

<details><summary>Full source</summary>

(define input-prompt ";;; [[L-Eval]] input:")

(define output-prompt ";;; [[L-Eval]] value:")
(define ([[driver-loop]])

  (prompt-for-input input-prompt)

  ([[let]] ((input ([[read]])))

    ([[let]] ((output

           ([[actual-value]] input the-global-environment)))

      ([[announce-output]] output-prompt)

      (user-print output)))

  ([[driver-loop]]))

</details>

```scheme
(define input-prompt ";;; L-Eval input:")

(define output-prompt ";;; L-Eval value:")
(define (driver-loop)

  (prompt-for-input input-prompt)

  (let ((input (read)))

    (let ((output

           (actual-value input the-global-environment)))

      (announce-output output-prompt)

      (user-print output)))

  (driver-loop))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p19 -->

## 4.2.2 · With these changes

> [!summary] Takeaway
> With these changes made, we can start the evaluator and test it.

**Key:** With these changes made, we can start the evaluator and test it. The successful evaluation of the try expression discussed in section 4.2.1 indicates that the interpreter is performing lazy evaluation:

<details><summary>Brief (verbatim)</summary>

- With these changes made, we can start the evaluator and test it.
- The successful evaluation of the try expression discussed in section 4.2.1 indicates that the interpreter is performing lazy evaluation:

</details>

<details><summary>Full source</summary>

With these changes made, we can [[start]] the evaluator [[and]] [[test]] it.  The
[[successful]] [[evaluation]] of the [[try]] expression discussed in
[[section]] 4.2.1 indicates that the interpreter is
performing [[lazy]] [[evaluation]]:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p20 -->

## 4.2.2 · define the-global-environment (setup-environment

> [!summary] Takeaway
> (define the-global-environment (setup-environment)) (driver-loop) ;;; L-Eval input: (define (try a b) (if (= a 0) 1 b)) ;;; L-Eval value: ok ;;; L-Eval input: (try 0 (/ 1 0)) ;;; L-Eval value: 1

**Key:** (define the-global-environment (setup-environment)) (driver-loop) ;;; L-Eval input: (define (try a b) (if (= a 0) 1 b)) ;;; L-Eval value: ok ;;; L-Eval input: (try 0 (/ 1 0)) ;;; L-Eval value: 1 The source illustrates define the-global-environment (setup-environment.

<details><summary>Brief (verbatim)</summary>

- (define the-global-environment (setup-environment)) (driver-loop) ;;; L-Eval input: (define (try a b) (if (= a 0) 1 b)) ;;; L-Eval value: ok ;;; L-Eval input: (try 0 (/ 1 0)) ;;; L-Eval value: 1

</details>

<details><summary>Full source</summary>

(define the-global-environment ([[setup-environment]]))

([[driver-loop]])
;;; [[L-Eval]] input:

(define ([[try]] a b)

  (if (= a 0) 1 b))
;;; [[L-Eval]] value:
ok
;;; [[L-Eval]] input:

([[try]] 0 (/ 1 0))
;;; [[L-Eval]] value:
1

</details>

```scheme
(define the-global-environment (setup-environment))

(driver-loop)
;;; L-Eval input:

(define (try a b)

  (if (= a 0) 1 b))
;;; L-Eval value:
ok
;;; L-Eval input:

(try 0 (/ 1 0))
;;; L-Eval value:
1
```

<!-- uri: book://sicp/ch4/sec4.2.2/p21 -->

## 4.2.2 · Our evaluator must

> [!summary] Takeaway
> Our evaluator must arrange to create thunks when procedures are applied to arguments and to force these thunks later.

**Key:** Our evaluator must arrange to create thunks when procedures are applied to arguments and to force these thunks later. A thunk must package an expression together with the environment, so that the argument can be produced later.

<details><summary>Brief (verbatim)</summary>

- Our evaluator must arrange to create thunks when procedures are applied to arguments and to force these thunks later.
- A thunk must package an expression together with the environment, so that the argument can be produced later.

</details>

<details><summary>Full source</summary>

[[Our]] evaluator must arrange to create thunks when [[procedures]] [[are]]
applied to arguments [[and]] to force these thunks later.  A thunk must
package an expression together with the environment, so that the
[[argument]] can be produced later.
To force the thunk, we simply extract the expression [[and]] environment
from the thunk [[and]] [[evaluate]] the expression in the environment.
We [[use]] [[actual-value]] [[rather]] than [[eval]] so that in case the
value of the expression is itself a thunk, we will force that, [[and]] so
on, until we reach something that is not a thunk:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p22 -->

## 4.2.2 · define (force-it obj

> [!summary] Takeaway
> (define (force-it obj) (if (thunk? obj) (actual-value (thunk-exp obj) (thunk-env obj)) obj))

**Key:** (define (force-it obj) (if (thunk? obj) (actual-value (thunk-exp obj) (thunk-env obj)) obj)) The source illustrates define (force-it obj.

<details><summary>Brief (verbatim)</summary>

- (define (force-it obj) (if (thunk? obj) (actual-value (thunk-exp obj) (thunk-env obj)) obj))

</details>

<details><summary>Full source</summary>

(define ([[force-it]] obj)

  (if (thunk? obj)

      ([[actual-value]] (thunk-[[exp]] obj) (thunk-[[env]] obj))

      obj))

</details>

```scheme
(define (force-it obj)

  (if (thunk? obj)

      (actual-value (thunk-exp obj) (thunk-env obj))

      obj))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p23 -->

## 4.2.2 · One easy way

> [!summary] Takeaway
> One easy way to package an expression with an environment is to make a list containing the expression and the environment.

**Key:** One easy way to package an expression with an environment is to make a list containing the expression and the environment. Thus, we create a thunk as follows:

<details><summary>Brief (verbatim)</summary>

- One easy way to package an expression with an environment is to make a list containing the expression and the environment.
- Thus, we create a thunk as follows:

</details>

<details><summary>Full source</summary>

[[One]] easy way to package an expression with an environment is to [[make]] a
[[list]] containing the expression [[and]] the environment.
Thus, we create a thunk as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p24 -->

## 4.2.2 · define (delay-it exp

> [!summary] Takeaway
> (define (delay-it exp env) (list 'thunk exp env)) (define (thunk? obj) (tagged-list? obj 'thunk)) (define (thunk-exp thunk) (cadr thunk)) (define (thunk-env thunk) (caddr thunk))

**Key:** (define (delay-it exp env) (list 'thunk exp env)) (define (thunk? obj) (tagged-list? obj 'thunk)) (define (thunk-exp thunk) (cadr thunk)) (define (thunk-env thunk) (caddr thunk)) The source illustrates define (delay-it exp.

<details><summary>Brief (verbatim)</summary>

- (define (delay-it exp env) (list 'thunk exp env)) (define (thunk? obj) (tagged-list? obj 'thunk)) (define (thunk-exp thunk) (cadr thunk)) (define (thunk-env thunk) (caddr thunk))

</details>

<details><summary>Full source</summary>

(define ([[delay-it]] [[exp]] [[env]])

  ([[list]] 'thunk [[exp]] [[env]]))


(define (thunk? obj)

  ([[tagged-list]]? obj 'thunk))


(define (thunk-[[exp]] thunk) (cadr thunk))


(define (thunk-[[env]] thunk) (caddr thunk))

</details>

```scheme
(define (delay-it exp env)

  (list 'thunk exp env))


(define (thunk? obj)

  (tagged-list? obj 'thunk))


(define (thunk-exp thunk) (cadr thunk))


(define (thunk-env thunk) (caddr thunk))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p25 -->

## 4.2.2 · Actually, what we

> [!summary] Takeaway
> Actually, what we want for our interpreter is not quite this, but rather thunks that have been memoized.

**Key:** Actually, what we want for our interpreter is not quite this, but rather thunks that have been memoized. When a thunk is forced, we will turn it into an evaluated thunk by replacing the stored expression with its value and changing the thunk tag so that it can be recognized as already evaluated.

<details><summary>Brief (verbatim)</summary>

- Actually, what we want for our interpreter is not quite this, but rather thunks that have been memoized.
- When a thunk is forced, we will turn it into an evaluated thunk by replacing the stored expression with its value and changing the thunk tag so that it can be recognized as already evaluated.

</details>

<details><summary>Full source</summary>

[[Actually]], what we want for [[our]] interpreter is not quite this, [[but]]
[[rather]] thunks that have been memoized.
When a thunk is forced, we will turn it into an evaluated thunk
by replacing the stored expression with [[its]] value [[and]]
changing the thunk tag so that it can be recognized as
[[already]] evaluated. 37

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p26 -->

## 4.2.2 · define (evaluated-thunk? obj

> [!summary] Takeaway
> (define (evaluated-thunk? obj) (tagged-list? obj 'evaluated-thunk)) (define (thunk-value evaluated-thunk) (cadr evaluated-thunk)) (define (force-it obj) (cond ((thunk? obj) (let ((result (actual-value (thunk-exp obj) (thunk-env obj)))) (set-car! obj 'evaluated-thunk) (set-car! (cdr obj) result) ; replace exp with its value (set-cdr! (cdr obj) '()) ; forget unneeded env result)) ((evaluated-thunk? obj) (thunk-value obj)) (else obj)))

**Key:** (define (evaluated-thunk? obj) (tagged-list? obj 'evaluated-thunk)) (define (thunk-value evaluated-thunk) (cadr evaluated-thunk)) (define (force-it obj) (cond ((thunk? obj) (let ((result (actual-value (thunk-exp obj) (thunk-env obj)))) (set-car! obj 'evaluated-thunk) (set-car! (cdr obj) result) ; replace exp with its value (set-cdr! (cdr obj) '()) ; forget unneeded env result)) ((evaluated-thunk? obj) (thunk-value obj)) (else obj))) The source illustrates define (evaluated-thunk? obj.

<details><summary>Brief (verbatim)</summary>

- (define (evaluated-thunk? obj) (tagged-list? obj 'evaluated-thunk)) (define (thunk-value evaluated-thunk) (cadr evaluated-thunk)) (define (force-it obj) (cond ((thunk? obj) (let ((result (actual-value (thunk-exp obj) (thunk-env obj)))) (set-car! obj 'evaluated-thunk) (set-car! (cdr obj) result) ; replace exp with its value (set-cdr! (cdr obj) '()) ; forget unneeded env result)) ((evaluated-thunk? obj) (thunk-value obj)) (else obj)))

</details>

<details><summary>Full source</summary>

(define ([[evaluated-thunk]]? obj)

  ([[tagged-list]]? obj '[[evaluated-thunk]]))


(define (thunk-value [[evaluated-thunk]]) (cadr [[evaluated-thunk]]))
(define ([[force-it]] obj)

  (cond ((thunk? obj)

         ([[let]] ((result ([[actual-value]]

                        (thunk-[[exp]] obj)

                        (thunk-[[env]] obj))))

           ([[set-car]]! obj '[[evaluated-thunk]])

           ([[set-car]]! (cdr obj) result)  ; replace [[exp]] with [[its]] value

           ([[set-cdr]]! (cdr obj) '())     ; forget unneeded [[env]]

           result))

        (([[evaluated-thunk]]? obj)

         (thunk-value obj))

        ([[else]] obj)))

</details>

```scheme
(define (evaluated-thunk? obj)

  (tagged-list? obj 'evaluated-thunk))


(define (thunk-value evaluated-thunk) (cadr evaluated-thunk))
(define (force-it obj)

  (cond ((thunk? obj)

         (let ((result (actual-value

                        (thunk-exp obj)

                        (thunk-env obj))))

           (set-car! obj 'evaluated-thunk)

           (set-car! (cdr obj) result)  ; replace exp with its value

           (set-cdr! (cdr obj) '())     ; forget unneeded env

           result))

        ((evaluated-thunk? obj)

         (thunk-value obj))

        (else obj)))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p27 -->

## 4.2.2 · Notice that the

> [!summary] Takeaway
> Notice that the same delay-it procedure works both with and without memoization.

**Key:** Notice that the same delay-it procedure works both with and without memoization. The source illustrates notice that the.

<details><summary>Brief (verbatim)</summary>

- Notice that the same delay-it procedure works both with and without memoization.

</details>

<details><summary>Full source</summary>

Notice that the same [[delay-it]] procedure works [[both]] with [[and]]
without [[memoization]].

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p28 -->

## 4.2.2 · Exercise 4.27

> [!summary] Takeaway
> Exercise 4.27.

**Key:** Exercise 4.27. Suppose we type in the following definitions to the lazy evaluator:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.27.
- Suppose we type in the following definitions to the lazy evaluator:

</details>

<details><summary>Full source</summary>

Exercise 4.27. [[Suppose]] we [[type]] in the following [[definitions]] to the [[lazy]] evaluator:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p29 -->

## 4.2.2 · define count 0

> [!summary] Takeaway
> (define count 0) (define (id x) (set! count (+ count 1)) x)

**Key:** (define count 0) (define (id x) (set! count (+ count 1)) x) The source illustrates define count 0.

<details><summary>Brief (verbatim)</summary>

- (define count 0) (define (id x) (set! count (+ count 1)) x)

</details>

<details><summary>Full source</summary>

(define count 0)

(define (id x)

  (set! count (+ count 1))

  x)

</details>

```scheme
(define count 0)

(define (id x)

  (set! count (+ count 1))

  x)
```

<!-- uri: book://sicp/ch4/sec4.2.2/p30 -->

## 4.2.2 · Give the missing

> [!summary] Takeaway
> Give the missing values in the following sequence of interactions, and explain your answers.

**Key:** Give the missing values in the following sequence of interactions, and explain your answers. 38

<details><summary>Brief (verbatim)</summary>

- Give the missing values in the following sequence of interactions, and explain your answers.
- 38

</details>

<details><summary>Full source</summary>

[[Give]] the missing values in the following sequence of
interactions, [[and]] [[explain]] [[your]] answers. 38

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p31 -->

## 4.2.2 · define w (id

> [!summary] Takeaway
> (define w (id (id 10))) ;;; L-Eval input: count ;;; L-Eval value: <response> ;;; L-Eval input: w ;;; L-Eval value: <response> ;;; L-Eval input: count ;;; L-Eval value: <response>

**Key:** (define w (id (id 10))) ;;; L-Eval input: count ;;; L-Eval value: <response> ;;; L-Eval input: w ;;; L-Eval value: <response> ;;; L-Eval input: count ;;; L-Eval value: <response> The source illustrates define w (id.

<details><summary>Brief (verbatim)</summary>

- (define w (id (id 10))) ;;; L-Eval input: count ;;; L-Eval value: <response> ;;; L-Eval input: w ;;; L-Eval value: <response> ;;; L-Eval input: count ;;; L-Eval value: <response>

</details>

<details><summary>Full source</summary>

(define w (id (id 10)))
;;; [[L-Eval]] input:

count
;;; [[L-Eval]] value:

<response>
;;; [[L-Eval]] input:

w
;;; [[L-Eval]] value:

<response>
;;; [[L-Eval]] input:

count
;;; [[L-Eval]] value:

<response>

</details>

```scheme
(define w (id (id 10)))
;;; L-Eval input:

count
;;; L-Eval value:

<response>
;;; L-Eval input:

w
;;; L-Eval value:

<response>
;;; L-Eval input:

count
;;; L-Eval value:

<response>
```

<!-- uri: book://sicp/ch4/sec4.2.2/p32 -->

## 4.2.2 · Exercise 4.28

> [!summary] Takeaway
> Exercise 4.28.

**Key:** Exercise 4.28. Eval uses actual-value rather than eval to evaluate the operator before passing it to apply , in order to force the value of the operator.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.28.
- Eval uses actual-value rather than eval to evaluate the operator before passing it to apply , in order to force the value of the operator.

</details>

<details><summary>Full source</summary>

Exercise 4.28. [[Eval]] uses [[actual-value]] [[rather]] than [[eval]] to [[evaluate]] the operator [[before]] passing it to [[apply]] ,
in order to force the value of the operator.
[[Give]] an example that demonstrates the need for this forcing.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p33 -->

## 4.2.2 · Exercise 4.29

> [!summary] Takeaway
> Exercise 4.29.

**Key:** Exercise 4.29. Exhibit a program that you would expect to run much more slowly without memoization than with memoization.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.29.
- Exhibit a program that you would expect to run much more slowly without memoization than with memoization.

</details>

<details><summary>Full source</summary>

Exercise 4.29. Exhibit a program that [[you]] would expect to [[run]] much more slowly
without [[memoization]] than with [[memoization]].  Also, consider the
following interaction, where the id procedure is defined as in
exercise 4.27 [[and]] count starts at 0:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p34 -->

## 4.2.2 · define (square x

> [!summary] Takeaway
> (define (square x) (* x x)) ;;; L-Eval input: (square (id 10)) ;;; L-Eval value: <response> ;;; L-Eval input: count ;;; L-Eval value: <response>

**Key:** (define (square x) (* x x)) ;;; L-Eval input: (square (id 10)) ;;; L-Eval value: <response> ;;; L-Eval input: count ;;; L-Eval value: <response> The source illustrates define (square x.

<details><summary>Brief (verbatim)</summary>

- (define (square x) (* x x)) ;;; L-Eval input: (square (id 10)) ;;; L-Eval value: <response> ;;; L-Eval input: count ;;; L-Eval value: <response>

</details>

<details><summary>Full source</summary>

(define (square x)

  (* x x))
;;; [[L-Eval]] input:

(square (id 10))
;;; [[L-Eval]] value:

<response>
;;; [[L-Eval]] input:

count
;;; [[L-Eval]] value:

<response>

</details>

```scheme
(define (square x)

  (* x x))
;;; L-Eval input:

(square (id 10))
;;; L-Eval value:

<response>
;;; L-Eval input:

count
;;; L-Eval value:

<response>
```

<!-- uri: book://sicp/ch4/sec4.2.2/p35 -->

## 4.2.2 · Give the responses

> [!summary] Takeaway
> Give the responses both when the evaluator memoizes and when it does not.

**Key:** Give the responses both when the evaluator memoizes and when it does not. The source illustrates give the responses.

<details><summary>Brief (verbatim)</summary>

- Give the responses both when the evaluator memoizes and when it does not.

</details>

<details><summary>Full source</summary>

[[Give]] the responses [[both]] when the evaluator memoizes [[and]] when it [[does]] not.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p36 -->

## 4.2.2 · Exercise 4.30

> [!summary] Takeaway
> Exercise 4.30.

**Key:** Exercise 4.30. Cy D.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.30.
- Cy D.

</details>

<details><summary>Full source</summary>

Exercise 4.30. Cy D. Fect, a reformed C programmer, is worried that some side effects
may never take place, because the [[lazy]] evaluator doesn't force the
expressions in a sequence.
[[Since]] the value of an expression in a sequence other than the last [[one]]
is not used (the expression is there only for [[its]] effect, such as
assigning to a variable or printing), there can be no [[subsequent]] [[use]]
of this value (e.g., as an [[argument]] to a primitive procedure) that
will cause it to be forced.  Cy thus thinks that when evaluating
[[sequences]], we must force all expressions in the sequence except the
final [[one]].  He proposes to [[modify]] [[eval-sequence]] from
[[section]] 4.1.1 to [[use]] [[actual-value]] [[rather]]
than [[eval]] :

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p37 -->

## 4.2.2 · define (eval-sequence exps

> [!summary] Takeaway
> (define (eval-sequence exps env) (cond ((last-exp? exps) (eval (first-exp exps) env)) (else (actual-value (first-exp exps) env) (eval-sequence (rest-exps exps) env))))

**Key:** (define (eval-sequence exps env) (cond ((last-exp? exps) (eval (first-exp exps) env)) (else (actual-value (first-exp exps) env) (eval-sequence (rest-exps exps) env)))) The source illustrates define (eval-sequence exps.

<details><summary>Brief (verbatim)</summary>

- (define (eval-sequence exps env) (cond ((last-exp? exps) (eval (first-exp exps) env)) (else (actual-value (first-exp exps) env) (eval-sequence (rest-exps exps) env))))

</details>

<details><summary>Full source</summary>

(define ([[eval-sequence]] exps [[env]])

  (cond (([[last-exp]]? exps) ([[eval]] ([[first-exp]] exps) [[env]]))

        ([[else]] ([[actual-value]] ([[first-exp]] exps) [[env]])

              ([[eval-sequence]] (rest-exps exps) [[env]]))))

</details>

```scheme
(define (eval-sequence exps env)

  (cond ((last-exp? exps) (eval (first-exp exps) env))

        (else (actual-value (first-exp exps) env)

              (eval-sequence (rest-exps exps) env))))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p38 -->

## 4.2.2 · Ben Bitdiddle thinks

> [!summary] Takeaway
> Ben Bitdiddle thinks Cy is wrong.

**Key:** Ben Bitdiddle thinks Cy is wrong. He shows Cy the for-each procedure described in exercise 2.23 , which gives an important example of a sequence with side effects:

<details><summary>Brief (verbatim)</summary>

- Ben Bitdiddle thinks Cy is wrong.
- He shows Cy the for-each procedure described in exercise 2.23 , which gives an important example of a sequence with side effects:

</details>

<details><summary>Full source</summary>

a. [[Ben Bitdiddle]] thinks Cy is wrong.
He shows Cy the [[for-each]] procedure described in
exercise 2.23 , which gives an important example of
a sequence with side effects:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p39 -->

## 4.2.2 · define (for-each proc

> [!summary] Takeaway
> (define (for-each proc items) (if (null? items) 'done (begin (proc (car items)) (for-each proc (cdr items)))))

**Key:** (define (for-each proc items) (if (null? items) 'done (begin (proc (car items)) (for-each proc (cdr items))))) The source illustrates define (for-each proc.

<details><summary>Brief (verbatim)</summary>

- (define (for-each proc items) (if (null? items) 'done (begin (proc (car items)) (for-each proc (cdr items)))))

</details>

<details><summary>Full source</summary>

(define ([[for-each]] proc items)

  (if (null? items)

      'done

      ([[begin]] (proc (car items))

             ([[for-each]] proc (cdr items)))))

</details>

```scheme
(define (for-each proc items)

  (if (null? items)

      'done

      (begin (proc (car items))

             (for-each proc (cdr items)))))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p40 -->

## 4.2.2 · He claims that

> [!summary] Takeaway
> He claims that the evaluator in the text (with the original eval-sequence ) handles this correctly:

**Key:** He claims that the evaluator in the text (with the original eval-sequence ) handles this correctly: The source illustrates he claims that.

<details><summary>Brief (verbatim)</summary>

- He claims that the evaluator in the text (with the original eval-sequence ) handles this correctly:

</details>

<details><summary>Full source</summary>

He claims that the evaluator in the text (with the original [[eval-sequence]] ) handles this correctly:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p41 -->

## 4.2.2 · L-Eval input: (for-each

> [!summary] Takeaway
> ;;; L-Eval input: (for-each (lambda (x) (newline) (display x)) (list 57 321 88)) 57 321 88 ;;; L-Eval value: done

**Key:** ;;; L-Eval input: (for-each (lambda (x) (newline) (display x)) (list 57 321 88)) 57 321 88 ;;; L-Eval value: done The source illustrates l-eval input: (for-each.

<details><summary>Brief (verbatim)</summary>

- ;;; L-Eval input: (for-each (lambda (x) (newline) (display x)) (list 57 321 88)) 57 321 88 ;;; L-Eval value: done

</details>

<details><summary>Full source</summary>

;;; [[L-Eval]] input: ([[for-each]] (lambda (x) (newline) (display x)) ([[list]] 57 321 88)) 57 321 88 ;;; [[L-Eval]] value: done

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p42 -->

## 4.2.2 · Explain why Ben

> [!summary] Takeaway
> Explain why Ben is right about the behavior of for-each .

**Key:** Explain why Ben is right about the behavior of for-each . The source illustrates explain why ben.

<details><summary>Brief (verbatim)</summary>

- Explain why Ben is right about the behavior of for-each .

</details>

<details><summary>Full source</summary>

[[Explain]] [[why]] [[Ben]] is right about the behavior of [[for-each]] .

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p43 -->

## 4.2.2 · Cy agrees that

> [!summary] Takeaway
> Cy agrees that Ben is right about the for-each example, but says that that's not the kind of program he was thinking about when he proposed his change to eval-sequence .

**Key:** Cy agrees that Ben is right about the for-each example, but says that that's not the kind of program he was thinking about when he proposed his change to eval-sequence . He defines the following two procedures in the lazy evaluator:

<details><summary>Brief (verbatim)</summary>

- Cy agrees that Ben is right about the for-each example, but says that that's not the kind of program he was thinking about when he proposed his change to eval-sequence .
- He defines the following two procedures in the lazy evaluator:

</details>

<details><summary>Full source</summary>

b. Cy agrees that [[Ben]] is right about the [[for-each]] example,
[[but]] says that that's not the kind of program he was thinking about
when he proposed [[his]] [[change]] to [[eval-sequence]] .
He defines the following [[two]] [[procedures]] in the [[lazy]] evaluator:

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p44 -->

## 4.2.2 · define (p1 x

> [!summary] Takeaway
> (define (p1 x) (set! x (cons x '(2))) x) (define (p2 x) (define (p e) e x) (p (set! x (cons x '(2)))))

**Key:** (define (p1 x) (set! x (cons x '(2))) x) (define (p2 x) (define (p e) e x) (p (set! x (cons x '(2))))) The source illustrates define (p1 x.

<details><summary>Brief (verbatim)</summary>

- (define (p1 x) (set! x (cons x '(2))) x) (define (p2 x) (define (p e) e x) (p (set! x (cons x '(2)))))

</details>

<details><summary>Full source</summary>

(define (p1 x)

  (set! x ([[cons]] x '(2)))

  x)


(define (p2 x)

  (define (p e)

    e

    x)

  (p (set! x ([[cons]] x '(2)))))

</details>

```scheme
(define (p1 x)

  (set! x (cons x '(2)))

  x)


(define (p2 x)

  (define (p e)

    e

    x)

  (p (set! x (cons x '(2)))))
```

<!-- uri: book://sicp/ch4/sec4.2.2/p45 -->

## 4.2.2 · What are the

> [!summary] Takeaway
> What are the values of (p1 1) and (p2 1) with the original eval-sequence ?

**Key:** What are the values of (p1 1) and (p2 1) with the original eval-sequence ? What would the values be with Cy's proposed change to eval-sequence ?

<details><summary>Brief (verbatim)</summary>

- What are the values of (p1 1) and (p2 1) with the original eval-sequence ?
- What would the values be with Cy's proposed change to eval-sequence ?

</details>

<details><summary>Full source</summary>

What [[are]] the values of (p1 1) [[and]] (p2 1) with the
original [[eval-sequence]] ?
What would the values be with Cy's proposed [[change]] to [[eval-sequence]] ?

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p46 -->

## 4.2.2 · Cy also points

> [!summary] Takeaway
> Cy also points out that changing eval-sequence as he proposes does not affect the behavior of the example in part a.

**Key:** Cy also points out that changing eval-sequence as he proposes does not affect the behavior of the example in part a. Explain why this is true.

<details><summary>Brief (verbatim)</summary>

- Cy also points out that changing eval-sequence as he proposes does not affect the behavior of the example in part a.
- Explain why this is true.

</details>

<details><summary>Full source</summary>

c. Cy also points out that changing [[eval-sequence]] as he proposes
[[does]] not affect the behavior of the example in [[part]] a.
[[Explain]] [[why]] this is true.

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p47 -->

## 4.2.2 · How do you

> [!summary] Takeaway
> How do you think sequences ought to be treated in the lazy evaluator?

**Key:** How do you think sequences ought to be treated in the lazy evaluator? Do you like Cy's approach, the approach in the text, or some other approach?

<details><summary>Brief (verbatim)</summary>

- How do you think sequences ought to be treated in the lazy evaluator?
- Do you like Cy's approach, the approach in the text, or some other approach?

</details>

<details><summary>Full source</summary>

d. [[How]] do [[you]] [[think]] [[sequences]] ought to be treated in the [[lazy]] evaluator?
Do [[you]] [[like]] Cy's approach, the approach in the text, or some other approach?

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p48 -->

## 4.2.2 · Exercise 4.31

> [!summary] Takeaway
> Exercise 4.31.

**Key:** Exercise 4.31. The approach taken in this section is somewhat unpleasant, because it makes an incompatible change to Scheme.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.31.
- The approach taken in this section is somewhat unpleasant, because it makes an incompatible change to Scheme.

</details>

<details><summary>Full source</summary>

Exercise 4.31. The approach taken in this [[section]] is somewhat unpleasant, because it
makes an incompatible [[change]] to [[Scheme]].  It might be nicer to
[[implement]] [[lazy]] [[evaluation]] as an [[upward-compatible]] extension ,
that is, so that ordinary [[Scheme]] [[programs]] will work as [[before]].  We can
do this by extending the syntax of procedure declarations to [[let]] the user
control whether or not arguments [[are]] to be delayed.  While we're at
it, we may as well also [[give]] the user the choice between [[delaying]] with
[[and]] without [[memoization]].  For example, the definition

</details>

<!-- uri: book://sicp/ch4/sec4.2.2/p49 -->

## 4.2.2 · define (f a

> [!summary] Takeaway
> (define (f a (b lazy) c (d lazy-memo)) ...)

**Key:** (define (f a (b lazy) c (d lazy-memo)) ...) The source illustrates define (f a.

<details><summary>Brief (verbatim)</summary>

- (define (f a (b lazy) c (d lazy-memo)) ...)

</details>

<details><summary>Full source</summary>

(define (f a (b [[lazy]]) c (d [[lazy-memo]]))

  ...)

</details>

```scheme
(define (f a (b lazy) c (d lazy-memo))

  ...)
```

<!-- uri: book://sicp/ch4/sec4.2.2/p50 -->

## 4.2.2 · would define f

> [!summary] Takeaway
> would define f to be a procedure of four arguments, where the first and third arguments are evaluated when the procedure is called, the second argument is delayed, and the fourth argument is both delayed and memoized.

**Key:** would define f to be a procedure of four arguments, where the first and third arguments are evaluated when the procedure is called, the second argument is delayed, and the fourth argument is both delayed and memoized. Thus, ordinary procedure definitions will produce the same behavior as ordinary Scheme, while adding the lazy-memo declaration to each parameter of every compound procedure will produce the behavior of the lazy evaluator defined in this section.

<details><summary>Brief (verbatim)</summary>

- would define f to be a procedure of four arguments, where the first and third arguments are evaluated when the procedure is called, the second argument is delayed, and the fourth argument is both delayed and memoized.
- Thus, ordinary procedure definitions will produce the same behavior as ordinary Scheme, while adding the lazy-memo declaration to each parameter of every compound procedure will produce the behavior of the lazy evaluator defined in this section.

</details>

<details><summary>Full source</summary>

would define f to be a procedure of four arguments, where the
first [[and]] third arguments [[are]] evaluated when the procedure is called,
the second [[argument]] is delayed, [[and]] the fourth [[argument]] is [[both]]
delayed [[and]] memoized.  Thus, ordinary procedure [[definitions]] will
[[produce]] the same behavior as ordinary [[Scheme]], while adding the [[lazy-memo]] declaration to each parameter of every [[compound]] procedure
will [[produce]] the behavior of the [[lazy]] evaluator defined in this
[[section]]. [[Design]] [[and]] [[implement]] the changes required to [[produce]] such an
extension to [[Scheme]].  [[You]] will have to [[implement]] new syntax [[procedures]]
to handle the new syntax for define .  [[You]] must also arrange for [[eval]] or [[apply]] to [[determine]] when arguments [[are]] to be delayed, [[and]] to
force or [[delay]] arguments [[accordingly]], [[and]] [[you]] must arrange for forcing
to memoize or not, as appropriate.

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p1 -->

## 4.2.3 · In section 3

> [!summary] Takeaway
> In section 3.5.1 , we showed how to implement streams as delayed lists.

**Key:** In section 3.5.1 , we showed how to implement streams as delayed lists. We introduced special forms delay and cons-stream , which allowed us to construct a “promise” to compute the cdr of a stream, without actually fulfilling that promise until later.

<details><summary>Brief (verbatim)</summary>

- In section 3.5.1 , we showed how to implement streams as delayed lists.
- We introduced special forms delay and cons-stream , which allowed us to construct a “promise” to compute the cdr of a stream, without actually fulfilling that promise until later.

</details>

<details><summary>Full source</summary>

In [[section]] 3.5.1 , we showed [[how]] to [[implement]] [[streams]]
as delayed lists.  We introduced special forms [[delay]] [[and]] [[cons-stream]] , which allowed us to construct a “promise” to [[compute]]
the cdr of a [[stream]], without [[actually]] fulfilling that promise
until later.  We could [[use]] this general technique of introducing
special forms whenever we need more control over the [[evaluation]] process,
[[but]] this is awkward.  For [[one]] thing, a special form is not a
[[first-class]] object [[like]] a procedure, so we cannot [[use]] it together with
[[higher-order]] [[procedures]]. 39 [[Additionally]],
we were forced to create [[streams]] as a new kind of [[data]] object
similar [[but]] not identical to lists, [[and]] this required us to
reimplement many ordinary [[list]] operations ( [[map]] , append , [[and]]
so on) for [[use]] with [[streams]].

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p2 -->

## 4.2.3 · With lazy evaluation

> [!summary] Takeaway
> With lazy evaluation, streams and lists can be identical, so there is no need for special forms or for separate list and stream operations.

**Key:** With lazy evaluation, streams and lists can be identical, so there is no need for special forms or for separate list and stream operations. All we need to do is to arrange matters so that cons is non-strict.

<details><summary>Brief (verbatim)</summary>

- With lazy evaluation, streams and lists can be identical, so there is no need for special forms or for separate list and stream operations.
- All we need to do is to arrange matters so that cons is non-strict.

</details>

<details><summary>Full source</summary>

With [[lazy]] [[evaluation]], [[streams]] [[and]] lists can be identical, so there is
no need for special forms or for separate [[list]] [[and]] [[stream]] operations.
All we need to do is to arrange matters so that [[cons]] is
[[non-strict]].  [[One]] way to accomplish this is to [[extend]] the [[lazy]]
evaluator to allow for [[non-strict]] primitives, [[and]] to [[implement]] [[cons]] as [[one]] of these.  An easier way is to [[recall]]
([[section]] 2.1.3 ) that there is no fundamental need to
[[implement]] [[cons]] as a primitive at all.  [[Instead]], we can represent [[pairs]] as [[procedures]]: 40

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p3 -->

## 4.2.3 · define (cons x

> [!summary] Takeaway
> (define (cons x y) (lambda (m) (m x y))) (define (car z) (z (lambda (p q) p))) (define (cdr z) (z (lambda (p q) q)))

**Key:** (define (cons x y) (lambda (m) (m x y))) (define (car z) (z (lambda (p q) p))) (define (cdr z) (z (lambda (p q) q))) The source illustrates define (cons x.

<details><summary>Brief (verbatim)</summary>

- (define (cons x y) (lambda (m) (m x y))) (define (car z) (z (lambda (p q) p))) (define (cdr z) (z (lambda (p q) q)))

</details>

<details><summary>Full source</summary>

(define ([[cons]] x y)

  (lambda (m) (m x y)))
(define (car z)

  (z (lambda (p q) p)))
(define (cdr z)

  (z (lambda (p q) q)))

</details>

```scheme
(define (cons x y)

  (lambda (m) (m x y)))
(define (car z)

  (z (lambda (p q) p)))
(define (cdr z)

  (z (lambda (p q) q)))
```

<!-- uri: book://sicp/ch4/sec4.2.3/p4 -->

## 4.2.3 · In terms of

> [!summary] Takeaway
> In terms of these basic operations, the standard definitions of the list operations will work with infinite lists (streams) as well as finite ones, and the stream operations can be implemented as list operations.

**Key:** In terms of these basic operations, the standard definitions of the list operations will work with infinite lists (streams) as well as finite ones, and the stream operations can be implemented as list operations. Here are some examples:

<details><summary>Brief (verbatim)</summary>

- In terms of these basic operations, the standard definitions of the list operations will work with infinite lists (streams) as well as finite ones, and the stream operations can be implemented as list operations.
- Here are some examples:

</details>

<details><summary>Full source</summary>

In [[terms]] of these basic operations, the standard [[definitions]] of the
[[list]] operations will work with infinite lists ([[streams]]) as well as
finite ones, [[and]] the [[stream]] operations can be implemented as [[list]] operations.
[[Here]] [[are]] some examples:

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p5 -->

## 4.2.3 · define (list-ref items

> [!summary] Takeaway
> (define (list-ref items n) (if (= n 0) (car items) (list-ref (cdr items) (- n 1)))) (define (map proc items) (if (null? items) '() (cons (proc (car items)) (map proc (cdr items))))) (define (scale-list items factor) (map (lambda (x) (* x factor)) items)) (define (add-lists list1 list2) (cond ((null? list1) list2) ((null? list2) list1) (else (cons (+ (car list1) (car list2)) (add-lists (cdr list1) (cdr list2)))))) (define ones (cons 1 ones)) (define integers (cons 1 (add-lists ones integers))) ;;; L-Eval input: (list-ref integers 17) ;;; L-Eval value: 18

**Key:** (define (list-ref items n) (if (= n 0) (car items) (list-ref (cdr items) (- n 1)))) (define (map proc items) (if (null? items) '() (cons (proc (car items)) (map proc (cdr items))))) (define (scale-list items factor) (map (lambda (x) (* x factor)) items)) (define (add-lists list1 list2) (cond ((null? list1) list2) ((null? list2) list1) (else (cons (+ (car list1) (car list2)) (add-lists (cdr list1) (cdr list2)))))) (define ones (cons 1 ones)) (define integers (cons 1 (add-lists ones integers))) ;;; L-Eval input: (list-ref integers 17) ;;; L-Eval value: 18 The source illustrates define (list-ref items.

<details><summary>Brief (verbatim)</summary>

- (define (list-ref items n) (if (= n 0) (car items) (list-ref (cdr items) (- n 1)))) (define (map proc items) (if (null? items) '() (cons (proc (car items)) (map proc (cdr items))))) (define (scale-list items factor) (map (lambda (x) (* x factor)) items)) (define (add-lists list1 list2) (cond ((null? list1) list2) ((null? list2) list1) (else (cons (+ (car list1) (car list2)) (add-lists (cdr list1) (cdr list2)))))) (define ones (cons 1 ones)) (define integers (cons 1 (add-lists ones integers))) ;;; L-Eval input: (list-ref integers 17) ;;; L-Eval value: 18

</details>

<details><summary>Full source</summary>

(define ([[list-ref]] items n)

  (if (= n 0)

      (car items)

      ([[list-ref]] (cdr items) (- n 1))))
(define ([[map]] proc items)

  (if (null? items)

      '()

      ([[cons]] (proc (car items))

            ([[map]] proc (cdr items)))))
(define (scale-[[list]] items factor)

  ([[map]] (lambda (x) (* x factor))

       items))
(define ([[add-lists]] list1 list2)

  (cond ((null? list1) list2)

        ((null? list2) list1)

        ([[else]] ([[cons]] (+ (car list1) (car list2))

                    ([[add-lists]] (cdr list1) (cdr list2))))))
(define ones ([[cons]] 1 ones))
(define integers ([[cons]] 1 ([[add-lists]] ones integers)))
;;; [[L-Eval]] input:

([[list-ref]] integers 17)
;;; [[L-Eval]] value:
18

</details>

```scheme
(define (list-ref items n)

  (if (= n 0)

      (car items)

      (list-ref (cdr items) (- n 1))))
(define (map proc items)

  (if (null? items)

      '()

      (cons (proc (car items))

            (map proc (cdr items)))))
(define (scale-list items factor)

  (map (lambda (x) (* x factor))

       items))
(define (add-lists list1 list2)

  (cond ((null? list1) list2)

        ((null? list2) list1)

        (else (cons (+ (car list1) (car list2))

                    (add-lists (cdr list1) (cdr list2))))))
(define ones (cons 1 ones))
(define integers (cons 1 (add-lists ones integers)))
;;; L-Eval input:

(list-ref integers 17)
;;; L-Eval value:
18
```

<!-- uri: book://sicp/ch4/sec4.2.3/p6 -->

## 4.2.3 · Note that these

> [!summary] Takeaway
> Note that these lazy lists are even lazier than the streams of chapter 3: The car of the list, as well as the cdr , is delayed.

**Key:** Note that these lazy lists are even lazier than the streams of chapter 3: The car of the list, as well as the cdr , is delayed. 41 In fact, even accessing the car or cdr of a lazy pair need not force the value of a list element.

<details><summary>Brief (verbatim)</summary>

- Note that these lazy lists are even lazier than the streams of chapter 3: The car of the list, as well as the cdr , is delayed.
- 41 In fact, even accessing the car or cdr of a lazy pair need not force the value of a list element.

</details>

<details><summary>Full source</summary>

[[Note]] that these [[lazy]] lists [[are]] [[even]] lazier than the [[streams]] of
chapter 3:  The car of the [[list]], as well as the cdr , is
delayed. 41 In fact, [[even]] accessing the car or cdr of a [[lazy]]
pair need not force the value of a [[list]] element.  The value will be
forced only when it is really needed – e.g., for [[use]] as the
[[argument]] of a primitive, or to be printed as an answer.

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p7 -->

## 4.2.3 · Lazy pairs also

> [!summary] Takeaway
> Lazy pairs also help with the problem that arose with streams in section 3.5.4 , where we found that formulating stream models of systems with loops may require us to sprinkle our programs with explicit delay operations, beyond the ones supplied by cons-stream .

**Key:** Lazy pairs also help with the problem that arose with streams in section 3.5.4 , where we found that formulating stream models of systems with loops may require us to sprinkle our programs with explicit delay operations, beyond the ones supplied by cons-stream . With lazy evaluation, all arguments to procedures are delayed uniformly.

<details><summary>Brief (verbatim)</summary>

- Lazy pairs also help with the problem that arose with streams in section 3.5.4 , where we found that formulating stream models of systems with loops may require us to sprinkle our programs with explicit delay operations, beyond the ones supplied by cons-stream .
- With lazy evaluation, all arguments to procedures are delayed uniformly.

</details>

<details><summary>Full source</summary>

[[Lazy]] [[pairs]] also [[help]] with the problem that arose with [[streams]] in
[[section]] 3.5.4 , where we found that
formulating [[stream]] models of systems with loops may require us to
sprinkle [[our]] [[programs]] with [[explicit]] [[delay]] operations, [[beyond]] the
ones supplied by [[cons-stream]] .  With [[lazy]] [[evaluation]], all
arguments to [[procedures]] [[are]] delayed uniformly.  For instance, we can
[[implement]] [[procedures]] to integrate lists [[and]] solve differential
equations as we originally intended in
[[section]] 3.5.4 :

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p8 -->

## 4.2.3 · define (integral integrand

> [!summary] Takeaway
> (define (integral integrand initial-value dt) (define int (cons initial-value (add-lists (scale-list integrand dt) int))) int) (define (solve f y0 dt) (define y (integral dy y0 dt)) (define dy (map f y)) y) ;;; L-Eval input: (list-ref (solve (lambda (x) x) 1 0.001) 1000) ;;; L-Eval value: 2.716924

**Key:** (define (integral integrand initial-value dt) (define int (cons initial-value (add-lists (scale-list integrand dt) int))) int) (define (solve f y0 dt) (define y (integral dy y0 dt)) (define dy (map f y)) y) ;;; L-Eval input: (list-ref (solve (lambda (x) x) 1 0.001) 1000) ;;; L-Eval value: 2.716924 The source illustrates define (integral integrand.

<details><summary>Brief (verbatim)</summary>

- (define (integral integrand initial-value dt) (define int (cons initial-value (add-lists (scale-list integrand dt) int))) int) (define (solve f y0 dt) (define y (integral dy y0 dt)) (define dy (map f y)) y) ;;; L-Eval input: (list-ref (solve (lambda (x) x) 1 0.001) 1000) ;;; L-Eval value: 2.716924

</details>

<details><summary>Full source</summary>

(define (integral integrand [[initial-value]] dt)

  (define int

    ([[cons]] [[initial-value]]

          ([[add-lists]] (scale-[[list]] integrand dt)

                    int)))

  int)
(define (solve f y0 dt)

  (define y (integral dy y0 dt))

  (define dy ([[map]] f y))

  y)
;;; [[L-Eval]] input:

([[list-ref]] (solve (lambda (x) x) 1 0.001) 1000)
;;; [[L-Eval]] value:
2.716924

</details>

```scheme
(define (integral integrand initial-value dt)

  (define int

    (cons initial-value

          (add-lists (scale-list integrand dt)

                    int)))

  int)
(define (solve f y0 dt)

  (define y (integral dy y0 dt))

  (define dy (map f y))

  y)
;;; L-Eval input:

(list-ref (solve (lambda (x) x) 1 0.001) 1000)
;;; L-Eval value:
2.716924
```

<!-- uri: book://sicp/ch4/sec4.2.3/p9 -->

## 4.2.3 · Exercise 4.32

> [!summary] Takeaway
> Exercise 4.32.

**Key:** Exercise 4.32. Give some examples that illustrate the difference between the streams of chapter 3 and the “lazier” lazy lists described in this section.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.32.
- Give some examples that illustrate the difference between the streams of chapter 3 and the “lazier” lazy lists described in this section.

</details>

<details><summary>Full source</summary>

Exercise 4.32. [[Give]] some examples that [[illustrate]] the difference between the [[streams]]
of chapter 3 [[and]] the “lazier” [[lazy]] lists described in this [[section]].
[[How]] can [[you]] take advantage of this extra laziness?

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p10 -->

## 4.2.3 · Exercise 4.33

> [!summary] Takeaway
> Exercise 4.33.

**Key:** Exercise 4.33. Ben Bitdiddle tests the lazy list implementation given above by evaluating the expression

<details><summary>Brief (verbatim)</summary>

- Exercise 4.33.
- Ben Bitdiddle tests the lazy list implementation given above by evaluating the expression

</details>

<details><summary>Full source</summary>

Exercise 4.33. [[Ben Bitdiddle]] tests the [[lazy]] [[list]] implementation [[given]] above by
evaluating the expression

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p11 -->

## 4.2.3 · car '(a b

> [!summary] Takeaway
> (car '(a b c))

**Key:** (car '(a b c)) The source illustrates car '(a b.

<details><summary>Brief (verbatim)</summary>

- (car '(a b c))

</details>

<details><summary>Full source</summary>

(car '(a b c))

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p12 -->

## 4.2.3 · To his surprise

> [!summary] Takeaway
> To his surprise, this produces an error.

**Key:** To his surprise, this produces an error. After some thought, he realizes that the “lists” obtained by reading in quoted expressions are different from the lists manipulated by the new definitions of cons , car , and cdr .

<details><summary>Brief (verbatim)</summary>

- To his surprise, this produces an error.
- After some thought, he realizes that the “lists” obtained by reading in quoted expressions are different from the lists manipulated by the new definitions of cons , car , and cdr .

</details>

<details><summary>Full source</summary>

To [[his]] surprise, this produces an [[error]].  After some thought, he
realizes that the “lists” obtained by reading in [[quoted]] expressions
[[are]] different from the lists manipulated by the new [[definitions]] of [[cons]] , car , [[and]] cdr .  [[Modify]] the evaluator's
treatment of [[quoted]] expressions so that [[quoted]] lists typed at the
driver loop will [[produce]] true [[lazy]] lists.

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p13 -->

## 4.2.3 · Exercise 4.34

> [!summary] Takeaway
> Exercise 4.34.

**Key:** Exercise 4.34. Modify the driver loop for the evaluator so that lazy pairs and lists will print in some reasonable way.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.34.
- Modify the driver loop for the evaluator so that lazy pairs and lists will print in some reasonable way.

</details>

<details><summary>Full source</summary>

Exercise 4.34. [[Modify]] the driver loop for the evaluator so that [[lazy]] [[pairs]] [[and]] lists
will print in some reasonable way.  (What [[are]] [[you]] going to do about
infinite lists?)  [[You]] may also need to [[modify]] the representation of
[[lazy]] [[pairs]] so that the evaluator can identify them in order
to print them.

</details>

<!-- uri: book://sicp/ch4/sec4.2.3/p14 -->

## 4.2.3 · 31 Snarf: “To

> [!summary] Takeaway
> 31 Snarf: “To grab, especially a large document or file for the purpose of using it either with or without the owner's permission.” Snarf down: “To snarf, sometimes with the connotation of absorbing, processing, or understanding.” (These definitions were snarfed from Steele et al.

**Key:** 31 Snarf: “To grab, especially a large document or file for the purpose of using it either with or without the owner's permission.” Snarf down: “To snarf, sometimes with the connotation of absorbing, processing, or understanding.” (These definitions were snarfed from Steele et al. 1983.

<details><summary>Brief (verbatim)</summary>

- 31 Snarf: “To grab, especially a large document or file for the purpose of using it either with or without the owner's permission.” Snarf down: “To snarf, sometimes with the connotation of absorbing, processing, or understanding.” (These definitions were snarfed from Steele et al.
- 1983.

</details>

<details><summary>Full source</summary>

31 Snarf: “To grab, especially a large document or file for the purpose of [[using]] it [[either]] with or without the owner's
permission.”  Snarf down: “To snarf, [[sometimes]] with the connotation
of absorbing, processing, or understanding.”  (These [[definitions]] were
snarfed from Steele et al. 1983.  [[See]] also Raymond 1993.) 32 The difference between the “[[lazy]]” terminology [[and]]
the “[[normal-order]]” terminology is somewhat fuzzy.  [[Generally]], “[[lazy]]”
refers to the [[mechanisms]] of particular evaluators, while “[[normal-order]]”
refers to the semantics of languages, independent of [[any]] particular
[[evaluation]] strategy.  [[But]] this is not a hard-[[and]]-fast distinction, [[and]]
the [[two]] terminologies [[are]] [[often]] used interchangeably. 33 The “strict” versus “[[non-strict]]” terminology means essentially the
same thing as “[[applicative-order]]” versus “[[normal-order]],” except that
it refers to individual [[procedures]] [[and]] arguments [[rather]] than to the
language as a whole.  At a conference on programming languages [[you]]
might hear someone say, “The [[normal-order]] language Hassle has certain
strict primitives.  Other [[procedures]] take [[their]] arguments by [[lazy]]
[[evaluation]].” 34 The word thunk was invented by an informal working group that was discussing the implementation of [[call]]-by-name
in [[Algol]] 60.  [[They]] observed that most of the analysis of (“thinking
about”) the expression could be done at [[compile]] time; thus, at [[run]]
time, the expression would [[already]] have been “thunk” about (Ingerman
et al. 1960). 35 This is analogous to the [[use]] of force on the delayed [[objects]] that were introduced in chapter 3 to represent
[[streams]].  The critical difference between what we [[are]]
doing [[here]] [[and]] what we did in chapter 3 is that we [[are]] [[building]]
[[delaying]] [[and]] forcing into the evaluator, [[and]] thus making this uniform
[[and]] automatic throughout the language. 36 [[Lazy]] [[evaluation]] combined with [[memoization]] is [[sometimes]] referred to as [[call]]-by-need [[argument]] passing, in [[contrast]] to [[call]]-by-name [[argument]] passing. ([[Call]]-by-name, introduced in
[[Algol]] 60, is similar to non-memoized [[lazy]] [[evaluation]].)
As language designers, we can [[build]] [[our]] evaluator to memoize,
not to memoize, or leave this an option for programmers
(exercise 4.31 ).  As [[you]] might expect
from chapter 3, these choices raise issues that become [[both]] subtle [[and]]
confusing in the presence of [[assignments]].  ([[See]]
[[exercises]] 4.27 [[and]] 4.29 .) An excellent article by [[Clinger]] (1982) attempts to clarify the
multiple dimensions of confusion that arise [[here]]. 37 Notice that we also erase the [[env]] from the thunk [[once]] the
expression's value has been computed.  This makes no difference in the
values returned by the interpreter.  It [[does]] [[help]] save space,
however, because removing the reference from the thunk to the [[env]] [[once]] it is no longer needed allows this structure to be [[garbage]]-collected [[and]] [[its]]
space recycled, as we will discuss in [[section]] 5.3 . [[Similarly]], we could have allowed unneeded environments in the memoized
delayed [[objects]] of [[section]] 3.5.1 to be [[garbage]]-collected,
by [[having]] [[memo-proc]] do something [[like]] (set! proc '()) to discard the procedure proc (which includes the environment
in which the [[delay]] was evaluated) after storing [[its]] value. 38 This exercise
demonstrates that the interaction between [[lazy]] [[evaluation]] [[and]] side
effects can be very confusing.  This is [[just]] what [[you]] might expect
from the discussion in chapter 3. 39 This is precisely the issue with the unless procedure,
as in exercise 4.26 . 40 This is the procedural representation described in
exercise 2.4 .  Essentially [[any]] procedural representation
(e.g., a [[message-passing]] implementation) would do as well.  Notice
that we can [[install]] these [[definitions]] in the [[lazy]] evaluator simply by
typing them at the driver loop.  If we had originally included [[cons]] , car , [[and]] cdr as primitives in the global
environment, [[they]] will be redefined.  (Also [[see]]
[[exercises]] 4.33 [[and]] 4.34 .) 41 This permits us to create delayed versions of more general kinds of [[list]] structures, not [[just]] [[sequences]].  Hughes 1990 discusses some applications of “[[lazy]] trees.”

</details>

<!-- uri: book://sicp/ch4/sec4.3/p1 -->

## 4.3 · In this section

> [!summary] Takeaway
> In this section, we extend the Scheme evaluator to support a programming paradigm called nondeterministic computing by building into the evaluator a facility to support automatic search.

**Key:** In this section, we extend the Scheme evaluator to support a programming paradigm called nondeterministic computing by building into the evaluator a facility to support automatic search. This is a much more profound change to the language than the introduction of lazy evaluation in section 4.2 .

<details><summary>Brief (verbatim)</summary>

- In this section, we extend the Scheme evaluator to support a programming paradigm called nondeterministic computing by building into the evaluator a facility to support automatic search.
- This is a much more profound change to the language than the introduction of lazy evaluation in section 4.2 .

</details>

<details><summary>Full source</summary>

In this [[section]], we [[extend]] the [[Scheme]] evaluator to support a
programming paradigm called [[nondeterministic]] [[computing]] by
[[building]] into the evaluator a facility to support automatic search.
This is a much more profound [[change]] to the language than the
[[introduction]] of [[lazy]] [[evaluation]] in [[section]] 4.2 .

</details>

<!-- uri: book://sicp/ch4/sec4.3/p2 -->

## 4.3 · Nondeterministic computing, like

> [!summary] Takeaway
> Nondeterministic computing, like stream processing, is useful for “generate and test” applications.

**Key:** Nondeterministic computing, like stream processing, is useful for “generate and test” applications. Consider the task of starting with two lists of positive integers and finding a pair of integers – one from the first list and one from the second list – whose sum is prime.

<details><summary>Brief (verbatim)</summary>

- Nondeterministic computing, like stream processing, is useful for “generate and test” applications.
- Consider the task of starting with two lists of positive integers and finding a pair of integers – one from the first list and one from the second list – whose sum is prime.

</details>

<details><summary>Full source</summary>

[[Nondeterministic]] [[computing]], [[like]] [[stream]] processing, is useful for
“generate [[and]] [[test]]” applications.  Consider the task of starting with
[[two]] lists of positive integers [[and]] finding a pair of integers – [[one]]
from the first [[list]] [[and]] [[one]] from the second [[list]] – whose sum is prime.
We saw [[how]] to handle this with finite sequence operations in
[[section]] 2.2.3 [[and]] with infinite [[streams]] in
[[section]] 3.5.3 .  [[Our]] approach was to generate
the sequence of all possible [[pairs]] [[and]] filter these to select the
[[pairs]] whose sum is prime.  Whether we [[actually]] generate the entire
sequence of [[pairs]] first as in chapter 2, or interleave the generating
[[and]] filtering as in chapter 3, is immaterial to the essential image of
[[how]] the [[computation]] is organized.

</details>

<!-- uri: book://sicp/ch4/sec4.3/p3 -->

## 4.3 · The nondeterministic approach

> [!summary] Takeaway
> The nondeterministic approach evokes a different image.

**Key:** The nondeterministic approach evokes a different image. Imagine simply that we choose (in some way) a number from the first list and a number from the second list and require (using some mechanism) that their sum be prime.

<details><summary>Brief (verbatim)</summary>

- The nondeterministic approach evokes a different image.
- Imagine simply that we choose (in some way) a number from the first list and a number from the second list and require (using some mechanism) that their sum be prime.

</details>

<details><summary>Full source</summary>

The [[nondeterministic]] approach evokes a different image.  [[Imagine]] simply
that we [[choose]] (in some way) a number from the first [[list]] [[and]] a number
from the second [[list]] [[and]] require ([[using]] some mechanism) that [[their]] sum
be prime.  This is expressed by following procedure:

</details>

<!-- uri: book://sicp/ch4/sec4.3/p4 -->

## 4.3 · define (prime-sum-pair list1

> [!summary] Takeaway
> (define (prime-sum-pair list1 list2) (let ((a (an-element-of list1)) (b (an-element-of list2))) (require (prime? (+ a b))) (list a b)))

**Key:** (define (prime-sum-pair list1 list2) (let ((a (an-element-of list1)) (b (an-element-of list2))) (require (prime? (+ a b))) (list a b))) The source illustrates define (prime-sum-pair list1.

<details><summary>Brief (verbatim)</summary>

- (define (prime-sum-pair list1 list2) (let ((a (an-element-of list1)) (b (an-element-of list2))) (require (prime? (+ a b))) (list a b)))

</details>

<details><summary>Full source</summary>

(define ([[prime-sum-pair]] list1 list2)

  ([[let]] ((a ([[an-element-of]] list1))

        (b ([[an-element-of]] list2)))

    (require (prime? (+ a b)))

    ([[list]] a b)))

</details>

```scheme
(define (prime-sum-pair list1 list2)

  (let ((a (an-element-of list1))

        (b (an-element-of list2)))

    (require (prime? (+ a b)))

    (list a b)))
```

<!-- uri: book://sicp/ch4/sec4.3/p5 -->

## 4.3 · It might seem

> [!summary] Takeaway
> It might seem as if this procedure merely restates the problem, rather than specifying a way to solve it.

**Key:** It might seem as if this procedure merely restates the problem, rather than specifying a way to solve it. Nevertheless, this is a legitimate nondeterministic program.

<details><summary>Brief (verbatim)</summary>

- It might seem as if this procedure merely restates the problem, rather than specifying a way to solve it.
- Nevertheless, this is a legitimate nondeterministic program.

</details>

<details><summary>Full source</summary>

It might seem as if this procedure merely restates the problem,
[[rather]] than specifying a way to solve it.  [[Nevertheless]], this is
a legitimate [[nondeterministic]] program. 42

</details>

<!-- uri: book://sicp/ch4/sec4.3/p6 -->

## 4.3 · The key idea

> [!summary] Takeaway
> The key idea here is that expressions in a nondeterministic language can have more than one possible value.

**Key:** The key idea here is that expressions in a nondeterministic language can have more than one possible value. For instance, an-element-of might return any element of the given list.

<details><summary>Brief (verbatim)</summary>

- The key idea here is that expressions in a nondeterministic language can have more than one possible value.
- For instance, an-element-of might return any element of the given list.

</details>

<details><summary>Full source</summary>

The key idea [[here]] is that expressions in a [[nondeterministic]] language
can have more than [[one]] possible value.  For instance, [[an-element-of]] might return [[any]] element of the [[given]] [[list]].  [[Our]]
[[nondeterministic]] program evaluator will work by automatically choosing
a possible value [[and]] keeping track of the choice.  If a [[subsequent]]
requirement is not met, the evaluator will [[try]] a different choice, [[and]]
it will keep trying new choices until the [[evaluation]] succeeds, or
until we [[run]] out of choices.  [[Just]] as the [[lazy]] evaluator freed the
programmer from the details of [[how]] values [[are]] delayed [[and]] forced, the
[[nondeterministic]] program evaluator will free the programmer from the
details of [[how]] choices [[are]] made.

</details>

<!-- uri: book://sicp/ch4/sec4.3/p7 -->

## 4.3 · It is instructive

> [!summary] Takeaway
> It is instructive to contrast the different images of time evoked by nondeterministic evaluation and stream processing.

**Key:** It is instructive to contrast the different images of time evoked by nondeterministic evaluation and stream processing. Stream processing uses lazy evaluation to decouple the time when the stream of possible answers is assembled from the time when the actual stream elements are produced.

<details><summary>Brief (verbatim)</summary>

- It is instructive to contrast the different images of time evoked by nondeterministic evaluation and stream processing.
- Stream processing uses lazy evaluation to decouple the time when the stream of possible answers is assembled from the time when the actual stream elements are produced.

</details>

<details><summary>Full source</summary>

It is instructive to [[contrast]] the different images of time evoked by
[[nondeterministic]] [[evaluation]] [[and]] [[stream]] processing.  [[Stream]] processing
uses [[lazy]] [[evaluation]] to decouple the time when the [[stream]] of possible
answers is assembled from the time when the actual [[stream]] [[elements]] [[are]]
produced.  The evaluator supports the illusion that all the possible
answers [[are]] laid out [[before]] us in a timeless sequence.  With
[[nondeterministic]] [[evaluation]], an expression represents the exploration
of a set of possible worlds, each determined by a set of choices.
Some of the possible worlds lead to dead ends, while others have
useful values.  The [[nondeterministic]] program evaluator supports the
illusion that time branches, [[and]] that [[our]] [[programs]] have different
possible [[execution]] histories.  When we reach a dead end, we can
revisit a previous choice point [[and]] proceed along a different [[branch]].

</details>

<!-- uri: book://sicp/ch4/sec4.3/p8 -->

## 4.3 · The nondeterministic program

> [!summary] Takeaway
> The nondeterministic program evaluator implemented below is called the amb evaluator because it is based on a new special form called amb .

**Key:** The nondeterministic program evaluator implemented below is called the amb evaluator because it is based on a new special form called amb . We can type the above definition of prime-sum-pair at the amb evaluator driver loop (along with definitions of prime? , an-element-of , and require ) and run the procedure as follows:

<details><summary>Brief (verbatim)</summary>

- The nondeterministic program evaluator implemented below is called the amb evaluator because it is based on a new special form called amb .
- We can type the above definition of prime-sum-pair at the amb evaluator driver loop (along with definitions of prime? , an-element-of , and require ) and run the procedure as follows:

</details>

<details><summary>Full source</summary>

The [[nondeterministic]] program evaluator implemented below is called the [[amb]] evaluator because it is based on a new special form called [[amb]] .  We can [[type]] the above definition of [[prime-sum-pair]] at the [[amb]] evaluator driver loop (along with [[definitions]] of prime? , [[an-element-of]] , [[and]] require ) [[and]] [[run]] the
procedure as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.3/p9 -->

## 4.3 · Amb-Eval input: (prime-sum-pair

> [!summary] Takeaway
> ;;; Amb-Eval input: (prime-sum-pair '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; Amb-Eval value: (3 20)

**Key:** ;;; Amb-Eval input: (prime-sum-pair '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; Amb-Eval value: (3 20) The source illustrates amb-eval input: (prime-sum-pair.

<details><summary>Brief (verbatim)</summary>

- ;;; Amb-Eval input: (prime-sum-pair '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; Amb-Eval value: (3 20)

</details>

<details><summary>Full source</summary>

;;; [[Amb-Eval]] input: ([[prime-sum-pair]] '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; [[Amb-Eval]] value: (3 20)

</details>

<!-- uri: book://sicp/ch4/sec4.3/p10 -->

## 4.3 · The value returned

> [!summary] Takeaway
> The value returned was obtained after the evaluator repeatedly chose elements from each of the lists, until a successful choice was made.

**Key:** The value returned was obtained after the evaluator repeatedly chose elements from each of the lists, until a successful choice was made. The source illustrates the value returned.

<details><summary>Brief (verbatim)</summary>

- The value returned was obtained after the evaluator repeatedly chose elements from each of the lists, until a successful choice was made.

</details>

<details><summary>Full source</summary>

The value returned was obtained after the evaluator repeatedly chose
[[elements]] from each of the lists, until a [[successful]] choice was made.

</details>

<!-- uri: book://sicp/ch4/sec4.3/p11 -->

## 4.3 · Section 4.3

> [!summary] Takeaway
> Section 4.3.1 introduces amb and explains how it supports nondeterminism through the evaluator's automatic search mechanism.

**Key:** Section 4.3.1 introduces amb and explains how it supports nondeterminism through the evaluator's automatic search mechanism. Section 4.3.2 presents examples of nondeterministic programs, and section 4.3.3 gives the details of how to implement the amb evaluator by modifying the ordinary Scheme evaluator.

<details><summary>Brief (verbatim)</summary>

- Section 4.3.1 introduces amb and explains how it supports nondeterminism through the evaluator's automatic search mechanism.
- Section 4.3.2 presents examples of nondeterministic programs, and section 4.3.3 gives the details of how to implement the amb evaluator by modifying the ordinary Scheme evaluator.

</details>

<details><summary>Full source</summary>

[[Section]] 4.3.1 introduces [[amb]] [[and]] explains [[how]] it
supports nondeterminism through the evaluator's automatic search
mechanism.  [[Section]] 4.3.2 presents examples of
[[nondeterministic]] [[programs]], [[and]] [[section]] 4.3.3 gives the details of [[how]] to [[implement]] the [[amb]] evaluator by
modifying the ordinary [[Scheme]] evaluator.

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p1 -->

## 4.3.1 · To extend Scheme

> [!summary] Takeaway
> To extend Scheme to support nondeterminism, we introduce a new special form called amb .

**Key:** To extend Scheme to support nondeterminism, we introduce a new special form called amb . 43 The expression (amb < e 1 > < e 2 > ... < e n >) returns the value of one of the n expressions < e i > “ambiguously.” For example, the expression

<details><summary>Brief (verbatim)</summary>

- To extend Scheme to support nondeterminism, we introduce a new special form called amb .
- 43 The expression (amb < e 1 > < e 2 > ... < e n >) returns the value of one of the n expressions < e i > “ambiguously.” For example, the expression

</details>

<details><summary>Full source</summary>

To [[extend]] [[Scheme]] to support nondeterminism, we introduce a new special
form called [[amb]] . 43 The expression ([[amb]] < e 1 > < e 2 > ... < e n >) returns the value of [[one]] of the n expressions < e i > “ambiguously.”
For example, the expression

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p2 -->

## 4.3.1 · list (amb 1

> [!summary] Takeaway
> (list (amb 1 2 3) (amb 'a 'b))

**Key:** (list (amb 1 2 3) (amb 'a 'b)) The source illustrates list (amb 1.

<details><summary>Brief (verbatim)</summary>

- (list (amb 1 2 3) (amb 'a 'b))

</details>

<details><summary>Full source</summary>

([[list]] ([[amb]] 1 2 3) ([[amb]] 'a 'b))

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p3 -->

## 4.3.1 · can have six

> [!summary] Takeaway
> can have six possible values:

**Key:** can have six possible values: The source illustrates can have six.

<details><summary>Brief (verbatim)</summary>

- can have six possible values:

</details>

<details><summary>Full source</summary>

can have six possible values:

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p4 -->

## 4.3.1 · Amb with no

> [!summary] Takeaway
> Amb with no choices – the expression (amb) – is an expression with no acceptable values.

**Key:** Amb with no choices – the expression (amb) – is an expression with no acceptable values. Operationally, we can think of (amb) as an expression that when evaluated causes the computation to “fail”: The computation aborts and no value is produced.

<details><summary>Brief (verbatim)</summary>

- Amb with no choices – the expression (amb) – is an expression with no acceptable values.
- Operationally, we can think of (amb) as an expression that when evaluated causes the computation to “fail”: The computation aborts and no value is produced.

</details>

<details><summary>Full source</summary>

[[Amb]] with no choices – the expression ([[amb]]) – is an
expression with no acceptable values.  [[Operationally]], we can [[think]] of ([[amb]]) as an expression that when evaluated causes the
[[computation]] to “fail”: The [[computation]] aborts [[and]] no value is
produced.  [[Using]] this idea, we can express the requirement that a
particular predicate expression p must be true as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p5 -->

## 4.3.1 · define (require p

> [!summary] Takeaway
> (define (require p) (if (not p) (amb)))

**Key:** (define (require p) (if (not p) (amb))) The source illustrates define (require p.

<details><summary>Brief (verbatim)</summary>

- (define (require p) (if (not p) (amb)))

</details>

<details><summary>Full source</summary>

(define (require p)

  (if (not p) ([[amb]])))

</details>

```scheme
(define (require p)

  (if (not p) (amb)))
```

<!-- uri: book://sicp/ch4/sec4.3.1/p6 -->

## 4.3.1 · With amb and

> [!summary] Takeaway
> With amb and require , we can implement the an-element-of procedure used above:

**Key:** With amb and require , we can implement the an-element-of procedure used above: The source illustrates with amb and.

<details><summary>Brief (verbatim)</summary>

- With amb and require , we can implement the an-element-of procedure used above:

</details>

<details><summary>Full source</summary>

With [[amb]] [[and]] require , we can [[implement]] the [[an-element-of]] procedure used above:

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p7 -->

## 4.3.1 · define (an-element-of items

> [!summary] Takeaway
> (define (an-element-of items) (require (not (null? items))) (amb (car items) (an-element-of (cdr items))))

**Key:** (define (an-element-of items) (require (not (null? items))) (amb (car items) (an-element-of (cdr items)))) The source illustrates define (an-element-of items.

<details><summary>Brief (verbatim)</summary>

- (define (an-element-of items) (require (not (null? items))) (amb (car items) (an-element-of (cdr items))))

</details>

<details><summary>Full source</summary>

(define ([[an-element-of]] items)

  (require (not (null? items)))

  ([[amb]] (car items) ([[an-element-of]] (cdr items))))

</details>

```scheme
(define (an-element-of items)

  (require (not (null? items)))

  (amb (car items) (an-element-of (cdr items))))
```

<!-- uri: book://sicp/ch4/sec4.3.1/p8 -->

## 4.3.1 · An-element-of fails if

> [!summary] Takeaway
> An-element-of fails if the list is empty.

**Key:** An-element-of fails if the list is empty. Otherwise it ambiguously returns either the first element of the list or an element chosen from the rest of the list.

<details><summary>Brief (verbatim)</summary>

- An-element-of fails if the list is empty.
- Otherwise it ambiguously returns either the first element of the list or an element chosen from the rest of the list.

</details>

<details><summary>Full source</summary>

[[An-element-of]] fails if the [[list]] is [[empty]].  [[Otherwise]] it
ambiguously returns [[either]] the first element of the [[list]] or an element
chosen from the rest of the [[list]].

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p9 -->

## 4.3.1 · We can also

> [!summary] Takeaway
> We can also express infinite ranges of choices.

**Key:** We can also express infinite ranges of choices. The following procedure potentially returns any integer greater than or equal to some given n :

<details><summary>Brief (verbatim)</summary>

- We can also express infinite ranges of choices.
- The following procedure potentially returns any integer greater than or equal to some given n :

</details>

<details><summary>Full source</summary>

We can also express infinite ranges of choices.  The following
procedure potentially returns [[any]] integer greater than or equal to
some [[given]] n :

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p10 -->

## 4.3.1 · define (an-integer-starting-from n

> [!summary] Takeaway
> (define (an-integer-starting-from n) (amb n (an-integer-starting-from (+ n 1))))

**Key:** (define (an-integer-starting-from n) (amb n (an-integer-starting-from (+ n 1)))) The source illustrates define (an-integer-starting-from n.

<details><summary>Brief (verbatim)</summary>

- (define (an-integer-starting-from n) (amb n (an-integer-starting-from (+ n 1))))

</details>

<details><summary>Full source</summary>

(define ([[an-integer-starting-from]] n)

  ([[amb]] n ([[an-integer-starting-from]] (+ n 1))))

</details>

```scheme
(define (an-integer-starting-from n)

  (amb n (an-integer-starting-from (+ n 1))))
```

<!-- uri: book://sicp/ch4/sec4.3.1/p11 -->

## 4.3.1 · This is like

> [!summary] Takeaway
> This is like the stream procedure integers-starting-from described in section 3.5.2 , but with an important difference: The stream procedure returns an object that represents the sequence of all integers beginning with n , whereas the amb procedure returns a single integer.

**Key:** This is like the stream procedure integers-starting-from described in section 3.5.2 , but with an important difference: The stream procedure returns an object that represents the sequence of all integers beginning with n , whereas the amb procedure returns a single integer. 44

<details><summary>Brief (verbatim)</summary>

- This is like the stream procedure integers-starting-from described in section 3.5.2 , but with an important difference: The stream procedure returns an object that represents the sequence of all integers beginning with n , whereas the amb procedure returns a single integer.
- 44

</details>

<details><summary>Full source</summary>

This is [[like]] the [[stream]] procedure [[integers-starting-from]] described in [[section]] 3.5.2 , [[but]] with an important
difference: The [[stream]] procedure returns an object that represents the
sequence of all integers beginning with n , [[whereas]] the [[amb]] procedure returns a single integer. 44

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p12 -->

## 4.3.1 · Abstractly, we can

> [!summary] Takeaway
> Abstractly, we can imagine that evaluating an amb expression causes time to split into branches, where the computation continues on each branch with one of the possible values of the expression.

**Key:** Abstractly, we can imagine that evaluating an amb expression causes time to split into branches, where the computation continues on each branch with one of the possible values of the expression. We say that amb represents a nondeterministic choice point .

<details><summary>Brief (verbatim)</summary>

- Abstractly, we can imagine that evaluating an amb expression causes time to split into branches, where the computation continues on each branch with one of the possible values of the expression.
- We say that amb represents a nondeterministic choice point .

</details>

<details><summary>Full source</summary>

[[Abstractly]], we can [[imagine]] that evaluating an [[amb]] expression
causes time to split into branches, where the [[computation]] continues on
each [[branch]] with [[one]] of the possible values of the expression.  We say
that [[amb]] represents a [[nondeterministic]] choice point .
If we had a machine with a sufficient number of processors that could
be dynamically allocated, we could [[implement]] the search in a
straightforward way.  [[Execution]] would proceed as in a sequential
machine, until an [[amb]] expression is encountered.  At this point,
more processors would be allocated [[and]] initialized to continue all of
the parallel executions implied by the choice.  Each processor would
proceed sequentially as if it were the only choice, until it [[either]]
terminates by encountering a [[failure]], or it further subdivides, or
it finishes. 45

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p13 -->

## 4.3.1 · On the other

> [!summary] Takeaway
> On the other hand, if we have a machine that can execute only one process (or a few concurrent processes), we must consider the alternatives sequentially.

**Key:** On the other hand, if we have a machine that can execute only one process (or a few concurrent processes), we must consider the alternatives sequentially. One could imagine modifying an evaluator to pick at random a branch to follow whenever it encounters a choice point.

<details><summary>Brief (verbatim)</summary>

- On the other hand, if we have a machine that can execute only one process (or a few concurrent processes), we must consider the alternatives sequentially.
- One could imagine modifying an evaluator to pick at random a branch to follow whenever it encounters a choice point.

</details>

<details><summary>Full source</summary>

On the other hand, if we have a machine that can [[execute]]
only [[one]] process (or a few concurrent [[processes]]),
we must consider the alternatives sequentially.
[[One]] could [[imagine]] modifying an evaluator
to pick at [[random]] a [[branch]] to follow whenever it encounters a choice
point.  [[Random]] choice, however, can easily lead to failing values.
We might [[try]] [[running]] the evaluator over [[and]] over, making [[random]]
choices [[and]] hoping to [[find]] a [[non-failing]] value, [[but]] it is [[better]] to systematically search all possible [[execution]] paths.
The [[amb]] evaluator that we will [[develop]] [[and]] work with in this [[section]]
implements a systematic search as follows: When the evaluator
encounters an [[application]] of [[amb]] , it initially selects the first
alternative.  This selection may itself lead to a further choice.  The
evaluator will always initially [[choose]] the first alternative at each
choice point.  If a choice results in a [[failure]], then the evaluator automagically 46 backtracks to the most recent choice point [[and]] tries the [[next]]
alternative.  If it runs out of alternatives at [[any]] choice point, the
evaluator will back up to the previous choice point [[and]] resume from
there.  This process leads to a search strategy known as [[depth-first]] search or chronological backtracking . 47

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p14 -->

## 4.3.1 · The driver loop

> [!summary] Takeaway
> The driver loop for the amb evaluator has some unusual properties.

**Key:** The driver loop for the amb evaluator has some unusual properties. It reads an expression and prints the value of the first non-failing execution, as in the prime-sum-pair example shown above.

<details><summary>Brief (verbatim)</summary>

- The driver loop for the amb evaluator has some unusual properties.
- It reads an expression and prints the value of the first non-failing execution, as in the prime-sum-pair example shown above.

</details>

<details><summary>Full source</summary>

The driver loop for the [[amb]] evaluator
has some unusual properties.  It reads an
expression [[and]] prints the value of the first [[non-failing]] [[execution]], as
in the [[prime-sum-pair]] example shown above.  If we
want to [[see]] the value of the [[next]] [[successful]] [[execution]], we can
ask the interpreter to backtrack [[and]] attempt to generate a second
[[non-failing]] [[execution]].  This is signaled by typing the symbol [[try-again]] .  If [[any]] expression except [[try-again]] is [[given]], the
interpreter will [[start]] a new problem, discarding the unexplored
alternatives in the previous problem.  [[Here]] is a sample
interaction:

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p15 -->

## 4.3.1 · Amb-Eval input: (prime-sum-pair

> [!summary] Takeaway
> ;;; Amb-Eval input: (prime-sum-pair '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; Amb-Eval value: (3 20) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (3 110) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (8 35) ;;; Amb-Eval input: try-again ;;; There are no more values of (prime-sum-pair (quote (1 3 5 8)) (quote (20 35 110))) ;;; Amb-Eval input: (prime-sum-pair '(19 27 30) '(11 36 58)) ;;; Starting a new problem ;;; Amb-Eval value: (30 11)

**Key:** ;;; Amb-Eval input: (prime-sum-pair '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; Amb-Eval value: (3 20) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (3 110) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (8 35) ;;; Amb-Eval input: try-again ;;; There are no more values of (prime-sum-pair (quote (1 3 5 8)) (quote (20 35 110))) ;;; Amb-Eval input: (prime-sum-pair '(19 27 30) '(11 36 58)) ;;; Starting a new problem ;;; Amb-Eval value: (30 11) The source illustrates amb-eval input: (prime-sum-pair.

<details><summary>Brief (verbatim)</summary>

- ;;; Amb-Eval input: (prime-sum-pair '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; Amb-Eval value: (3 20) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (3 110) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (8 35) ;;; Amb-Eval input: try-again ;;; There are no more values of (prime-sum-pair (quote (1 3 5 8)) (quote (20 35 110))) ;;; Amb-Eval input: (prime-sum-pair '(19 27 30) '(11 36 58)) ;;; Starting a new problem ;;; Amb-Eval value: (30 11)

</details>

<details><summary>Full source</summary>

;;; [[Amb-Eval]] input: ([[prime-sum-pair]] '(1 3 5 8) '(20 35 110)) ;;; Starting a new problem ;;; [[Amb-Eval]] value: (3 20) ;;; [[Amb-Eval]] input: [[try-again]] ;;; [[Amb-Eval]] value: (3 110) ;;; [[Amb-Eval]] input: [[try-again]] ;;; [[Amb-Eval]] value: (8 35) ;;; [[Amb-Eval]] input: [[try-again]] ;;; There [[are]] no more values of ([[prime-sum-pair]] (quote (1 3 5 8)) (quote (20 35 110))) ;;; [[Amb-Eval]] input: ([[prime-sum-pair]] '(19 27 30) '(11 36 58)) ;;; Starting a new problem ;;; [[Amb-Eval]] value: (30 11)

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p16 -->

## 4.3.1 · Exercise 4.35

> [!summary] Takeaway
> Exercise 4.35.

**Key:** Exercise 4.35. Write a procedure an-integer-between that returns an integer between two given bounds.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.35.
- Write a procedure an-integer-between that returns an integer between two given bounds.

</details>

<details><summary>Full source</summary>

Exercise 4.35. [[Write]] a procedure [[an-integer-between]] that returns an integer
between [[two]] [[given]] bounds.  This can be used to [[implement]] a
procedure that finds [[Pythagorean]] triples,
i.e., triples of integers ( i , j , k ) between the [[given]] bounds such
that i < j [[and]] i 2 + j 2 = k 2 , as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p17 -->

## 4.3.1 · define (a-pythagorean-triple-between low

> [!summary] Takeaway
> (define (a-pythagorean-triple-between low high) (let ((i (an-integer-between low high))) (let ((j (an-integer-between i high))) (let ((k (an-integer-between j high))) (require (= (+ (* i i) (* j j)) (* k k))) (list i j k)))))

**Key:** (define (a-pythagorean-triple-between low high) (let ((i (an-integer-between low high))) (let ((j (an-integer-between i high))) (let ((k (an-integer-between j high))) (require (= (+ (* i i) (* j j)) (* k k))) (list i j k))))) The source illustrates define (a-pythagorean-triple-between low.

<details><summary>Brief (verbatim)</summary>

- (define (a-pythagorean-triple-between low high) (let ((i (an-integer-between low high))) (let ((j (an-integer-between i high))) (let ((k (an-integer-between j high))) (require (= (+ (* i i) (* j j)) (* k k))) (list i j k)))))

</details>

<details><summary>Full source</summary>

(define ([[a-pythagorean-triple-between]] low high)

  ([[let]] ((i ([[an-integer-between]] low high)))

    ([[let]] ((j ([[an-integer-between]] i high)))

      ([[let]] ((k ([[an-integer-between]] j high)))

        (require (= (+ (* i i) (* j j)) (* k k)))

        ([[list]] i j k)))))

</details>

```scheme
(define (a-pythagorean-triple-between low high)

  (let ((i (an-integer-between low high)))

    (let ((j (an-integer-between i high)))

      (let ((k (an-integer-between j high)))

        (require (= (+ (* i i) (* j j)) (* k k)))

        (list i j k)))))
```

<!-- uri: book://sicp/ch4/sec4.3.1/p18 -->

## 4.3.1 · Exercise 4.36

> [!summary] Takeaway
> Exercise 4.36.

**Key:** Exercise 4.36. Exercise 3.69 discussed how to generate the stream of all Pythagorean triples, with no upper bound on the size of the integers to be searched.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.36.
- Exercise 3.69 discussed how to generate the stream of all Pythagorean triples, with no upper bound on the size of the integers to be searched.

</details>

<details><summary>Full source</summary>

Exercise 4.36. Exercise 3.69 discussed [[how]] to generate
the [[stream]] of all [[Pythagorean]] triples, with no upper bound on the
size of the integers to be searched.  [[Explain]] [[why]] simply replacing [[an-integer-between]] by [[an-integer-starting-from]] in the procedure in
exercise 4.35 is not an adequate way to
generate arbitrary [[Pythagorean]] triples.  [[Write]] a procedure that
[[actually]] will accomplish this.  (That is, [[write]] a procedure for which
repeatedly typing [[try-again]] would in principle [[eventually]]
generate all [[Pythagorean]] triples.)

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p19 -->

## 4.3.1 · Exercise 4.37

> [!summary] Takeaway
> Exercise 4.37.

**Key:** Exercise 4.37. Ben Bitdiddle claims that the following method for generating Pythagorean triples is more efficient than the one in exercise 4.35 .

<details><summary>Brief (verbatim)</summary>

- Exercise 4.37.
- Ben Bitdiddle claims that the following method for generating Pythagorean triples is more efficient than the one in exercise 4.35 .

</details>

<details><summary>Full source</summary>

Exercise 4.37. [[Ben Bitdiddle]] claims that the following method for generating
[[Pythagorean]] triples is more efficient than the [[one]] in
exercise 4.35 .  Is he correct?  ([[Hint]]: Consider
the number of possibilities that must be explored.)

</details>

<!-- uri: book://sicp/ch4/sec4.3.1/p20 -->

## 4.3.1 · define (a-pythagorean-triple-between low

> [!summary] Takeaway
> (define (a-pythagorean-triple-between low high) (let ((i (an-integer-between low high)) (hsq (* high high))) (let ((j (an-integer-between i high))) (let ((ksq (+ (* i i) (* j j)))) (require (>= hsq ksq)) (let ((k (sqrt ksq))) (require (integer? k)) (list i j k))))))

**Key:** (define (a-pythagorean-triple-between low high) (let ((i (an-integer-between low high)) (hsq (* high high))) (let ((j (an-integer-between i high))) (let ((ksq (+ (* i i) (* j j)))) (require (>= hsq ksq)) (let ((k (sqrt ksq))) (require (integer? k)) (list i j k)))))) The source illustrates define (a-pythagorean-triple-between low.

<details><summary>Brief (verbatim)</summary>

- (define (a-pythagorean-triple-between low high) (let ((i (an-integer-between low high)) (hsq (* high high))) (let ((j (an-integer-between i high))) (let ((ksq (+ (* i i) (* j j)))) (require (>= hsq ksq)) (let ((k (sqrt ksq))) (require (integer? k)) (list i j k))))))

</details>

<details><summary>Full source</summary>

(define ([[a-pythagorean-triple-between]] low high)

  ([[let]] ((i ([[an-integer-between]] low high))

        (hsq (* high high)))

    ([[let]] ((j ([[an-integer-between]] i high)))

      ([[let]] ((ksq (+ (* i i) (* j j))))

        (require (>= hsq ksq))

        ([[let]] ((k ([[sqrt]] ksq)))

          (require (integer? k))

          ([[list]] i j k))))))

</details>

```scheme
(define (a-pythagorean-triple-between low high)

  (let ((i (an-integer-between low high))

        (hsq (* high high)))

    (let ((j (an-integer-between i high)))

      (let ((ksq (+ (* i i) (* j j))))

        (require (>= hsq ksq))

        (let ((k (sqrt ksq)))

          (require (integer? k))

          (list i j k))))))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p1 -->

## 4.3.2 · Section 4.3

> [!summary] Takeaway
> Section 4.3.3 describes the implementation of the amb evaluator.

**Key:** Section 4.3.3 describes the implementation of the amb evaluator. First, however, we give some examples of how it can be used.

<details><summary>Brief (verbatim)</summary>

- Section 4.3.3 describes the implementation of the amb evaluator.
- First, however, we give some examples of how it can be used.

</details>

<details><summary>Full source</summary>

[[Section]] 4.3.3 describes the implementation of
the [[amb]] evaluator.  First, however, we [[give]] some examples of [[how]]
it can be used.  The advantage of [[nondeterministic]] programming is that
we can suppress the details of [[how]] search is carried out, thereby expressing [[our]] [[programs]] at a higher level of abstraction.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p2 -->

## 4.3.2 · The following puzzle

> [!summary] Takeaway
> The following puzzle (taken from Dinesman 1968) is typical of a large class of simple logic puzzles:

**Key:** The following puzzle (taken from Dinesman 1968) is typical of a large class of simple logic puzzles: The source illustrates the following puzzle.

<details><summary>Brief (verbatim)</summary>

- The following puzzle (taken from Dinesman 1968) is typical of a large class of simple logic puzzles:

</details>

<details><summary>Full source</summary>

The following puzzle (taken from [[Dinesman]] 1968) is [[typical]] of a large
class of simple [[logic]] puzzles:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p3 -->

## 4.3.2 · Baker, Cooper, Fletcher

> [!summary] Takeaway
> Baker, Cooper, Fletcher, Miller, and Smith live on different floors of an apartment house that contains only five floors.

**Key:** Baker, Cooper, Fletcher, Miller, and Smith live on different floors of an apartment house that contains only five floors. Baker does not live on the top floor.

<details><summary>Brief (verbatim)</summary>

- Baker, Cooper, Fletcher, Miller, and Smith live on different floors of an apartment house that contains only five floors.
- Baker does not live on the top floor.

</details>

<details><summary>Full source</summary>

[[Baker]], [[Cooper]], [[Fletcher]], Miller, [[and]] Smith live on different floors of
an apartment house that contains only five floors.  [[Baker]] [[does]] not
live on the top floor.  [[Cooper]] [[does]] not live on the bottom floor.
[[Fletcher]] [[does]] not live on [[either]] the top or the bottom floor.  Miller
lives on a higher floor than [[does]] [[Cooper]].  Smith [[does]] not live on a
floor adjacent to [[Fletcher]]'s.  [[Fletcher]] [[does]] not live on a floor
adjacent to [[Cooper]]'s.  Where [[does]] everyone live?

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p4 -->

## 4.3.2 · We can determine

> [!summary] Takeaway
> We can determine who lives on each floor in a straightforward way by enumerating all the possibilities and imposing the given restrictions: 48

**Key:** We can determine who lives on each floor in a straightforward way by enumerating all the possibilities and imposing the given restrictions: 48 The source illustrates we can determine.

<details><summary>Brief (verbatim)</summary>

- We can determine who lives on each floor in a straightforward way by enumerating all the possibilities and imposing the given restrictions: 48

</details>

<details><summary>Full source</summary>

We can [[determine]] who lives on each floor in a straightforward way by
enumerating all the possibilities [[and]] imposing the [[given]]
restrictions: 48

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p5 -->

## 4.3.2 · define (multiple-dwelling) (let

> [!summary] Takeaway
> (define (multiple-dwelling) (let ((baker (amb 1 2 3 4 5)) (cooper (amb 1 2 3 4 5)) (fletcher (amb 1 2 3 4 5)) (miller (amb 1 2 3 4 5)) (smith (amb 1 2 3 4 5))) (require (distinct? (list baker cooper fletcher miller smith))) (require (not (= baker 5))) (require (not (= cooper 1))) (require (not (= fletcher 5))) (require (not (= fletcher 1))) (require (> miller cooper)) (require (not (= (abs (- smith fletcher)) 1))) (require (not (= (abs (- fletcher cooper)) 1))) (list (list 'baker baker) (list 'cooper cooper) (list 'fletcher fletcher) (list 'miller miller) (list 'smith smith))))

**Key:** (define (multiple-dwelling) (let ((baker (amb 1 2 3 4 5)) (cooper (amb 1 2 3 4 5)) (fletcher (amb 1 2 3 4 5)) (miller (amb 1 2 3 4 5)) (smith (amb 1 2 3 4 5))) (require (distinct? (list baker cooper fletcher miller smith))) (require (not (= baker 5))) (require (not (= cooper 1))) (require (not (= fletcher 5))) (require (not (= fletcher 1))) (require (> miller cooper)) (require (not (= (abs (- smith fletcher)) 1))) (require (not (= (abs (- fletcher cooper)) 1))) (list (list 'baker baker) (list 'cooper cooper) (list 'fletcher fletcher) (list 'miller miller) (list 'smith smith)))) The source illustrates define (multiple-dwelling) (let.

<details><summary>Brief (verbatim)</summary>

- (define (multiple-dwelling) (let ((baker (amb 1 2 3 4 5)) (cooper (amb 1 2 3 4 5)) (fletcher (amb 1 2 3 4 5)) (miller (amb 1 2 3 4 5)) (smith (amb 1 2 3 4 5))) (require (distinct? (list baker cooper fletcher miller smith))) (require (not (= baker 5))) (require (not (= cooper 1))) (require (not (= fletcher 5))) (require (not (= fletcher 1))) (require (> miller cooper)) (require (not (= (abs (- smith fletcher)) 1))) (require (not (= (abs (- fletcher cooper)) 1))) (list (list 'baker baker) (list 'cooper cooper) (list 'fletcher fletcher) (list 'miller miller) (list 'smith smith))))

</details>

<details><summary>Full source</summary>

(define ([[multiple-dwelling]])

  ([[let]] (([[baker]] ([[amb]] 1 2 3 4 5))

        ([[cooper]] ([[amb]] 1 2 3 4 5))

        ([[fletcher]] ([[amb]] 1 2 3 4 5))

        (miller ([[amb]] 1 2 3 4 5))

        (smith ([[amb]] 1 2 3 4 5)))

    (require

     (distinct? ([[list]] [[baker]] [[cooper]] [[fletcher]] miller smith)))

    (require (not (= [[baker]] 5)))

    (require (not (= [[cooper]] 1)))

    (require (not (= [[fletcher]] 5)))

    (require (not (= [[fletcher]] 1)))

    (require (> miller [[cooper]]))

    (require (not (= ([[abs]] (- smith [[fletcher]])) 1)))

    (require (not (= ([[abs]] (- [[fletcher]] [[cooper]])) 1)))

    ([[list]] ([[list]] '[[baker]] [[baker]])

          ([[list]] '[[cooper]] [[cooper]])

          ([[list]] '[[fletcher]] [[fletcher]])

          ([[list]] 'miller miller)

          ([[list]] 'smith smith))))

</details>

```scheme
(define (multiple-dwelling)

  (let ((baker (amb 1 2 3 4 5))

        (cooper (amb 1 2 3 4 5))

        (fletcher (amb 1 2 3 4 5))

        (miller (amb 1 2 3 4 5))

        (smith (amb 1 2 3 4 5)))

    (require

     (distinct? (list baker cooper fletcher miller smith)))

    (require (not (= baker 5)))

    (require (not (= cooper 1)))

    (require (not (= fletcher 5)))

    (require (not (= fletcher 1)))

    (require (> miller cooper))

    (require (not (= (abs (- smith fletcher)) 1)))

    (require (not (= (abs (- fletcher cooper)) 1)))

    (list (list 'baker baker)

          (list 'cooper cooper)

          (list 'fletcher fletcher)

          (list 'miller miller)

          (list 'smith smith))))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p6 -->

## 4.3.2 · Evaluating the expression

> [!summary] Takeaway
> Evaluating the expression (multiple-dwelling) produces the result

**Key:** Evaluating the expression (multiple-dwelling) produces the result The source illustrates evaluating the expression.

<details><summary>Brief (verbatim)</summary>

- Evaluating the expression (multiple-dwelling) produces the result

</details>

<details><summary>Full source</summary>

Evaluating the expression ([[multiple-dwelling]]) produces the
result

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p7 -->

## 4.3.2 · baker 3) (cooper

> [!summary] Takeaway
> ((baker 3) (cooper 2) (fletcher 4) (miller 5) (smith 1))

**Key:** ((baker 3) (cooper 2) (fletcher 4) (miller 5) (smith 1)) The source illustrates baker 3) (cooper.

<details><summary>Brief (verbatim)</summary>

- ((baker 3) (cooper 2) (fletcher 4) (miller 5) (smith 1))

</details>

<details><summary>Full source</summary>

(([[baker]] 3) ([[cooper]] 2) ([[fletcher]] 4) (miller 5) (smith 1))

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p8 -->

## 4.3.2 · Although this simple

> [!summary] Takeaway
> Although this simple procedure works, it is very slow.

**Key:** Although this simple procedure works, it is very slow. Exercises 4.39 and 4.40 discuss some possible improvements.

<details><summary>Brief (verbatim)</summary>

- Although this simple procedure works, it is very slow.
- Exercises 4.39 and 4.40 discuss some possible improvements.

</details>

<details><summary>Full source</summary>

[[Although]] this simple procedure works, it is very slow.
[[Exercises]] 4.39 [[and]] 4.40 discuss some possible
improvements.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p9 -->

## 4.3.2 · Exercise 4.38

> [!summary] Takeaway
> Exercise 4.38.

**Key:** Exercise 4.38. Modify the multiple-dwelling procedure to omit the requirement that Smith and Fletcher do not live on adjacent floors.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.38.
- Modify the multiple-dwelling procedure to omit the requirement that Smith and Fletcher do not live on adjacent floors.

</details>

<details><summary>Full source</summary>

Exercise 4.38. [[Modify]] the [[multiple-dwelling]] procedure to omit the requirement that
Smith [[and]] [[Fletcher]] do not live on adjacent floors.  [[How]] many solutions
[[are]] there to this modified puzzle?

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p10 -->

## 4.3.2 · Exercise 4.39

> [!summary] Takeaway
> Exercise 4.39.

**Key:** Exercise 4.39. Does the order of the restrictions in the multiple-dwelling procedure affect the answer?

<details><summary>Brief (verbatim)</summary>

- Exercise 4.39.
- Does the order of the restrictions in the multiple-dwelling procedure affect the answer?

</details>

<details><summary>Full source</summary>

Exercise 4.39. [[Does]] the order of the restrictions in the [[multiple-dwelling]] procedure
affect the answer? [[Does]] it affect the time to [[find]] an answer?  If [[you]]
[[think]] it matters, [[demonstrate]] a faster program obtained from the [[given]]
[[one]] by reordering the restrictions.  If [[you]] [[think]] it [[does]] not matter,
[[argue]] [[your]] case.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p11 -->

## 4.3.2 · Exercise 4.40

> [!summary] Takeaway
> Exercise 4.40.

**Key:** Exercise 4.40. In the multiple dwelling problem, how many sets of assignments are there of people to floors, both before and after the requirement that floor assignments be distinct?

<details><summary>Brief (verbatim)</summary>

- Exercise 4.40.
- In the multiple dwelling problem, how many sets of assignments are there of people to floors, both before and after the requirement that floor assignments be distinct?

</details>

<details><summary>Full source</summary>

Exercise 4.40. In the multiple dwelling problem, [[how]] many sets of [[assignments]] [[are]]
there of [[people]] to floors, [[both]] [[before]] [[and]] after the requirement that
floor [[assignments]] be distinct?  It is very inefficient to generate all
possible [[assignments]] of [[people]] to floors [[and]] then leave it to
backtracking to eliminate them.  For example, most of the restrictions
depend on only [[one]] or [[two]] of the [[person-floor]] variables, [[and]] can thus
be imposed [[before]] floors have been selected for all the [[people]].
[[Write]] [[and]] [[demonstrate]] a much more efficient
[[nondeterministic]] procedure that solves this problem based upon
generating only those possibilities that [[are]] not [[already]] ruled out by
previous restrictions.  ([[Hint]]: This will require a nest of [[let]] expressions.)

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p12 -->

## 4.3.2 · Exercise 4.41

> [!summary] Takeaway
> Exercise 4.41.

**Key:** Exercise 4.41. Write an ordinary Scheme program to solve the multiple dwelling puzzle.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.41.
- Write an ordinary Scheme program to solve the multiple dwelling puzzle.

</details>

<details><summary>Full source</summary>

Exercise 4.41. [[Write]] an ordinary [[Scheme]] program to solve the multiple dwelling puzzle.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p13 -->

## 4.3.2 · Exercise 4.42

> [!summary] Takeaway
> Exercise 4.42.

**Key:** Exercise 4.42. Solve the following “Liars” puzzle (from Phillips 1934):

<details><summary>Brief (verbatim)</summary>

- Exercise 4.42.
- Solve the following “Liars” puzzle (from Phillips 1934):

</details>

<details><summary>Full source</summary>

Exercise 4.42. Solve the following “[[Liars]]” puzzle (from [[Phillips]] 1934):

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p14 -->

## 4.3.2 · Five schoolgirls sat

> [!summary] Takeaway
> Five schoolgirls sat for an examination.

**Key:** Five schoolgirls sat for an examination. Their parents – so they thought – showed an undue degree of interest in the result.

<details><summary>Brief (verbatim)</summary>

- Five schoolgirls sat for an examination.
- Their parents – so they thought – showed an undue degree of interest in the result.

</details>

<details><summary>Full source</summary>

Five schoolgirls sat for an examination.  [[Their]] parents – so [[they]]
thought – showed an undue degree of interest in the result.  [[They]]
[[therefore]] agreed that, in writing home about the examination, each
girl should [[make]] [[one]] true statement [[and]] [[one]] untrue [[one]].  The following
[[are]] the relevant passages from [[their]] letters: [[Betty]]: “Kitty was second in the examination.  I was only third.” [[Ethel]]: “[[You]]'ll be glad to hear that I was on top.  Joan was second.” Joan: “I was third, [[and]] poor old [[Ethel]] was bottom.” Kitty: “I came out second.  [[Mary]] was only fourth.” [[Mary]]: “I was fourth.  Top place was taken by [[Betty]].” What in fact was the order in which the five girls were placed?

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p15 -->

## 4.3.2 · Exercise 4.43

> [!summary] Takeaway
> Exercise 4.43.

**Key:** Exercise 4.43. Use the amb evaluator to solve the following puzzle: 49

<details><summary>Brief (verbatim)</summary>

- Exercise 4.43.
- Use the amb evaluator to solve the following puzzle: 49

</details>

<details><summary>Full source</summary>

Exercise 4.43. [[Use]] the [[amb]] evaluator to solve the following puzzle: 49

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p16 -->

## 4.3.2 · Mary Ann Moore

> [!summary] Takeaway
> Mary Ann Moore's father has a yacht and so has each of his four friends: Colonel Downing, Mr.

**Key:** Mary Ann Moore's father has a yacht and so has each of his four friends: Colonel Downing, Mr. Hall, Sir Barnacle Hood, and Dr.

<details><summary>Brief (verbatim)</summary>

- Mary Ann Moore's father has a yacht and so has each of his four friends: Colonel Downing, Mr.
- Hall, Sir Barnacle Hood, and Dr.

</details>

<details><summary>Full source</summary>

[[Mary]] Ann Moore's father has a yacht [[and]] so has each of [[his]] four
friends:  [[Colonel Downing]], Mr. Hall, Sir Barnacle Hood, [[and]] Dr.
Parker.  Each of the five also has [[one]] daughter [[and]] each has named [[his]]
yacht after a daughter of [[one]] of the others.  Sir Barnacle's yacht is
the [[Gabrielle]], Mr. Moore owns the Lorna; Mr. Hall the Rosalind.  The
Melissa, owned by [[Colonel Downing]], is named after Sir Barnacle's
daughter.  [[Gabrielle]]'s father owns the yacht that is named after Dr.
Parker's daughter.  Who is Lorna's father?

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p17 -->

## 4.3.2 · Exercise 4.44

> [!summary] Takeaway
> Exercise 4.44.

**Key:** Exercise 4.44. Exercise 2.42 described the “eight-queens puzzle” of placing queens on a chessboard so that no two attack each other.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.44.
- Exercise 2.42 described the “eight-queens puzzle” of placing queens on a chessboard so that no two attack each other.

</details>

<details><summary>Full source</summary>

Exercise 4.44. Exercise 2.42 described the “[[eight-queens]] puzzle” of
placing [[queens]] on a chessboard so that no [[two]] attack each other.
[[Write]] a [[nondeterministic]] program to solve this puzzle.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p18 -->

## 4.3.2 · Programs designed to

> [!summary] Takeaway
> Programs designed to accept natural language as input usually start by attempting to parse the input, that is, to match the input against some grammatical structure.

**Key:** Programs designed to accept natural language as input usually start by attempting to parse the input, that is, to match the input against some grammatical structure. For example, we might try to recognize simple sentences consisting of an article followed by a noun followed by a verb, such as “The cat eats.” To accomplish such an analysis, we must be able to identify the parts of speech of individual words.

<details><summary>Brief (verbatim)</summary>

- Programs designed to accept natural language as input usually start by attempting to parse the input, that is, to match the input against some grammatical structure.
- For example, we might try to recognize simple sentences consisting of an article followed by a noun followed by a verb, such as “The cat eats.” To accomplish such an analysis, we must be able to identify the parts of speech of individual words.

</details>

<details><summary>Full source</summary>

[[Programs]] designed to accept natural language as input [[usually]] [[start]] by
attempting to parse the input, that is, to match the input
against some grammatical structure.  For example, we might [[try]] to
recognize simple sentences consisting of an article followed by a noun
followed by a verb, such as “The cat eats.”  To accomplish such an
analysis, we must be able to identify the parts of speech of
individual words.  We could [[start]] with some lists that classify
various words: 50

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p19 -->

## 4.3.2 · define nouns '(noun

> [!summary] Takeaway
> (define nouns '(noun student professor cat class)) (define verbs '(verb studies lectures eats sleeps)) (define articles '(article the a))

**Key:** (define nouns '(noun student professor cat class)) (define verbs '(verb studies lectures eats sleeps)) (define articles '(article the a)) The source illustrates define nouns '(noun.

<details><summary>Brief (verbatim)</summary>

- (define nouns '(noun student professor cat class)) (define verbs '(verb studies lectures eats sleeps)) (define articles '(article the a))

</details>

<details><summary>Full source</summary>

(define nouns '(noun student professor cat class))
(define verbs '(verb studies lectures eats sleeps))
(define articles '(article the a))

</details>

```scheme
(define nouns '(noun student professor cat class))
(define verbs '(verb studies lectures eats sleeps))
(define articles '(article the a))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p20 -->

## 4.3.2 · We also need

> [!summary] Takeaway
> We also need a grammar , that is, a set of rules describing how grammatical elements are composed from simpler elements.

**Key:** We also need a grammar , that is, a set of rules describing how grammatical elements are composed from simpler elements. A very simple grammar might stipulate that a sentence always consists of two pieces – a noun phrase followed by a verb – and that a noun phrase consists of an article followed by a noun.

<details><summary>Brief (verbatim)</summary>

- We also need a grammar , that is, a set of rules describing how grammatical elements are composed from simpler elements.
- A very simple grammar might stipulate that a sentence always consists of two pieces – a noun phrase followed by a verb – and that a noun phrase consists of an article followed by a noun.

</details>

<details><summary>Full source</summary>

We also need a grammar , that is, a set of [[rules]] describing [[how]]
grammatical [[elements]] [[are]] composed from simpler [[elements]].  A very
simple grammar might stipulate that a sentence always consists of [[two]]
pieces – a noun phrase followed by a verb – [[and]] that a noun phrase
consists of an article followed by a noun.  With this grammar, the
sentence “The cat eats” is parsed as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p21 -->

## 4.3.2 · sentence (noun-phrase (article

> [!summary] Takeaway
> (sentence (noun-phrase (article the) (noun cat)) (verb eats))

**Key:** (sentence (noun-phrase (article the) (noun cat)) (verb eats)) The source illustrates sentence (noun-phrase (article.

<details><summary>Brief (verbatim)</summary>

- (sentence (noun-phrase (article the) (noun cat)) (verb eats))

</details>

<details><summary>Full source</summary>

(sentence ([[noun-phrase]] (article the) (noun cat))

          (verb eats))

</details>

```scheme
(sentence (noun-phrase (article the) (noun cat))

          (verb eats))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p22 -->

## 4.3.2 · We can generate

> [!summary] Takeaway
> We can generate such a parse with a simple program that has separate procedures for each of the grammatical rules.

**Key:** We can generate such a parse with a simple program that has separate procedures for each of the grammatical rules. To parse a sentence, we identify its two constituent pieces and return a list of these two elements, tagged with the symbol sentence :

<details><summary>Brief (verbatim)</summary>

- We can generate such a parse with a simple program that has separate procedures for each of the grammatical rules.
- To parse a sentence, we identify its two constituent pieces and return a list of these two elements, tagged with the symbol sentence :

</details>

<details><summary>Full source</summary>

We can generate such a parse with a simple program that has separate
[[procedures]] for each of the grammatical [[rules]].  To parse a sentence, we
identify [[its]] [[two]] constituent pieces [[and]] return a [[list]] of
these [[two]] [[elements]], tagged with the symbol sentence :

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p23 -->

## 4.3.2 · define (parse-sentence) (list

> [!summary] Takeaway
> (define (parse-sentence) (list 'sentence (parse-noun-phrase) (parse-word verbs)))

**Key:** (define (parse-sentence) (list 'sentence (parse-noun-phrase) (parse-word verbs))) The source illustrates define (parse-sentence) (list.

<details><summary>Brief (verbatim)</summary>

- (define (parse-sentence) (list 'sentence (parse-noun-phrase) (parse-word verbs)))

</details>

<details><summary>Full source</summary>

(define ([[parse-sentence]])

  ([[list]] 'sentence

         ([[parse-noun-phrase]])

         ([[parse-word]] verbs)))

</details>

```scheme
(define (parse-sentence)

  (list 'sentence

         (parse-noun-phrase)

         (parse-word verbs)))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p24 -->

## 4.3.2 · A noun phrase

> [!summary] Takeaway
> A noun phrase, similarly, is parsed by finding an article followed by a noun:

**Key:** A noun phrase, similarly, is parsed by finding an article followed by a noun: The source illustrates a noun phrase.

<details><summary>Brief (verbatim)</summary>

- A noun phrase, similarly, is parsed by finding an article followed by a noun:

</details>

<details><summary>Full source</summary>

A noun phrase, [[similarly]], is parsed by finding an article followed by a
noun:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p25 -->

## 4.3.2 · define (parse-noun-phrase) (list

> [!summary] Takeaway
> (define (parse-noun-phrase) (list 'noun-phrase (parse-word articles) (parse-word nouns)))

**Key:** (define (parse-noun-phrase) (list 'noun-phrase (parse-word articles) (parse-word nouns))) The source illustrates define (parse-noun-phrase) (list.

<details><summary>Brief (verbatim)</summary>

- (define (parse-noun-phrase) (list 'noun-phrase (parse-word articles) (parse-word nouns)))

</details>

<details><summary>Full source</summary>

(define ([[parse-noun-phrase]])

  ([[list]] '[[noun-phrase]]

        ([[parse-word]] articles)

        ([[parse-word]] nouns)))

</details>

```scheme
(define (parse-noun-phrase)

  (list 'noun-phrase

        (parse-word articles)

        (parse-word nouns)))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p26 -->

## 4.3.2 · At the lowest

> [!summary] Takeaway
> At the lowest level, parsing boils down to repeatedly checking that the next unparsed word is a member of the list of words for the required part of speech.

**Key:** At the lowest level, parsing boils down to repeatedly checking that the next unparsed word is a member of the list of words for the required part of speech. To implement this, we maintain a global variable *unparsed* , which is the input that has not yet been parsed.

<details><summary>Brief (verbatim)</summary>

- At the lowest level, parsing boils down to repeatedly checking that the next unparsed word is a member of the list of words for the required part of speech.
- To implement this, we maintain a global variable *unparsed* , which is the input that has not yet been parsed.

</details>

<details><summary>Full source</summary>

At the lowest level, parsing boils down to repeatedly checking that
the [[next]] unparsed word is a member of the [[list]] of words for the
required [[part]] of speech.  To [[implement]] this, we maintain a global
variable *unparsed* , which is the input that has not [[yet]] been
parsed.  Each time we [[check]] a word, we require that *unparsed* must be non-[[empty]] [[and]] that it should [[begin]] with a word from the
designated [[list]].  If so, we remove that word from *unparsed* [[and]]
return the word together with [[its]] [[part]] of speech (which is found at
the head of the [[list]]): 51

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p27 -->

## 4.3.2 · define (parse-word word-list

> [!summary] Takeaway
> (define (parse-word word-list) (require (not (null? *unparsed*))) (require (memq (car *unparsed*) (cdr word-list))) (let ((found-word (car *unparsed*))) (set! *unparsed* (cdr *unparsed*)) (list (car word-list) found-word)))

**Key:** (define (parse-word word-list) (require (not (null? *unparsed*))) (require (memq (car *unparsed*) (cdr word-list))) (let ((found-word (car *unparsed*))) (set! *unparsed* (cdr *unparsed*)) (list (car word-list) found-word))) The source illustrates define (parse-word word-list.

<details><summary>Brief (verbatim)</summary>

- (define (parse-word word-list) (require (not (null? *unparsed*))) (require (memq (car *unparsed*) (cdr word-list))) (let ((found-word (car *unparsed*))) (set! *unparsed* (cdr *unparsed*)) (list (car word-list) found-word)))

</details>

<details><summary>Full source</summary>

(define ([[parse-word]] word-[[list]])

  (require (not (null? *unparsed*)))

  (require (memq (car *unparsed*) (cdr word-[[list]])))

  ([[let]] (([[found-word]] (car *unparsed*)))

    (set! *unparsed* (cdr *unparsed*))

    ([[list]] (car word-[[list]]) [[found-word]])))

</details>

```scheme
(define (parse-word word-list)

  (require (not (null? *unparsed*)))

  (require (memq (car *unparsed*) (cdr word-list)))

  (let ((found-word (car *unparsed*)))

    (set! *unparsed* (cdr *unparsed*))

    (list (car word-list) found-word)))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p28 -->

## 4.3.2 · To start the

> [!summary] Takeaway
> To start the parsing, all we need to do is set *unparsed* to be the entire input, try to parse a sentence, and check that nothing is left over:

**Key:** To start the parsing, all we need to do is set *unparsed* to be the entire input, try to parse a sentence, and check that nothing is left over: The source illustrates to start the.

<details><summary>Brief (verbatim)</summary>

- To start the parsing, all we need to do is set *unparsed* to be the entire input, try to parse a sentence, and check that nothing is left over:

</details>

<details><summary>Full source</summary>

To [[start]] the parsing, all we need to do is set *unparsed* to be
the entire input, [[try]] to parse a sentence, [[and]] [[check]] that nothing is
left over:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p29 -->

## 4.3.2 · define *unparsed* '()) (define

> [!summary] Takeaway
> (define *unparsed* '()) (define (parse input) (set! *unparsed* input) (let ((sent (parse-sentence))) (require (null? *unparsed*)) sent))

**Key:** (define *unparsed* '()) (define (parse input) (set! *unparsed* input) (let ((sent (parse-sentence))) (require (null? *unparsed*)) sent)) The source illustrates define *unparsed* '()) (define.

<details><summary>Brief (verbatim)</summary>

- (define *unparsed* '()) (define (parse input) (set! *unparsed* input) (let ((sent (parse-sentence))) (require (null? *unparsed*)) sent))

</details>

<details><summary>Full source</summary>

(define *unparsed* '())
(define (parse input)

  (set! *unparsed* input)

  ([[let]] ((sent ([[parse-sentence]])))

    (require (null? *unparsed*))

    sent))

</details>

```scheme
(define *unparsed* '())
(define (parse input)

  (set! *unparsed* input)

  (let ((sent (parse-sentence)))

    (require (null? *unparsed*))

    sent))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p30 -->

## 4.3.2 · We can now

> [!summary] Takeaway
> We can now try the parser and verify that it works for our simple test sentence:

**Key:** We can now try the parser and verify that it works for our simple test sentence: The source illustrates we can now.

<details><summary>Brief (verbatim)</summary>

- We can now try the parser and verify that it works for our simple test sentence:

</details>

<details><summary>Full source</summary>

We can now [[try]] the parser [[and]] verify that it works for [[our]] simple [[test]]
sentence:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p31 -->

## 4.3.2 · Amb-Eval input: (parse

> [!summary] Takeaway
> ;;; Amb-Eval input: (parse '(the cat eats)) ;;; Starting a new problem ;;; Amb-Eval value: (sentence (noun-phrase (article the) (noun cat)) (verb eats))

**Key:** ;;; Amb-Eval input: (parse '(the cat eats)) ;;; Starting a new problem ;;; Amb-Eval value: (sentence (noun-phrase (article the) (noun cat)) (verb eats)) The source illustrates amb-eval input: (parse.

<details><summary>Brief (verbatim)</summary>

- ;;; Amb-Eval input: (parse '(the cat eats)) ;;; Starting a new problem ;;; Amb-Eval value: (sentence (noun-phrase (article the) (noun cat)) (verb eats))

</details>

<details><summary>Full source</summary>

;;; [[Amb-Eval]] input: (parse '(the cat eats)) ;;; Starting a new problem ;;; [[Amb-Eval]] value: (sentence ([[noun-phrase]] (article the) (noun cat)) (verb eats))

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p32 -->

## 4.3.2 · The amb evaluator

> [!summary] Takeaway
> The amb evaluator is useful here because it is convenient to express the parsing constraints with the aid of require .

**Key:** The amb evaluator is useful here because it is convenient to express the parsing constraints with the aid of require . Automatic search and backtracking really pay off, however, when we consider more complex grammars where there are choices for how the units can be decomposed.

<details><summary>Brief (verbatim)</summary>

- The amb evaluator is useful here because it is convenient to express the parsing constraints with the aid of require .
- Automatic search and backtracking really pay off, however, when we consider more complex grammars where there are choices for how the units can be decomposed.

</details>

<details><summary>Full source</summary>

The [[amb]] evaluator is useful [[here]] because it is convenient to
express the parsing [[constraints]] with the aid of require .
Automatic search [[and]] backtracking really pay off, however, when we
consider more complex grammars where there [[are]] choices for [[how]] the
units can be decomposed.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p33 -->

## 4.3.2 · Let's add

> [!summary] Takeaway
> Let's add to our grammar a list of prepositions:

**Key:** Let's add to our grammar a list of prepositions: The source illustrates let's add.

<details><summary>Brief (verbatim)</summary>

- Let's add to our grammar a list of prepositions:

</details>

<details><summary>Full source</summary>

[[Let]]'s [[add]] to [[our]] grammar a [[list]] of prepositions:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p34 -->

## 4.3.2 · define prepositions '(prep

> [!summary] Takeaway
> (define prepositions '(prep for to in by with))

**Key:** (define prepositions '(prep for to in by with)) The source illustrates define prepositions '(prep.

<details><summary>Brief (verbatim)</summary>

- (define prepositions '(prep for to in by with))

</details>

<details><summary>Full source</summary>

(define prepositions '(prep for to in by with))

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p35 -->

## 4.3.2 · and define a

> [!summary] Takeaway
> and define a prepositional phrase (e.g., “for the cat”) to be a preposition followed by a noun phrase:

**Key:** and define a prepositional phrase (e.g., “for the cat”) to be a preposition followed by a noun phrase: The source illustrates and define a.

<details><summary>Brief (verbatim)</summary>

- and define a prepositional phrase (e.g., “for the cat”) to be a preposition followed by a noun phrase:

</details>

<details><summary>Full source</summary>

[[and]] define a prepositional phrase (e.g., “for the cat”) to be
a preposition followed by a noun phrase:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p36 -->

## 4.3.2 · define (parse-prepositional-phrase) (list

> [!summary] Takeaway
> (define (parse-prepositional-phrase) (list 'prep-phrase (parse-word prepositions) (parse-noun-phrase)))

**Key:** (define (parse-prepositional-phrase) (list 'prep-phrase (parse-word prepositions) (parse-noun-phrase))) The source illustrates define (parse-prepositional-phrase) (list.

<details><summary>Brief (verbatim)</summary>

- (define (parse-prepositional-phrase) (list 'prep-phrase (parse-word prepositions) (parse-noun-phrase)))

</details>

<details><summary>Full source</summary>

(define ([[parse-prepositional-phrase]])

  ([[list]] '[[prep-phrase]]

        ([[parse-word]] prepositions)

        ([[parse-noun-phrase]])))

</details>

```scheme
(define (parse-prepositional-phrase)

  (list 'prep-phrase

        (parse-word prepositions)

        (parse-noun-phrase)))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p37 -->

## 4.3.2 · Now we can

> [!summary] Takeaway
> Now we can define a sentence to be a noun phrase followed by a verb phrase, where a verb phrase can be either a verb or a verb phrase extended by a prepositional phrase: 52

**Key:** Now we can define a sentence to be a noun phrase followed by a verb phrase, where a verb phrase can be either a verb or a verb phrase extended by a prepositional phrase: 52 The source illustrates now we can.

<details><summary>Brief (verbatim)</summary>

- Now we can define a sentence to be a noun phrase followed by a verb phrase, where a verb phrase can be either a verb or a verb phrase extended by a prepositional phrase: 52

</details>

<details><summary>Full source</summary>

Now we can define a sentence to be a noun phrase followed by a verb
phrase, where a verb phrase can be [[either]] a verb or a verb phrase
extended by a prepositional phrase: 52

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p38 -->

## 4.3.2 · define (parse-sentence) (list

> [!summary] Takeaway
> (define (parse-sentence) (list 'sentence (parse-noun-phrase) (parse-verb-phrase))) (define (parse-verb-phrase) (define (maybe-extend verb-phrase) (amb verb-phrase (maybe-extend (list 'verb-phrase verb-phrase (parse-prepositional-phrase))))) (maybe-extend (parse-word verbs)))

**Key:** (define (parse-sentence) (list 'sentence (parse-noun-phrase) (parse-verb-phrase))) (define (parse-verb-phrase) (define (maybe-extend verb-phrase) (amb verb-phrase (maybe-extend (list 'verb-phrase verb-phrase (parse-prepositional-phrase))))) (maybe-extend (parse-word verbs))) The source illustrates define (parse-sentence) (list.

<details><summary>Brief (verbatim)</summary>

- (define (parse-sentence) (list 'sentence (parse-noun-phrase) (parse-verb-phrase))) (define (parse-verb-phrase) (define (maybe-extend verb-phrase) (amb verb-phrase (maybe-extend (list 'verb-phrase verb-phrase (parse-prepositional-phrase))))) (maybe-extend (parse-word verbs)))

</details>

<details><summary>Full source</summary>

(define ([[parse-sentence]])

  ([[list]] 'sentence

         ([[parse-noun-phrase]])

         ([[parse-verb-phrase]])))

(define ([[parse-verb-phrase]])

  (define ([[maybe-extend]] verb-phrase)

    ([[amb]] verb-phrase

         ([[maybe-extend]] ([[list]] 'verb-phrase

                             verb-phrase

                             ([[parse-prepositional-phrase]])))))

  ([[maybe-extend]] ([[parse-word]] verbs)))

</details>

```scheme
(define (parse-sentence)

  (list 'sentence

         (parse-noun-phrase)

         (parse-verb-phrase)))

(define (parse-verb-phrase)

  (define (maybe-extend verb-phrase)

    (amb verb-phrase

         (maybe-extend (list 'verb-phrase

                             verb-phrase

                             (parse-prepositional-phrase)))))

  (maybe-extend (parse-word verbs)))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p39 -->

## 4.3.2 · While we're

> [!summary] Takeaway
> While we're at it, we can also elaborate the definition of noun phrases to permit such things as “a cat in the class.” What we used to call a noun phrase, we'll now call a simple noun phrase, and a noun phrase will now be either a simple noun phrase or a noun phrase extended by a prepositional phrase:

**Key:** While we're at it, we can also elaborate the definition of noun phrases to permit such things as “a cat in the class.” What we used to call a noun phrase, we'll now call a simple noun phrase, and a noun phrase will now be either a simple noun phrase or a noun phrase extended by a prepositional phrase: The source illustrates while we're.

<details><summary>Brief (verbatim)</summary>

- While we're at it, we can also elaborate the definition of noun phrases to permit such things as “a cat in the class.” What we used to call a noun phrase, we'll now call a simple noun phrase, and a noun phrase will now be either a simple noun phrase or a noun phrase extended by a prepositional phrase:

</details>

<details><summary>Full source</summary>

While we're at it, we can also elaborate the definition of noun
phrases to permit such things as “a cat in the class.”  What we used
to [[call]] a noun phrase, we'll now [[call]] a simple noun phrase, [[and]] a noun
phrase will now be [[either]] a simple noun phrase or a noun phrase
extended by a prepositional phrase:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p40 -->

## 4.3.2 · define (parse-simple-noun-phrase) (list

> [!summary] Takeaway
> (define (parse-simple-noun-phrase) (list 'simple-noun-phrase (parse-word articles) (parse-word nouns))) (define (parse-noun-phrase) (define (maybe-extend noun-phrase) (amb noun-phrase (maybe-extend (list 'noun-phrase noun-phrase (parse-prepositional-phrase))))) (maybe-extend (parse-simple-noun-phrase)))

**Key:** (define (parse-simple-noun-phrase) (list 'simple-noun-phrase (parse-word articles) (parse-word nouns))) (define (parse-noun-phrase) (define (maybe-extend noun-phrase) (amb noun-phrase (maybe-extend (list 'noun-phrase noun-phrase (parse-prepositional-phrase))))) (maybe-extend (parse-simple-noun-phrase))) The source illustrates define (parse-simple-noun-phrase) (list.

<details><summary>Brief (verbatim)</summary>

- (define (parse-simple-noun-phrase) (list 'simple-noun-phrase (parse-word articles) (parse-word nouns))) (define (parse-noun-phrase) (define (maybe-extend noun-phrase) (amb noun-phrase (maybe-extend (list 'noun-phrase noun-phrase (parse-prepositional-phrase))))) (maybe-extend (parse-simple-noun-phrase)))

</details>

<details><summary>Full source</summary>

(define (parse-[[simple-noun-phrase]])

  ([[list]] '[[simple-noun-phrase]]

        ([[parse-word]] articles)

        ([[parse-word]] nouns)))

(define ([[parse-noun-phrase]])

  (define ([[maybe-extend]] [[noun-phrase]])

    ([[amb]] [[noun-phrase]]

         ([[maybe-extend]] ([[list]] '[[noun-phrase]]

                             [[noun-phrase]]

                             ([[parse-prepositional-phrase]])))))

  ([[maybe-extend]] (parse-[[simple-noun-phrase]])))

</details>

```scheme
(define (parse-simple-noun-phrase)

  (list 'simple-noun-phrase

        (parse-word articles)

        (parse-word nouns)))

(define (parse-noun-phrase)

  (define (maybe-extend noun-phrase)

    (amb noun-phrase

         (maybe-extend (list 'noun-phrase

                             noun-phrase

                             (parse-prepositional-phrase)))))

  (maybe-extend (parse-simple-noun-phrase)))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p41 -->

## 4.3.2 · Our new grammar

> [!summary] Takeaway
> Our new grammar lets us parse more complex sentences.

**Key:** Our new grammar lets us parse more complex sentences. For example

<details><summary>Brief (verbatim)</summary>

- Our new grammar lets us parse more complex sentences.
- For example

</details>

<details><summary>Full source</summary>

[[Our]] new grammar lets us parse more complex sentences.  For example

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p42 -->

## 4.3.2 · parse '(the student

> [!summary] Takeaway
> (parse '(the student with the cat sleeps in the class))

**Key:** (parse '(the student with the cat sleeps in the class)) The source illustrates parse '(the student.

<details><summary>Brief (verbatim)</summary>

- (parse '(the student with the cat sleeps in the class))

</details>

<details><summary>Full source</summary>

(parse '(the student with the cat sleeps in the class))

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p43 -->

## 4.3.2 · produces

> [!summary] Takeaway
> produces

**Key:** produces The source illustrates produces.

<details><summary>Brief (verbatim)</summary>

- produces

</details>

<details><summary>Full source</summary>

produces

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p44 -->

## 4.3.2 · sentence (noun-phrase (simple-noun-phrase

> [!summary] Takeaway
> (sentence (noun-phrase (simple-noun-phrase (article the) (noun student)) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))) (verb-phrase (verb sleeps) (prep-phrase (prep in) (simple-noun-phrase (article the) (noun class)))))

**Key:** (sentence (noun-phrase (simple-noun-phrase (article the) (noun student)) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))) (verb-phrase (verb sleeps) (prep-phrase (prep in) (simple-noun-phrase (article the) (noun class))))) The source illustrates sentence (noun-phrase (simple-noun-phrase.

<details><summary>Brief (verbatim)</summary>

- (sentence (noun-phrase (simple-noun-phrase (article the) (noun student)) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))) (verb-phrase (verb sleeps) (prep-phrase (prep in) (simple-noun-phrase (article the) (noun class)))))

</details>

<details><summary>Full source</summary>

(sentence

 ([[noun-phrase]]

  ([[simple-noun-phrase]] (article the) (noun student))

  ([[prep-phrase]] (prep with)

               ([[simple-noun-phrase]]

                (article the) (noun cat))))

 (verb-phrase

  (verb sleeps)

  ([[prep-phrase]] (prep in)

               ([[simple-noun-phrase]]

                (article the) (noun class)))))

</details>

```scheme
(sentence

 (noun-phrase

  (simple-noun-phrase (article the) (noun student))

  (prep-phrase (prep with)

               (simple-noun-phrase

                (article the) (noun cat))))

 (verb-phrase

  (verb sleeps)

  (prep-phrase (prep in)

               (simple-noun-phrase

                (article the) (noun class)))))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p45 -->

## 4.3.2 · Observe that a

> [!summary] Takeaway
> Observe that a given input may have more than one legal parse.

**Key:** Observe that a given input may have more than one legal parse. In the sentence “The professor lectures to the student with the cat,” it may be that the professor is lecturing with the cat, or that the student has the cat.

<details><summary>Brief (verbatim)</summary>

- Observe that a given input may have more than one legal parse.
- In the sentence “The professor lectures to the student with the cat,” it may be that the professor is lecturing with the cat, or that the student has the cat.

</details>

<details><summary>Full source</summary>

Observe that a [[given]] input may have more than [[one]] legal parse.  In
the sentence “The professor lectures to the student with the cat,”
it may be that the professor is lecturing with the cat, or that the
student has the cat.  [[Our]] [[nondeterministic]] program finds [[both]]
possibilities:

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p46 -->

## 4.3.2 · parse '(the professor

> [!summary] Takeaway
> (parse '(the professor lectures to the student with the cat))

**Key:** (parse '(the professor lectures to the student with the cat)) The source illustrates parse '(the professor.

<details><summary>Brief (verbatim)</summary>

- (parse '(the professor lectures to the student with the cat))

</details>

<details><summary>Full source</summary>

(parse '(the professor lectures to the student with the cat))

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p47 -->

## 4.3.2 · produces

> [!summary] Takeaway
> produces

**Key:** produces The source illustrates produces.

<details><summary>Brief (verbatim)</summary>

- produces

</details>

<details><summary>Full source</summary>

produces

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p48 -->

## 4.3.2 · sentence (simple-noun-phrase (article

> [!summary] Takeaway
> (sentence (simple-noun-phrase (article the) (noun professor)) (verb-phrase (verb-phrase (verb lectures) (prep-phrase (prep to) (simple-noun-phrase (article the) (noun student)))) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))))

**Key:** (sentence (simple-noun-phrase (article the) (noun professor)) (verb-phrase (verb-phrase (verb lectures) (prep-phrase (prep to) (simple-noun-phrase (article the) (noun student)))) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat))))) The source illustrates sentence (simple-noun-phrase (article.

<details><summary>Brief (verbatim)</summary>

- (sentence (simple-noun-phrase (article the) (noun professor)) (verb-phrase (verb-phrase (verb lectures) (prep-phrase (prep to) (simple-noun-phrase (article the) (noun student)))) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))))

</details>

<details><summary>Full source</summary>

(sentence

 ([[simple-noun-phrase]] (article the) (noun professor))

 (verb-phrase

  (verb-phrase

   (verb lectures)

   ([[prep-phrase]] (prep to)

                ([[simple-noun-phrase]]

                 (article the) (noun student))))

  ([[prep-phrase]] (prep with)

               ([[simple-noun-phrase]]

                (article the) (noun cat)))))

</details>

```scheme
(sentence

 (simple-noun-phrase (article the) (noun professor))

 (verb-phrase

  (verb-phrase

   (verb lectures)

   (prep-phrase (prep to)

                (simple-noun-phrase

                 (article the) (noun student))))

  (prep-phrase (prep with)

               (simple-noun-phrase

                (article the) (noun cat)))))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p49 -->

## 4.3.2 · Asking the evaluator

> [!summary] Takeaway
> Asking the evaluator to try again yields

**Key:** Asking the evaluator to try again yields The source illustrates asking the evaluator.

<details><summary>Brief (verbatim)</summary>

- Asking the evaluator to try again yields

</details>

<details><summary>Full source</summary>

Asking the evaluator to [[try]] [[again]] yields

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p50 -->

## 4.3.2 · sentence (simple-noun-phrase (article

> [!summary] Takeaway
> (sentence (simple-noun-phrase (article the) (noun professor)) (verb-phrase (verb lectures) (prep-phrase (prep to) (noun-phrase (simple-noun-phrase (article the) (noun student)) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))))))

**Key:** (sentence (simple-noun-phrase (article the) (noun professor)) (verb-phrase (verb lectures) (prep-phrase (prep to) (noun-phrase (simple-noun-phrase (article the) (noun student)) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat))))))) The source illustrates sentence (simple-noun-phrase (article.

<details><summary>Brief (verbatim)</summary>

- (sentence (simple-noun-phrase (article the) (noun professor)) (verb-phrase (verb lectures) (prep-phrase (prep to) (noun-phrase (simple-noun-phrase (article the) (noun student)) (prep-phrase (prep with) (simple-noun-phrase (article the) (noun cat)))))))

</details>

<details><summary>Full source</summary>

(sentence

 ([[simple-noun-phrase]] (article the) (noun professor))

 (verb-phrase

  (verb lectures)

  ([[prep-phrase]] (prep to)

               ([[noun-phrase]]

                ([[simple-noun-phrase]]

                 (article the) (noun student))

                ([[prep-phrase]] (prep with)

                             ([[simple-noun-phrase]]

                              (article the) (noun cat)))))))

</details>

```scheme
(sentence

 (simple-noun-phrase (article the) (noun professor))

 (verb-phrase

  (verb lectures)

  (prep-phrase (prep to)

               (noun-phrase

                (simple-noun-phrase

                 (article the) (noun student))

                (prep-phrase (prep with)

                             (simple-noun-phrase

                              (article the) (noun cat)))))))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p51 -->

## 4.3.2 · Exercise 4.45

> [!summary] Takeaway
> Exercise 4.45.

**Key:** Exercise 4.45. With the grammar given above, the following sentence can be parsed in five different ways: “The professor lectures to the student in the class with the cat.” Give the five parses and explain the differences in shades of meaning among them.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.45.
- With the grammar given above, the following sentence can be parsed in five different ways: “The professor lectures to the student in the class with the cat.” Give the five parses and explain the differences in shades of meaning among them.

</details>

<details><summary>Full source</summary>

Exercise 4.45. With the grammar [[given]] above, the following sentence can be parsed in
five different ways:
“The professor lectures to the student in the class with the cat.”
[[Give]] the five parses [[and]] [[explain]] the differences in shades of
meaning [[among]] them.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p52 -->

## 4.3.2 · Exercise 4.46

> [!summary] Takeaway
> Exercise 4.46.

**Key:** Exercise 4.46. The evaluators in sections 4.1 and 4.2 do not determine what order operands are evaluated in.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.46.
- The evaluators in sections 4.1 and 4.2 do not determine what order operands are evaluated in.

</details>

<details><summary>Full source</summary>

Exercise 4.46. The evaluators in sections 4.1 [[and]] 4.2 do not [[determine]] what order operands [[are]] evaluated in.
We will [[see]] that the [[amb]] evaluator evaluates them from left to right.
[[Explain]] [[why]] [[our]] parsing program wouldn't work if the operands were evaluated
in some other order.

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p53 -->

## 4.3.2 · Exercise 4.47

> [!summary] Takeaway
> Exercise 4.47.

**Key:** Exercise 4.47. Louis Reasoner suggests that, since a verb phrase is either a verb or a verb phrase followed by a prepositional phrase, it would be much more straightforward to define the procedure parse-verb-phrase as follows (and similarly for noun phrases):

<details><summary>Brief (verbatim)</summary>

- Exercise 4.47.
- Louis Reasoner suggests that, since a verb phrase is either a verb or a verb phrase followed by a prepositional phrase, it would be much more straightforward to define the procedure parse-verb-phrase as follows (and similarly for noun phrases):

</details>

<details><summary>Full source</summary>

Exercise 4.47. [[Louis Reasoner]] suggests that, [[since]] a verb phrase is [[either]] a verb or
a verb phrase followed by a prepositional phrase, it would be much more
straightforward to define the procedure [[parse-verb-phrase]] as
follows ([[and]] [[similarly]] for noun phrases):

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p54 -->

## 4.3.2 · define (parse-verb-phrase) (amb

> [!summary] Takeaway
> (define (parse-verb-phrase) (amb (parse-word verbs) (list 'verb-phrase (parse-verb-phrase) (parse-prepositional-phrase))))

**Key:** (define (parse-verb-phrase) (amb (parse-word verbs) (list 'verb-phrase (parse-verb-phrase) (parse-prepositional-phrase)))) The source illustrates define (parse-verb-phrase) (amb.

<details><summary>Brief (verbatim)</summary>

- (define (parse-verb-phrase) (amb (parse-word verbs) (list 'verb-phrase (parse-verb-phrase) (parse-prepositional-phrase))))

</details>

<details><summary>Full source</summary>

(define ([[parse-verb-phrase]])

  ([[amb]] ([[parse-word]] verbs)

       ([[list]] 'verb-phrase

             ([[parse-verb-phrase]])

             ([[parse-prepositional-phrase]]))))

</details>

```scheme
(define (parse-verb-phrase)

  (amb (parse-word verbs)

       (list 'verb-phrase

             (parse-verb-phrase)

             (parse-prepositional-phrase))))
```

<!-- uri: book://sicp/ch4/sec4.3.2/p55 -->

## 4.3.2 · Does this work?

> [!summary] Takeaway
> Does this work?

**Key:** Does this work? Does the program's behavior change if we interchange the order of expressions in the amb ?

<details><summary>Brief (verbatim)</summary>

- Does this work?
- Does the program's behavior change if we interchange the order of expressions in the amb ?

</details>

<details><summary>Full source</summary>

[[Does]] this work?  [[Does]] the program's behavior [[change]] if we interchange
the order of expressions in the [[amb]] ?

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p56 -->

## 4.3.2 · Exercise 4.48

> [!summary] Takeaway
> Exercise 4.48.

**Key:** Exercise 4.48. Extend the grammar given above to handle more complex sentences.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.48.
- Extend the grammar given above to handle more complex sentences.

</details>

<details><summary>Full source</summary>

Exercise 4.48. [[Extend]] the grammar [[given]] above to handle more complex sentences.  For
example, [[you]] could [[extend]] noun phrases [[and]] verb phrases to include
adjectives [[and]] adverbs, or [[you]] could handle [[compound]] sentences. 53

</details>

<!-- uri: book://sicp/ch4/sec4.3.2/p57 -->

## 4.3.2 · Exercise 4.49

> [!summary] Takeaway
> Exercise 4.49.

**Key:** Exercise 4.49. Alyssa P.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.49.
- Alyssa P.

</details>

<details><summary>Full source</summary>

Exercise 4.49. [[Alyssa]] P. [[Hacker]] is more interested in generating interesting
sentences than in parsing them.  She reasons that by simply changing
the procedure [[parse-word]] so that it ignores the “input
sentence” [[and]] [[instead]] always succeeds [[and]] generates an appropriate
word, we can [[use]] the [[programs]] we had built for parsing to do
generation [[instead]].  [[Implement]] [[Alyssa]]'s idea, [[and]] [[show]] the first
half-dozen or so sentences generated. 54

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p1 -->

## 4.3.3 · The evaluation of

> [!summary] Takeaway
> The evaluation of an ordinary Scheme expression may return a value, may never terminate, or may signal an error.

**Key:** The evaluation of an ordinary Scheme expression may return a value, may never terminate, or may signal an error. In nondeterministic Scheme the evaluation of an expression may in addition result in the discovery of a dead end, in which case evaluation must backtrack to a previous choice point.

<details><summary>Brief (verbatim)</summary>

- The evaluation of an ordinary Scheme expression may return a value, may never terminate, or may signal an error.
- In nondeterministic Scheme the evaluation of an expression may in addition result in the discovery of a dead end, in which case evaluation must backtrack to a previous choice point.

</details>

<details><summary>Full source</summary>

The [[evaluation]] of an ordinary [[Scheme]] expression may return a value,
may never terminate, or may signal an [[error]].  In [[nondeterministic]]
[[Scheme]] the [[evaluation]] of an expression may in [[addition]] result in the
discovery of a dead end, in which case [[evaluation]] must backtrack to a previous
choice point.  The interpretation of [[nondeterministic]] [[Scheme]] is
complicated by this extra case.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p2 -->

## 4.3.3 · We will construct

> [!summary] Takeaway
> We will construct the amb evaluator for nondeterministic Scheme by modifying the analyzing evaluator of section 4.1.7 .

**Key:** We will construct the amb evaluator for nondeterministic Scheme by modifying the analyzing evaluator of section 4.1.7 . 55 As in the analyzing evaluator, evaluation of an expression is accomplished by calling an execution procedure produced by analysis of that expression.

<details><summary>Brief (verbatim)</summary>

- We will construct the amb evaluator for nondeterministic Scheme by modifying the analyzing evaluator of section 4.1.7 .
- 55 As in the analyzing evaluator, evaluation of an expression is accomplished by calling an execution procedure produced by analysis of that expression.

</details>

<details><summary>Full source</summary>

We will construct the [[amb]] evaluator for [[nondeterministic]] [[Scheme]]
by modifying the analyzing evaluator of [[section]] 4.1.7 . 55 As in the analyzing evaluator, [[evaluation]] of an expression is
accomplished by [[calling]] an [[execution]] procedure produced by analysis of
that expression.  The difference between the interpretation of ordinary
[[Scheme]] [[and]] the interpretation of [[nondeterministic]] [[Scheme]] will be entirely
in the [[execution]] [[procedures]].

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p3 -->

## 4.3.3 · Recall that the

> [!summary] Takeaway
> Recall that the execution procedures for the ordinary evaluator take one argument: the environment of execution.

**Key:** Recall that the execution procedures for the ordinary evaluator take one argument: the environment of execution. In contrast, the execution procedures in the amb evaluator take three arguments: the environment, and two procedures called continuation procedures .

<details><summary>Brief (verbatim)</summary>

- Recall that the execution procedures for the ordinary evaluator take one argument: the environment of execution.
- In contrast, the execution procedures in the amb evaluator take three arguments: the environment, and two procedures called continuation procedures .

</details>

<details><summary>Full source</summary>

[[Recall]] that the [[execution]] [[procedures]] for the ordinary evaluator take
[[one]] [[argument]]: the environment of [[execution]].  In [[contrast]], the
[[execution]] [[procedures]] in the [[amb]] evaluator take three arguments:
the environment, [[and]] [[two]] [[procedures]] called continuation
[[procedures]] .  The [[evaluation]] of an expression will finish by [[calling]]
[[one]] of these [[two]] continuations: If the [[evaluation]] results in a value,
the success continuation is called with that value; if the
[[evaluation]] results in the discovery of a dead end, the [[failure]]
continuation is called.  [[Constructing]] [[and]] [[calling]] appropriate
continuations is the mechanism by which the [[nondeterministic]] evaluator
implements backtracking.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p4 -->

## 4.3.3 · It is the

> [!summary] Takeaway
> It is the job of the success continuation to receive a value and proceed with the computation.

**Key:** It is the job of the success continuation to receive a value and proceed with the computation. Along with that value, the success continuation is passed another failure continuation, which is to be called subsequently if the use of that value leads to a dead end.

<details><summary>Brief (verbatim)</summary>

- It is the job of the success continuation to receive a value and proceed with the computation.
- Along with that value, the success continuation is passed another failure continuation, which is to be called subsequently if the use of that value leads to a dead end.

</details>

<details><summary>Full source</summary>

It is the job of the success continuation to [[receive]] a value [[and]]
proceed with the [[computation]].  Along with that value, the success
continuation is passed [[another]] [[failure]] continuation, which is to be
called subsequently if the [[use]] of that value leads to a dead end.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p5 -->

## 4.3.3 · It is the

> [!summary] Takeaway
> It is the job of the failure continuation to try another branch of the nondeterministic process.

**Key:** It is the job of the failure continuation to try another branch of the nondeterministic process. The essence of the nondeterministic language is in the fact that expressions may represent choices among alternatives.

<details><summary>Brief (verbatim)</summary>

- It is the job of the failure continuation to try another branch of the nondeterministic process.
- The essence of the nondeterministic language is in the fact that expressions may represent choices among alternatives.

</details>

<details><summary>Full source</summary>

It is the job of the [[failure]] continuation to [[try]] [[another]] [[branch]] of the
[[nondeterministic]] process.  The essence of the [[nondeterministic]]
language is in the fact that expressions may represent choices [[among]]
alternatives.  The [[evaluation]] of such an expression must proceed with
[[one]] of the indicated alternative choices, [[even]] though it is not known
in advance which choices will lead to acceptable results.  To deal
with this, the evaluator picks [[one]] of the alternatives [[and]] passes this
value to the success continuation.  Together with this value, the
evaluator constructs [[and]] passes along a [[failure]] continuation that can
be called later to [[choose]] a different alternative.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p6 -->

## 4.3.3 · A failure is

> [!summary] Takeaway
> A failure is triggered during evaluation (that is, a failure continuation is called) when a user program explicitly rejects the current line of attack (for example, a call to require may result in execution of (amb) , an expression that always fails – see section 4.3.1 ).

**Key:** A failure is triggered during evaluation (that is, a failure continuation is called) when a user program explicitly rejects the current line of attack (for example, a call to require may result in execution of (amb) , an expression that always fails – see section 4.3.1 ). The failure continuation in hand at that point will cause the most recent choice point to choose another alternative.

<details><summary>Brief (verbatim)</summary>

- A failure is triggered during evaluation (that is, a failure continuation is called) when a user program explicitly rejects the current line of attack (for example, a call to require may result in execution of (amb) , an expression that always fails – see section 4.3.1 ).
- The failure continuation in hand at that point will cause the most recent choice point to choose another alternative.

</details>

<details><summary>Full source</summary>

A [[failure]] is triggered during [[evaluation]] (that is, a [[failure]]
continuation is called) when a user program explicitly rejects the
current line of attack (for example, a [[call]] to require may
result in [[execution]] of ([[amb]]) , an expression that always
fails – [[see]] [[section]] 4.3.1 ).  The [[failure]] continuation in hand
at that point will cause the most recent choice point to [[choose]]
[[another]] alternative.  If there [[are]] no more alternatives to be
considered at that choice point, a [[failure]] at an [[earlier]] choice point
is triggered, [[and]] so on.  [[Failure]] continuations [[are]] also invoked by
the driver loop in response to a [[try-again]] request, to [[find]]
[[another]] value of the expression.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p7 -->

## 4.3.3 · In addition, if

> [!summary] Takeaway
> In addition, if a side-effect operation (such as assignment to a variable) occurs on a branch of the process resulting from a choice, it may be necessary, when the process finds a dead end, to undo the side effect before making a new choice.

**Key:** In addition, if a side-effect operation (such as assignment to a variable) occurs on a branch of the process resulting from a choice, it may be necessary, when the process finds a dead end, to undo the side effect before making a new choice. This is accomplished by having the side-effect operation produce a failure continuation that undoes the side effect and propagates the failure.

<details><summary>Brief (verbatim)</summary>

- In addition, if a side-effect operation (such as assignment to a variable) occurs on a branch of the process resulting from a choice, it may be necessary, when the process finds a dead end, to undo the side effect before making a new choice.
- This is accomplished by having the side-effect operation produce a failure continuation that undoes the side effect and propagates the failure.

</details>

<details><summary>Full source</summary>

In [[addition]], if a side-effect operation (such as [[assignment]] to a
variable) occurs on a [[branch]] of the process resulting from a choice,
it may be necessary, when the process finds a dead end, to undo the
side effect [[before]] making a new choice.  This is accomplished by
[[having]] the side-effect operation [[produce]] a [[failure]] continuation that
undoes the side effect [[and]] propagates the [[failure]].

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p8 -->

## 4.3.3 · In summary, failure

> [!summary] Takeaway
> In summary, failure continuations are constructed by

**Key:** In summary, failure continuations are constructed by The source illustrates in summary, failure.

<details><summary>Brief (verbatim)</summary>

- In summary, failure continuations are constructed by

</details>

<details><summary>Full source</summary>

In summary, [[failure]] continuations [[are]] constructed by

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p9 -->

## 4.3.3 · amb expressions – to

> [!summary] Takeaway
> amb expressions – to provide a mechanism to make alternative choices if the current choice made by the amb expression leads to a dead end;

**Key:** amb expressions – to provide a mechanism to make alternative choices if the current choice made by the amb expression leads to a dead end; The source illustrates amb expressions – to.

<details><summary>Brief (verbatim)</summary>

- amb expressions – to provide a mechanism to make alternative choices if the current choice made by the amb expression leads to a dead end;

</details>

<details><summary>Full source</summary>

[[amb]] expressions – to provide a mechanism to [[make]]
alternative choices if the current choice made by the [[amb]] expression leads to a dead end;

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p10 -->

## 4.3.3 · the top-level driver

> [!summary] Takeaway
> the top-level driver – to provide a mechanism to report failure when the choices are exhausted;

**Key:** the top-level driver – to provide a mechanism to report failure when the choices are exhausted; The source illustrates the top-level driver.

<details><summary>Brief (verbatim)</summary>

- the top-level driver – to provide a mechanism to report failure when the choices are exhausted;

</details>

<details><summary>Full source</summary>

the [[top-level]] driver – to provide a mechanism to report [[failure]]
when the choices [[are]] exhausted;

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p11 -->

## 4.3.3 · assignments – to intercept

> [!summary] Takeaway
> assignments – to intercept failures and undo assignments during backtracking.

**Key:** assignments – to intercept failures and undo assignments during backtracking. The source illustrates assignments – to intercept.

<details><summary>Brief (verbatim)</summary>

- assignments – to intercept failures and undo assignments during backtracking.

</details>

<details><summary>Full source</summary>

[[assignments]] – to intercept failures [[and]] undo [[assignments]]
during backtracking.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p12 -->

## 4.3.3 · Failures are initiated

> [!summary] Takeaway
> Failures are initiated only when a dead end is encountered.

**Key:** Failures are initiated only when a dead end is encountered. This occurs

<details><summary>Brief (verbatim)</summary>

- Failures are initiated only when a dead end is encountered.
- This occurs

</details>

<details><summary>Full source</summary>

Failures [[are]] initiated only when a dead end is encountered.
This occurs

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p13 -->

## 4.3.3 · if the user

> [!summary] Takeaway
> if the user program executes (amb) ;

**Key:** if the user program executes (amb) ; The source illustrates if the user.

<details><summary>Brief (verbatim)</summary>

- if the user program executes (amb) ;

</details>

<details><summary>Full source</summary>

if the user program executes ([[amb]]) ;

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p14 -->

## 4.3.3 · if the user

> [!summary] Takeaway
> if the user types try-again at the top-level driver.

**Key:** if the user types try-again at the top-level driver. The source illustrates if the user.

<details><summary>Brief (verbatim)</summary>

- if the user types try-again at the top-level driver.

</details>

<details><summary>Full source</summary>

if the user types [[try-again]] at the [[top-level]] driver.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p15 -->

## 4.3.3 · Failure continuations are

> [!summary] Takeaway
> Failure continuations are also called during processing of a failure:

**Key:** Failure continuations are also called during processing of a failure: The source illustrates failure continuations are.

<details><summary>Brief (verbatim)</summary>

- Failure continuations are also called during processing of a failure:

</details>

<details><summary>Full source</summary>

[[Failure]] continuations [[are]] also called during processing of a [[failure]]:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p16 -->

## 4.3.3 · When the failure

> [!summary] Takeaway
> When the failure continuation created by an assignment finishes undoing a side effect, it calls the failure continuation it intercepted, in order to propagate the failure back to the choice point that led to this assignment or to the top level.

**Key:** When the failure continuation created by an assignment finishes undoing a side effect, it calls the failure continuation it intercepted, in order to propagate the failure back to the choice point that led to this assignment or to the top level. The source illustrates when the failure.

<details><summary>Brief (verbatim)</summary>

- When the failure continuation created by an assignment finishes undoing a side effect, it calls the failure continuation it intercepted, in order to propagate the failure back to the choice point that led to this assignment or to the top level.

</details>

<details><summary>Full source</summary>

When the [[failure]] continuation created by an [[assignment]] finishes
undoing a side effect, it [[calls]] the [[failure]] continuation it intercepted,
in order to propagate the [[failure]] back to the choice point that
led to this [[assignment]] or to the top level.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p17 -->

## 4.3.3 · When the failure

> [!summary] Takeaway
> When the failure continuation for an amb runs out of choices, it calls the failure continuation that was originally given to the amb , in order to propagate the failure back to the previous choice point or to the top level.

**Key:** When the failure continuation for an amb runs out of choices, it calls the failure continuation that was originally given to the amb , in order to propagate the failure back to the previous choice point or to the top level. The source illustrates when the failure.

<details><summary>Brief (verbatim)</summary>

- When the failure continuation for an amb runs out of choices, it calls the failure continuation that was originally given to the amb , in order to propagate the failure back to the previous choice point or to the top level.

</details>

<details><summary>Full source</summary>

When the [[failure]] continuation for an [[amb]] runs out of choices,
it [[calls]] the [[failure]] continuation that was originally [[given]] to the [[amb]] ,
in order to propagate the [[failure]] back to the previous choice point
or to the top level.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p18 -->

## 4.3.3 · The syntax- and

> [!summary] Takeaway
> The syntax- and data-representation procedures for the amb evaluator, and also the basic analyze procedure, are identical to those in the evaluator of section 4.1.7 , except for the fact that we need additional syntax procedures to recognize the amb special form: 56

**Key:** The syntax- and data-representation procedures for the amb evaluator, and also the basic analyze procedure, are identical to those in the evaluator of section 4.1.7 , except for the fact that we need additional syntax procedures to recognize the amb special form: 56 The source illustrates the syntax- and.

<details><summary>Brief (verbatim)</summary>

- The syntax- and data-representation procedures for the amb evaluator, and also the basic analyze procedure, are identical to those in the evaluator of section 4.1.7 , except for the fact that we need additional syntax procedures to recognize the amb special form: 56

</details>

<details><summary>Full source</summary>

The syntax- [[and]] [[data]]-representation [[procedures]] for the [[amb]] evaluator, [[and]] also the basic [[analyze]] procedure, [[are]] identical
to those in the evaluator of [[section]] 4.1.7 ,
except for the fact that we need [[additional]] syntax [[procedures]] to
recognize the [[amb]] special form: 56

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p19 -->

## 4.3.3 · define (amb? exp

> [!summary] Takeaway
> (define (amb? exp) (tagged-list? exp 'amb)) (define (amb-choices exp) (cdr exp))

**Key:** (define (amb? exp) (tagged-list? exp 'amb)) (define (amb-choices exp) (cdr exp)) The source illustrates define (amb? exp.

<details><summary>Brief (verbatim)</summary>

- (define (amb? exp) (tagged-list? exp 'amb)) (define (amb-choices exp) (cdr exp))

</details>

<details><summary>Full source</summary>

(define ([[amb]]? [[exp]]) ([[tagged-list]]? [[exp]] '[[amb]]))

(define ([[amb-choices]] [[exp]]) (cdr [[exp]]))

</details>

```scheme
(define (amb? exp) (tagged-list? exp 'amb))

(define (amb-choices exp) (cdr exp))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p20 -->

## 4.3.3 · We must also

> [!summary] Takeaway
> We must also add to the dispatch in analyze a clause that will recognize this special form and generate an appropriate execution procedure:

**Key:** We must also add to the dispatch in analyze a clause that will recognize this special form and generate an appropriate execution procedure: The source illustrates we must also.

<details><summary>Brief (verbatim)</summary>

- We must also add to the dispatch in analyze a clause that will recognize this special form and generate an appropriate execution procedure:

</details>

<details><summary>Full source</summary>

We must also [[add]] to the dispatch in [[analyze]] a clause that will
recognize this special form [[and]] generate an appropriate [[execution]] procedure:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p21 -->

## 4.3.3 · amb? exp) (analyze-amb

> [!summary] Takeaway
> ((amb? exp) (analyze-amb exp))

**Key:** ((amb? exp) (analyze-amb exp)) The source illustrates amb? exp) (analyze-amb.

<details><summary>Brief (verbatim)</summary>

- ((amb? exp) (analyze-amb exp))

</details>

<details><summary>Full source</summary>

(([[amb]]? [[exp]]) ([[analyze-amb]] [[exp]]))

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p22 -->

## 4.3.3 · The top-level procedure

> [!summary] Takeaway
> The top-level procedure ambeval (similar to the version of eval given in section 4.1.7 ) analyzes the given expression and applies the resulting execution procedure to the given environment, together with two given continuations:

**Key:** The top-level procedure ambeval (similar to the version of eval given in section 4.1.7 ) analyzes the given expression and applies the resulting execution procedure to the given environment, together with two given continuations: The source illustrates the top-level procedure.

<details><summary>Brief (verbatim)</summary>

- The top-level procedure ambeval (similar to the version of eval given in section 4.1.7 ) analyzes the given expression and applies the resulting execution procedure to the given environment, together with two given continuations:

</details>

<details><summary>Full source</summary>

The [[top-level]] procedure ambeval (similar to the version of [[eval]] [[given]] in [[section]] 4.1.7 ) analyzes the
[[given]] expression [[and]] applies the resulting [[execution]] procedure to the
[[given]] environment, together with [[two]] [[given]] continuations:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p23 -->

## 4.3.3 · define (ambeval exp

> [!summary] Takeaway
> (define (ambeval exp env succeed fail) ((analyze exp) env succeed fail))

**Key:** (define (ambeval exp env succeed fail) ((analyze exp) env succeed fail)) The source illustrates define (ambeval exp.

<details><summary>Brief (verbatim)</summary>

- (define (ambeval exp env succeed fail) ((analyze exp) env succeed fail))

</details>

<details><summary>Full source</summary>

(define (ambeval [[exp]] [[env]] succeed fail)

  (([[analyze]] [[exp]]) [[env]] succeed fail))

</details>

```scheme
(define (ambeval exp env succeed fail)

  ((analyze exp) env succeed fail))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p24 -->

## 4.3.3 · A success continuation

> [!summary] Takeaway
> A success continuation is a procedure of two arguments: the value just obtained and another failure continuation to be used if that value leads to a subsequent failure.

**Key:** A success continuation is a procedure of two arguments: the value just obtained and another failure continuation to be used if that value leads to a subsequent failure. A failure continuation is a procedure of no arguments.

<details><summary>Brief (verbatim)</summary>

- A success continuation is a procedure of two arguments: the value just obtained and another failure continuation to be used if that value leads to a subsequent failure.
- A failure continuation is a procedure of no arguments.

</details>

<details><summary>Full source</summary>

A success continuation is a procedure of [[two]] arguments: the value [[just]]
obtained [[and]] [[another]] [[failure]] continuation to be used if that value leads
to a [[subsequent]] [[failure]]. A [[failure]] continuation is a procedure of no
arguments.  So the general form of an [[execution]] procedure is

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p25 -->

## 4.3.3 · lambda (env succeed

> [!summary] Takeaway
> (lambda (env succeed fail) ;; succeed is (lambda (value fail) ...) ;; fail is (lambda () ...) ...)

**Key:** (lambda (env succeed fail) ;; succeed is (lambda (value fail) ...) ;; fail is (lambda () ...) ...) The source illustrates lambda (env succeed.

<details><summary>Brief (verbatim)</summary>

- (lambda (env succeed fail) ;; succeed is (lambda (value fail) ...) ;; fail is (lambda () ...) ...)

</details>

<details><summary>Full source</summary>

(lambda ([[env]] succeed fail)

  ;; succeed is (lambda (value fail) ...)

  ;; fail is (lambda () ...)

  ...)

</details>

```scheme
(lambda (env succeed fail)

  ;; succeed is (lambda (value fail) ...)

  ;; fail is (lambda () ...)

  ...)
```

<!-- uri: book://sicp/ch4/sec4.3.3/p26 -->

## 4.3.3 · For example, executing

> [!summary] Takeaway
> For example, executing

**Key:** For example, executing The source illustrates for example, executing.

<details><summary>Brief (verbatim)</summary>

- For example, executing

</details>

<details><summary>Full source</summary>

For example, executing

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p27 -->

## 4.3.3 · ambeval <exp> the-global-environment

> [!summary] Takeaway
> (ambeval <exp> the-global-environment (lambda (value fail) value) (lambda () 'failed))

**Key:** (ambeval <exp> the-global-environment (lambda (value fail) value) (lambda () 'failed)) The source illustrates ambeval <exp> the-global-environment.

<details><summary>Brief (verbatim)</summary>

- (ambeval <exp> the-global-environment (lambda (value fail) value) (lambda () 'failed))

</details>

<details><summary>Full source</summary>

(ambeval <[[exp]]>

         the-global-environment

         (lambda (value fail) value)

         (lambda () 'failed))

</details>

```scheme
(ambeval <exp>

         the-global-environment

         (lambda (value fail) value)

         (lambda () 'failed))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p28 -->

## 4.3.3 · will attempt to

> [!summary] Takeaway
> will attempt to evaluate the given expression and will return either the expression's value (if the evaluation succeeds) or the symbol failed (if the evaluation fails).

**Key:** will attempt to evaluate the given expression and will return either the expression's value (if the evaluation succeeds) or the symbol failed (if the evaluation fails). The call to ambeval in the driver loop shown below uses much more complicated continuation procedures, which continue the loop and support the try-again request.

<details><summary>Brief (verbatim)</summary>

- will attempt to evaluate the given expression and will return either the expression's value (if the evaluation succeeds) or the symbol failed (if the evaluation fails).
- The call to ambeval in the driver loop shown below uses much more complicated continuation procedures, which continue the loop and support the try-again request.

</details>

<details><summary>Full source</summary>

will attempt to [[evaluate]] the [[given]] expression [[and]] will return
[[either]] the expression's value (if the [[evaluation]] succeeds) or
the symbol failed (if the [[evaluation]] fails).
The [[call]] to ambeval in the driver loop shown below uses
much more complicated continuation [[procedures]], which continue the
loop [[and]] support the [[try-again]] request.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p29 -->

## 4.3.3 · Most of the

> [!summary] Takeaway
> Most of the complexity of the amb evaluator results from the mechanics of passing the continuations around as the execution procedures call each other.

**Key:** Most of the complexity of the amb evaluator results from the mechanics of passing the continuations around as the execution procedures call each other. In going through the following code, you should compare each of the execution procedures with the corresponding procedure for the ordinary evaluator given in section 4.1.7 .

<details><summary>Brief (verbatim)</summary>

- Most of the complexity of the amb evaluator results from the mechanics of passing the continuations around as the execution procedures call each other.
- In going through the following code, you should compare each of the execution procedures with the corresponding procedure for the ordinary evaluator given in section 4.1.7 .

</details>

<details><summary>Full source</summary>

Most of the complexity of the [[amb]] evaluator results
from the mechanics of passing the continuations around as the
[[execution]] [[procedures]] [[call]] each other.  In going through the following code,
[[you]] should [[compare]] each of the [[execution]] [[procedures]] with the
corresponding procedure for the ordinary evaluator [[given]] in
[[section]] 4.1.7 .

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p30 -->

## 4.3.3 · The execution procedures

> [!summary] Takeaway
> The execution procedures for the simplest kinds of expressions are essentially the same as those for the ordinary evaluator, except for the need to manage the continuations.

**Key:** The execution procedures for the simplest kinds of expressions are essentially the same as those for the ordinary evaluator, except for the need to manage the continuations. The execution procedures simply succeed with the value of the expression, passing along the failure continuation that was passed to them.

<details><summary>Brief (verbatim)</summary>

- The execution procedures for the simplest kinds of expressions are essentially the same as those for the ordinary evaluator, except for the need to manage the continuations.
- The execution procedures simply succeed with the value of the expression, passing along the failure continuation that was passed to them.

</details>

<details><summary>Full source</summary>

The [[execution]] [[procedures]] for the simplest kinds of expressions [[are]]
essentially the same as those for the ordinary evaluator, except for the
need to manage the continuations.  The [[execution]] [[procedures]] simply
succeed with the value of the expression, passing along the [[failure]]
continuation that was passed to them.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p31 -->

## 4.3.3 · define (analyze-self-evaluating exp

> [!summary] Takeaway
> (define (analyze-self-evaluating exp) (lambda (env succeed fail) (succeed exp fail))) (define (analyze-quoted exp) (let ((qval (text-of-quotation exp))) (lambda (env succeed fail) (succeed qval fail)))) (define (analyze-variable exp) (lambda (env succeed fail) (succeed (lookup-variable-value exp env) fail))) (define (analyze-lambda exp) (let ((vars (lambda-parameters exp)) (bproc (analyze-sequence (lambda-body exp)))) (lambda (env succeed fail) (succeed (make-procedure vars bproc env) fail))))

**Key:** (define (analyze-self-evaluating exp) (lambda (env succeed fail) (succeed exp fail))) (define (analyze-quoted exp) (let ((qval (text-of-quotation exp))) (lambda (env succeed fail) (succeed qval fail)))) (define (analyze-variable exp) (lambda (env succeed fail) (succeed (lookup-variable-value exp env) fail))) (define (analyze-lambda exp) (let ((vars (lambda-parameters exp)) (bproc (analyze-sequence (lambda-body exp)))) (lambda (env succeed fail) (succeed (make-procedure vars bproc env) fail)))) The source illustrates define (analyze-self-evaluating exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-self-evaluating exp) (lambda (env succeed fail) (succeed exp fail))) (define (analyze-quoted exp) (let ((qval (text-of-quotation exp))) (lambda (env succeed fail) (succeed qval fail)))) (define (analyze-variable exp) (lambda (env succeed fail) (succeed (lookup-variable-value exp env) fail))) (define (analyze-lambda exp) (let ((vars (lambda-parameters exp)) (bproc (analyze-sequence (lambda-body exp)))) (lambda (env succeed fail) (succeed (make-procedure vars bproc env) fail))))

</details>

<details><summary>Full source</summary>

(define ([[analyze]]-[[self-evaluating]] [[exp]])

  (lambda ([[env]] succeed fail)

    (succeed [[exp]] fail)))

(define ([[analyze-quoted]] [[exp]])

  ([[let]] ((qval ([[text-of-quotation]] [[exp]])))

    (lambda ([[env]] succeed fail)

      (succeed qval fail))))

(define ([[analyze-variable]] [[exp]])

  (lambda ([[env]] succeed fail)

    (succeed ([[lookup-variable-value]] [[exp]] [[env]])

             fail)))

(define ([[analyze-lambda]] [[exp]])

  ([[let]] ((vars ([[lambda-parameters]] [[exp]]))

        (bproc ([[analyze-sequence]] ([[lambda-body]] [[exp]]))))

    (lambda ([[env]] succeed fail)

      (succeed ([[make-procedure]] vars bproc [[env]])

               fail))))

</details>

```scheme
(define (analyze-self-evaluating exp)

  (lambda (env succeed fail)

    (succeed exp fail)))

(define (analyze-quoted exp)

  (let ((qval (text-of-quotation exp)))

    (lambda (env succeed fail)

      (succeed qval fail))))

(define (analyze-variable exp)

  (lambda (env succeed fail)

    (succeed (lookup-variable-value exp env)

             fail)))

(define (analyze-lambda exp)

  (let ((vars (lambda-parameters exp))

        (bproc (analyze-sequence (lambda-body exp))))

    (lambda (env succeed fail)

      (succeed (make-procedure vars bproc env)

               fail))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p32 -->

## 4.3.3 · Notice that looking

> [!summary] Takeaway
> Notice that looking up a variable always “succeeds.” If lookup-variable-value fails to find the variable, it signals an error, as usual.

**Key:** Notice that looking up a variable always “succeeds.” If lookup-variable-value fails to find the variable, it signals an error, as usual. Such a “failure” indicates a program bug – a reference to an unbound variable; it is not an indication that we should try another nondeterministic choice instead of the one that is currently being tried.

<details><summary>Brief (verbatim)</summary>

- Notice that looking up a variable always “succeeds.” If lookup-variable-value fails to find the variable, it signals an error, as usual.
- Such a “failure” indicates a program bug – a reference to an unbound variable; it is not an indication that we should try another nondeterministic choice instead of the one that is currently being tried.

</details>

<details><summary>Full source</summary>

Notice that looking up a variable always “succeeds.”  If [[lookup-variable-value]] fails to [[find]] the variable, it signals an
[[error]], as usual.  Such a “[[failure]]” indicates a program bug – a
reference to an unbound variable; it is not an indication that we
should [[try]] [[another]] [[nondeterministic]] choice [[instead]] of the [[one]] that is
currently being tried.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p33 -->

## 4.3.3 · Conditionals are also

> [!summary] Takeaway
> Conditionals are also handled in a similar way as in the ordinary evaluator.

**Key:** Conditionals are also handled in a similar way as in the ordinary evaluator. The execution procedure generated by analyze-if invokes the predicate execution procedure pproc with a success continuation that checks whether the predicate value is true and goes on to execute either the consequent or the alternative.

<details><summary>Brief (verbatim)</summary>

- Conditionals are also handled in a similar way as in the ordinary evaluator.
- The execution procedure generated by analyze-if invokes the predicate execution procedure pproc with a success continuation that checks whether the predicate value is true and goes on to execute either the consequent or the alternative.

</details>

<details><summary>Full source</summary>

[[Conditionals]] [[are]] also handled in a similar way as in the ordinary
evaluator.  The [[execution]] procedure generated by [[analyze-if]] invokes the predicate [[execution]] procedure pproc with a success
continuation that checks whether the predicate value is true [[and]] goes
on to [[execute]] [[either]] the consequent or the alternative.  If the
[[execution]] of pproc fails, the original [[failure]] continuation for
the if expression is called.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p34 -->

## 4.3.3 · define (analyze-if exp

> [!summary] Takeaway
> (define (analyze-if exp) (let ((pproc (analyze (if-predicate exp))) (cproc (analyze (if-consequent exp))) (aproc (analyze (if-alternative exp)))) (lambda (env succeed fail) (pproc env ;; success continuation for evaluating the predicate ;; to obtain pred-value (lambda (pred-value fail2) (if (true? pred-value) (cproc env succeed fail2) (aproc env succeed fail2))) ;; failure continuation for evaluating the predicate fail))))

**Key:** (define (analyze-if exp) (let ((pproc (analyze (if-predicate exp))) (cproc (analyze (if-consequent exp))) (aproc (analyze (if-alternative exp)))) (lambda (env succeed fail) (pproc env ;; success continuation for evaluating the predicate ;; to obtain pred-value (lambda (pred-value fail2) (if (true? pred-value) (cproc env succeed fail2) (aproc env succeed fail2))) ;; failure continuation for evaluating the predicate fail)))) The source illustrates define (analyze-if exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-if exp) (let ((pproc (analyze (if-predicate exp))) (cproc (analyze (if-consequent exp))) (aproc (analyze (if-alternative exp)))) (lambda (env succeed fail) (pproc env ;; success continuation for evaluating the predicate ;; to obtain pred-value (lambda (pred-value fail2) (if (true? pred-value) (cproc env succeed fail2) (aproc env succeed fail2))) ;; failure continuation for evaluating the predicate fail))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-if]] [[exp]])

  ([[let]] ((pproc ([[analyze]] ([[if-predicate]] [[exp]])))

        (cproc ([[analyze]] ([[if-consequent]] [[exp]])))

        (aproc ([[analyze]] ([[if-alternative]] [[exp]]))))

    (lambda ([[env]] succeed fail)

      (pproc [[env]]

             ;; success continuation for evaluating the predicate

             ;; to obtain [[pred-value]]

             (lambda ([[pred-value]] fail2)

               (if (true? [[pred-value]])

                   (cproc [[env]] succeed fail2)

                   (aproc [[env]] succeed fail2)))

             ;; [[failure]] continuation for evaluating the predicate

             fail))))

</details>

```scheme
(define (analyze-if exp)

  (let ((pproc (analyze (if-predicate exp)))

        (cproc (analyze (if-consequent exp)))

        (aproc (analyze (if-alternative exp))))

    (lambda (env succeed fail)

      (pproc env

             ;; success continuation for evaluating the predicate

             ;; to obtain pred-value

             (lambda (pred-value fail2)

               (if (true? pred-value)

                   (cproc env succeed fail2)

                   (aproc env succeed fail2)))

             ;; failure continuation for evaluating the predicate

             fail))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p35 -->

## 4.3.3 · Sequences are also

> [!summary] Takeaway
> Sequences are also handled in the same way as in the previous evaluator, except for the machinations in the subprocedure sequentially that are required for passing the continuations.

**Key:** Sequences are also handled in the same way as in the previous evaluator, except for the machinations in the subprocedure sequentially that are required for passing the continuations. Namely, to sequentially execute a and then b , we call a with a success continuation that calls b .

<details><summary>Brief (verbatim)</summary>

- Sequences are also handled in the same way as in the previous evaluator, except for the machinations in the subprocedure sequentially that are required for passing the continuations.
- Namely, to sequentially execute a and then b , we call a with a success continuation that calls b .

</details>

<details><summary>Full source</summary>

[[Sequences]] [[are]] also handled in the same way as in the previous
evaluator, except for the machinations in the subprocedure sequentially that [[are]] required for passing the continuations.
[[Namely]], to sequentially [[execute]] a [[and]] then b , we [[call]] a with a success continuation that [[calls]] b .

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p36 -->

## 4.3.3 · define (analyze-sequence exps

> [!summary] Takeaway
> (define (analyze-sequence exps) (define (sequentially a b) (lambda (env succeed fail) (a env ;; success continuation for calling a (lambda (a-value fail2) (b env succeed fail2)) ;; failure continuation for calling a fail))) (define (loop first-proc rest-procs) (if (null? rest-procs) first-proc (loop (sequentially first-proc (car rest-procs)) (cdr rest-procs)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (loop (car procs) (cdr procs))))

**Key:** (define (analyze-sequence exps) (define (sequentially a b) (lambda (env succeed fail) (a env ;; success continuation for calling a (lambda (a-value fail2) (b env succeed fail2)) ;; failure continuation for calling a fail))) (define (loop first-proc rest-procs) (if (null? rest-procs) first-proc (loop (sequentially first-proc (car rest-procs)) (cdr rest-procs)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (loop (car procs) (cdr procs)))) The source illustrates define (analyze-sequence exps.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-sequence exps) (define (sequentially a b) (lambda (env succeed fail) (a env ;; success continuation for calling a (lambda (a-value fail2) (b env succeed fail2)) ;; failure continuation for calling a fail))) (define (loop first-proc rest-procs) (if (null? rest-procs) first-proc (loop (sequentially first-proc (car rest-procs)) (cdr rest-procs)))) (let ((procs (map analyze exps))) (if (null? procs) (error "Empty sequence -- ANALYZE")) (loop (car procs) (cdr procs))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-sequence]] exps)

  (define (sequentially a b)

    (lambda ([[env]] succeed fail)

      (a [[env]]

         ;; success continuation for [[calling]] a

         (lambda ([[a-value]] fail2)

           (b [[env]] succeed fail2))

         ;; [[failure]] continuation for [[calling]] a

         fail)))

  (define (loop first-proc rest-procs)

    (if (null? rest-procs)

        first-proc

        (loop (sequentially first-proc (car rest-procs))

              (cdr rest-procs))))

  ([[let]] ((procs ([[map]] [[analyze]] exps)))

    (if (null? procs)

        ([[error]] "[[Empty]] sequence -- [[ANALYZE]]"))

    (loop (car procs) (cdr procs))))

</details>

```scheme
(define (analyze-sequence exps)

  (define (sequentially a b)

    (lambda (env succeed fail)

      (a env

         ;; success continuation for calling a

         (lambda (a-value fail2)

           (b env succeed fail2))

         ;; failure continuation for calling a

         fail)))

  (define (loop first-proc rest-procs)

    (if (null? rest-procs)

        first-proc

        (loop (sequentially first-proc (car rest-procs))

              (cdr rest-procs))))

  (let ((procs (map analyze exps)))

    (if (null? procs)

        (error "Empty sequence -- ANALYZE"))

    (loop (car procs) (cdr procs))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p37 -->

## 4.3.3 · Definitions are another

> [!summary] Takeaway
> Definitions are another case where we must go to some trouble to manage the continuations, because it is necessary to evaluate the definition-value expression before actually defining the new variable.

**Key:** Definitions are another case where we must go to some trouble to manage the continuations, because it is necessary to evaluate the definition-value expression before actually defining the new variable. To accomplish this, the definition-value execution procedure vproc is called with the environment, a success continuation, and the failure continuation.

<details><summary>Brief (verbatim)</summary>

- Definitions are another case where we must go to some trouble to manage the continuations, because it is necessary to evaluate the definition-value expression before actually defining the new variable.
- To accomplish this, the definition-value execution procedure vproc is called with the environment, a success continuation, and the failure continuation.

</details>

<details><summary>Full source</summary>

[[Definitions]] [[are]] [[another]] case where we must go to some trouble to
manage the continuations, because it is necessary to [[evaluate]] the
[[definition-value]] expression [[before]] [[actually]] [[defining]] the new variable.
To accomplish this, the [[definition-value]] [[execution]] procedure vproc is called with the environment, a success continuation, [[and]] the
[[failure]] continuation.  If the [[execution]] of vproc succeeds,
obtaining a value val for the defined variable, the variable is
defined [[and]] the success is propagated:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p38 -->

## 4.3.3 · define (analyze-definition exp

> [!summary] Takeaway
> (define (analyze-definition exp) (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp)))) (lambda (env succeed fail) (vproc env (lambda (val fail2) (define-variable! var val env) (succeed 'ok fail2)) fail))))

**Key:** (define (analyze-definition exp) (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp)))) (lambda (env succeed fail) (vproc env (lambda (val fail2) (define-variable! var val env) (succeed 'ok fail2)) fail)))) The source illustrates define (analyze-definition exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-definition exp) (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp)))) (lambda (env succeed fail) (vproc env (lambda (val fail2) (define-variable! var val env) (succeed 'ok fail2)) fail))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-definition]] [[exp]])

  ([[let]] ((var ([[definition-variable]] [[exp]]))

        (vproc ([[analyze]] ([[definition-value]] [[exp]]))))

    (lambda ([[env]] succeed fail)

      (vproc [[env]]

             (lambda (val fail2)

               ([[define-variable]]! var val [[env]])

               (succeed 'ok fail2))

             fail))))

</details>

```scheme
(define (analyze-definition exp)

  (let ((var (definition-variable exp))

        (vproc (analyze (definition-value exp))))

    (lambda (env succeed fail)

      (vproc env

             (lambda (val fail2)

               (define-variable! var val env)

               (succeed 'ok fail2))

             fail))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p39 -->

## 4.3.3 · Assignments are more

> [!summary] Takeaway
> Assignments are more interesting.

**Key:** Assignments are more interesting. This is the first place where we really use the continuations, rather than just passing them around.

<details><summary>Brief (verbatim)</summary>

- Assignments are more interesting.
- This is the first place where we really use the continuations, rather than just passing them around.

</details>

<details><summary>Full source</summary>

[[Assignments]] [[are]] more interesting.  This is the first place where we
really [[use]] the continuations, [[rather]] than [[just]] passing them around.
The [[execution]] procedure for [[assignments]] starts out [[like]] the [[one]] for
[[definitions]].  It first attempts to obtain the new value to be assigned
to the variable. If this [[evaluation]] of vproc fails, the
[[assignment]] fails.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p40 -->

## 4.3.3 · If vproc succeeds

> [!summary] Takeaway
> If vproc succeeds, however, and we go on to make the assignment, we must consider the possibility that this branch of the computation might later fail, which will require us to backtrack out of the assignment.

**Key:** If vproc succeeds, however, and we go on to make the assignment, we must consider the possibility that this branch of the computation might later fail, which will require us to backtrack out of the assignment. Thus, we must arrange to undo the assignment as part of the backtracking process.

<details><summary>Brief (verbatim)</summary>

- If vproc succeeds, however, and we go on to make the assignment, we must consider the possibility that this branch of the computation might later fail, which will require us to backtrack out of the assignment.
- Thus, we must arrange to undo the assignment as part of the backtracking process.

</details>

<details><summary>Full source</summary>

If vproc succeeds, however, [[and]] we go on to [[make]] the [[assignment]],
we must consider the possibility that this [[branch]] of the [[computation]]
might later fail, which will require us to backtrack out of the
[[assignment]].  Thus, we must arrange to undo the [[assignment]] as
[[part]] of the backtracking process. 57

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p41 -->

## 4.3.3 · This is accomplished

> [!summary] Takeaway
> This is accomplished by giving vproc a success continuation (marked with the comment “*1*” below) that saves the old value of the variable before assigning the new value to the variable and proceeding from the assignment.

**Key:** This is accomplished by giving vproc a success continuation (marked with the comment “*1*” below) that saves the old value of the variable before assigning the new value to the variable and proceeding from the assignment. The failure continuation that is passed along with the value of the assignment (marked with the comment “*2*” below) restores the old value of the variable before continuing the failure.

<details><summary>Brief (verbatim)</summary>

- This is accomplished by giving vproc a success continuation (marked with the comment “*1*” below) that saves the old value of the variable before assigning the new value to the variable and proceeding from the assignment.
- The failure continuation that is passed along with the value of the assignment (marked with the comment “*2*” below) restores the old value of the variable before continuing the failure.

</details>

<details><summary>Full source</summary>

This is accomplished by giving vproc a success continuation
(marked with the comment “*1*” below) that saves the old value of
the variable [[before]] assigning the new value to the
variable [[and]] proceeding from the [[assignment]].  The [[failure]] continuation
that is passed along with the value of the [[assignment]] (marked with the
comment “*2*” below) restores the old value of the variable
[[before]] [[continuing]] the [[failure]].
That is, a [[successful]] [[assignment]] provides a [[failure]] continuation that
will intercept a [[subsequent]] [[failure]]; [[whatever]] [[failure]] would [[otherwise]]
have called fail2 [[calls]] this procedure [[instead]], to undo the
[[assignment]] [[before]] [[actually]] [[calling]] fail2 .

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p42 -->

## 4.3.3 · define (analyze-assignment exp

> [!summary] Takeaway
> (define (analyze-assignment exp) (let ((var (assignment-variable exp)) (vproc (analyze (assignment-value exp)))) (lambda (env succeed fail) (vproc env (lambda (val fail2) ; *1* (let ((old-value (lookup-variable-value var env))) (set-variable-value! var val env) (succeed 'ok (lambda () ; *2* (set-variable-value! var old-value env) (fail2))))) fail))))

**Key:** (define (analyze-assignment exp) (let ((var (assignment-variable exp)) (vproc (analyze (assignment-value exp)))) (lambda (env succeed fail) (vproc env (lambda (val fail2) ; *1* (let ((old-value (lookup-variable-value var env))) (set-variable-value! var val env) (succeed 'ok (lambda () ; *2* (set-variable-value! var old-value env) (fail2))))) fail)))) The source illustrates define (analyze-assignment exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-assignment exp) (let ((var (assignment-variable exp)) (vproc (analyze (assignment-value exp)))) (lambda (env succeed fail) (vproc env (lambda (val fail2) ; *1* (let ((old-value (lookup-variable-value var env))) (set-variable-value! var val env) (succeed 'ok (lambda () ; *2* (set-variable-value! var old-value env) (fail2))))) fail))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-assignment]] [[exp]])

  ([[let]] ((var ([[assignment-variable]] [[exp]]))

        (vproc ([[analyze]] ([[assignment-value]] [[exp]]))))

    (lambda ([[env]] succeed fail)

      (vproc [[env]]

             (lambda (val fail2)        ; *1*

               ([[let]] ((old-value

                      ([[lookup-variable-value]] var [[env]])))

                 (set-[[variable-value]]! var val [[env]])

                 (succeed 'ok

                          (lambda ()    ; *2*

                            (set-[[variable-value]]! var

                                                 old-value

                                                 [[env]])

                            (fail2)))))

             fail))))

</details>

```scheme
(define (analyze-assignment exp)

  (let ((var (assignment-variable exp))

        (vproc (analyze (assignment-value exp))))

    (lambda (env succeed fail)

      (vproc env

             (lambda (val fail2)        ; *1*

               (let ((old-value

                      (lookup-variable-value var env)))

                 (set-variable-value! var val env)

                 (succeed 'ok

                          (lambda ()    ; *2*

                            (set-variable-value! var

                                                 old-value

                                                 env)

                            (fail2)))))

             fail))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p43 -->

## 4.3.3 · The execution procedure

> [!summary] Takeaway
> The execution procedure for applications contains no new ideas except for the technical complexity of managing the continuations.

**Key:** The execution procedure for applications contains no new ideas except for the technical complexity of managing the continuations. This complexity arises in analyze-application , due to the need to keep track of the success and failure continuations as we evaluate the operands.

<details><summary>Brief (verbatim)</summary>

- The execution procedure for applications contains no new ideas except for the technical complexity of managing the continuations.
- This complexity arises in analyze-application , due to the need to keep track of the success and failure continuations as we evaluate the operands.

</details>

<details><summary>Full source</summary>

The [[execution]] procedure for applications contains no new ideas except
for the technical complexity of managing the continuations.  This
complexity arises in [[analyze-application]] , due to the need to
keep track of the success [[and]] [[failure]] continuations as we [[evaluate]] the
operands.  We [[use]] a procedure [[get-args]] to [[evaluate]] the [[list]] of
operands, [[rather]] than a simple [[map]] as in the ordinary evaluator.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p44 -->

## 4.3.3 · define (analyze-application exp

> [!summary] Takeaway
> (define (analyze-application exp) (let ((fproc (analyze (operator exp))) (aprocs (map analyze (operands exp)))) (lambda (env succeed fail) (fproc env (lambda (proc fail2) (get-args aprocs env (lambda (args fail3) (execute-application proc args succeed fail3)) fail2)) fail))))

**Key:** (define (analyze-application exp) (let ((fproc (analyze (operator exp))) (aprocs (map analyze (operands exp)))) (lambda (env succeed fail) (fproc env (lambda (proc fail2) (get-args aprocs env (lambda (args fail3) (execute-application proc args succeed fail3)) fail2)) fail)))) The source illustrates define (analyze-application exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-application exp) (let ((fproc (analyze (operator exp))) (aprocs (map analyze (operands exp)))) (lambda (env succeed fail) (fproc env (lambda (proc fail2) (get-args aprocs env (lambda (args fail3) (execute-application proc args succeed fail3)) fail2)) fail))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-application]] [[exp]])

  ([[let]] ((fproc ([[analyze]] (operator [[exp]])))

        (aprocs ([[map]] [[analyze]] (operands [[exp]]))))

    (lambda ([[env]] succeed fail)

      (fproc [[env]]

             (lambda (proc fail2)

               ([[get-args]] aprocs

                         [[env]]

                         (lambda (args fail3)

                           ([[execute-application]]

                            proc args succeed fail3))

                         fail2))

             fail))))

</details>

```scheme
(define (analyze-application exp)

  (let ((fproc (analyze (operator exp)))

        (aprocs (map analyze (operands exp))))

    (lambda (env succeed fail)

      (fproc env

             (lambda (proc fail2)

               (get-args aprocs

                         env

                         (lambda (args fail3)

                           (execute-application

                            proc args succeed fail3))

                         fail2))

             fail))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p45 -->

## 4.3.3 · In get-args , notice

> [!summary] Takeaway
> In get-args , notice how cdr ing down the list of aproc execution procedures and cons ing up the resulting list of args is accomplished by calling each aproc in the list with a success continuation that recursively calls get-args .

**Key:** In get-args , notice how cdr ing down the list of aproc execution procedures and cons ing up the resulting list of args is accomplished by calling each aproc in the list with a success continuation that recursively calls get-args . Each of these recursive calls to get-args has a success continuation whose value is the cons of the newly obtained argument onto the list of accumulated arguments:

<details><summary>Brief (verbatim)</summary>

- In get-args , notice how cdr ing down the list of aproc execution procedures and cons ing up the resulting list of args is accomplished by calling each aproc in the list with a success continuation that recursively calls get-args .
- Each of these recursive calls to get-args has a success continuation whose value is the cons of the newly obtained argument onto the list of accumulated arguments:

</details>

<details><summary>Full source</summary>

In [[get-args]] , notice [[how]] cdr ing down the [[list]] of aproc [[execution]] [[procedures]] [[and]] [[cons]] ing up the resulting [[list]] of args is accomplished by [[calling]] each aproc in the [[list]]
with a success continuation that recursively [[calls]] [[get-args]] .
Each of these [[recursive]] [[calls]] to [[get-args]] has a success
continuation whose value is the [[cons]] of the newly obtained
[[argument]] onto the [[list]] of accumulated arguments:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p46 -->

## 4.3.3 · define (get-args aprocs

> [!summary] Takeaway
> (define (get-args aprocs env succeed fail) (if (null? aprocs) (succeed '() fail) ((car aprocs) env ;; success continuation for this aproc (lambda (arg fail2) (get-args (cdr aprocs) env ;; success continuation for recursive ;; call to get-args (lambda (args fail3) (succeed (cons arg args) fail3)) fail2)) fail)))

**Key:** (define (get-args aprocs env succeed fail) (if (null? aprocs) (succeed '() fail) ((car aprocs) env ;; success continuation for this aproc (lambda (arg fail2) (get-args (cdr aprocs) env ;; success continuation for recursive ;; call to get-args (lambda (args fail3) (succeed (cons arg args) fail3)) fail2)) fail))) The source illustrates define (get-args aprocs.

<details><summary>Brief (verbatim)</summary>

- (define (get-args aprocs env succeed fail) (if (null? aprocs) (succeed '() fail) ((car aprocs) env ;; success continuation for this aproc (lambda (arg fail2) (get-args (cdr aprocs) env ;; success continuation for recursive ;; call to get-args (lambda (args fail3) (succeed (cons arg args) fail3)) fail2)) fail)))

</details>

<details><summary>Full source</summary>

(define ([[get-args]] aprocs [[env]] succeed fail)

  (if (null? aprocs)

      (succeed '() fail)

      ((car aprocs) [[env]]

                    ;; success continuation for this aproc

                    (lambda (arg fail2)

                      ([[get-args]] (cdr aprocs)

                                [[env]]

                                ;; success continuation for [[recursive]]

                                ;; [[call]] to [[get-args]]

                                (lambda (args fail3)

                                  (succeed ([[cons]] arg args)

                                           fail3))

                                fail2))

                    fail)))

</details>

```scheme
(define (get-args aprocs env succeed fail)

  (if (null? aprocs)

      (succeed '() fail)

      ((car aprocs) env

                    ;; success continuation for this aproc

                    (lambda (arg fail2)

                      (get-args (cdr aprocs)

                                env

                                ;; success continuation for recursive

                                ;; call to get-args

                                (lambda (args fail3)

                                  (succeed (cons arg args)

                                           fail3))

                                fail2))

                    fail)))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p47 -->

## 4.3.3 · The actual procedure

> [!summary] Takeaway
> The actual procedure application, which is performed by execute-application , is accomplished in the same way as for the ordinary evaluator, except for the need to manage the continuations.

**Key:** The actual procedure application, which is performed by execute-application , is accomplished in the same way as for the ordinary evaluator, except for the need to manage the continuations. The source illustrates the actual procedure.

<details><summary>Brief (verbatim)</summary>

- The actual procedure application, which is performed by execute-application , is accomplished in the same way as for the ordinary evaluator, except for the need to manage the continuations.

</details>

<details><summary>Full source</summary>

The actual procedure [[application]], which is
performed by [[execute-application]] , is
accomplished in the same way as for the ordinary evaluator, except for
the need to manage the continuations.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p48 -->

## 4.3.3 · define (execute-application proc

> [!summary] Takeaway
> (define (execute-application proc args succeed fail) (cond ((primitive-procedure? proc) (succeed (apply-primitive-procedure proc args) fail)) ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc)) succeed fail)) (else (error "Unknown procedure type -- EXECUTE-APPLICATION" proc))))

**Key:** (define (execute-application proc args succeed fail) (cond ((primitive-procedure? proc) (succeed (apply-primitive-procedure proc args) fail)) ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc)) succeed fail)) (else (error "Unknown procedure type -- EXECUTE-APPLICATION" proc)))) The source illustrates define (execute-application proc.

<details><summary>Brief (verbatim)</summary>

- (define (execute-application proc args succeed fail) (cond ((primitive-procedure? proc) (succeed (apply-primitive-procedure proc args) fail)) ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc)) succeed fail)) (else (error "Unknown procedure type -- EXECUTE-APPLICATION" proc))))

</details>

<details><summary>Full source</summary>

(define ([[execute-application]] proc args succeed fail)

  (cond (([[primitive-procedure]]? proc)

         (succeed ([[apply-primitive-procedure]] proc args)

                  fail))

        (([[compound-procedure]]? proc)

         (([[procedure-body]] proc)

          ([[extend-environment]] (procedure-parameters proc)

                              args

                              (procedure-environment proc))

          succeed

          fail))

        ([[else]]

         ([[error]]

          "Unknown procedure [[type]] -- [[EXECUTE-APPLICATION]]"

          proc))))

</details>

```scheme
(define (execute-application proc args succeed fail)

  (cond ((primitive-procedure? proc)

         (succeed (apply-primitive-procedure proc args)

                  fail))

        ((compound-procedure? proc)

         ((procedure-body proc)

          (extend-environment (procedure-parameters proc)

                              args

                              (procedure-environment proc))

          succeed

          fail))

        (else

         (error

          "Unknown procedure type -- EXECUTE-APPLICATION"

          proc))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p49 -->

## 4.3.3 · The amb special

> [!summary] Takeaway
> The amb special form is the key element in the nondeterministic language.

**Key:** The amb special form is the key element in the nondeterministic language. Here we see the essence of the interpretation process and the reason for keeping track of the continuations.

<details><summary>Brief (verbatim)</summary>

- The amb special form is the key element in the nondeterministic language.
- Here we see the essence of the interpretation process and the reason for keeping track of the continuations.

</details>

<details><summary>Full source</summary>

The [[amb]] special form is the key element in the [[nondeterministic]]
language.  [[Here]] we [[see]] the essence of the interpretation process [[and]]
the reason for keeping track of the continuations.  The [[execution]]
procedure for [[amb]] defines a loop [[try-next]] that cycles
through the [[execution]] [[procedures]] for all the possible values of the [[amb]] expression.  Each [[execution]] procedure is called with a
[[failure]] continuation that will [[try]] the [[next]] [[one]].  When there [[are]] no
more alternatives to [[try]], the entire [[amb]] expression fails.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p50 -->

## 4.3.3 · define (analyze-amb exp

> [!summary] Takeaway
> (define (analyze-amb exp) (let ((cprocs (map analyze (amb-choices exp)))) (lambda (env succeed fail) (define (try-next choices) (if (null? choices) (fail) ((car choices) env succeed (lambda () (try-next (cdr choices)))))) (try-next cprocs))))

**Key:** (define (analyze-amb exp) (let ((cprocs (map analyze (amb-choices exp)))) (lambda (env succeed fail) (define (try-next choices) (if (null? choices) (fail) ((car choices) env succeed (lambda () (try-next (cdr choices)))))) (try-next cprocs)))) The source illustrates define (analyze-amb exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-amb exp) (let ((cprocs (map analyze (amb-choices exp)))) (lambda (env succeed fail) (define (try-next choices) (if (null? choices) (fail) ((car choices) env succeed (lambda () (try-next (cdr choices)))))) (try-next cprocs))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-amb]] [[exp]])

  ([[let]] ((cprocs ([[map]] [[analyze]] ([[amb-choices]] [[exp]]))))

    (lambda ([[env]] succeed fail)

      (define ([[try-next]] choices)

        (if (null? choices)

            (fail)

            ((car choices) [[env]]

                           succeed

                           (lambda ()

                             ([[try-next]] (cdr choices))))))

      ([[try-next]] cprocs))))

</details>

```scheme
(define (analyze-amb exp)

  (let ((cprocs (map analyze (amb-choices exp))))

    (lambda (env succeed fail)

      (define (try-next choices)

        (if (null? choices)

            (fail)

            ((car choices) env

                           succeed

                           (lambda ()

                             (try-next (cdr choices))))))

      (try-next cprocs))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p51 -->

## 4.3.3 · The driver loop

> [!summary] Takeaway
> The driver loop for the amb evaluator is complex, due to the mechanism that permits the user to try again in evaluating an expression.

**Key:** The driver loop for the amb evaluator is complex, due to the mechanism that permits the user to try again in evaluating an expression. The driver uses a procedure called internal-loop , which takes as argument a procedure try-again .

<details><summary>Brief (verbatim)</summary>

- The driver loop for the amb evaluator is complex, due to the mechanism that permits the user to try again in evaluating an expression.
- The driver uses a procedure called internal-loop , which takes as argument a procedure try-again .

</details>

<details><summary>Full source</summary>

The driver loop for the [[amb]] evaluator is complex, due to
the mechanism that permits the user to [[try]] [[again]] in evaluating an
expression.  The driver uses a procedure called [[internal-loop]] ,
which takes as [[argument]] a procedure [[try-again]] .  The intent is
that [[calling]] [[try-again]] should go on to the [[next]] untried
alternative in the [[nondeterministic]] [[evaluation]]. [[Internal-loop]] [[either]] [[calls]] [[try-again]] in response to the user typing [[try-again]] at the driver loop, or [[else]] starts a new [[evaluation]] by
[[calling]] ambeval .

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p52 -->

## 4.3.3 · The failure continuation

> [!summary] Takeaway
> The failure continuation for this call to ambeval informs the user that there are no more values and re-invokes the driver loop.

**Key:** The failure continuation for this call to ambeval informs the user that there are no more values and re-invokes the driver loop. The source illustrates the failure continuation.

<details><summary>Brief (verbatim)</summary>

- The failure continuation for this call to ambeval informs the user that there are no more values and re-invokes the driver loop.

</details>

<details><summary>Full source</summary>

The [[failure]] continuation for this [[call]] to ambeval informs the user that there [[are]] no more values [[and]] re-invokes the driver loop.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p53 -->

## 4.3.3 · The success continuation

> [!summary] Takeaway
> The success continuation for the call to ambeval is more subtle.

**Key:** The success continuation for the call to ambeval is more subtle. We print the obtained value and then invoke the internal loop again with a try-again procedure that will be able to try the next alternative.

<details><summary>Brief (verbatim)</summary>

- The success continuation for the call to ambeval is more subtle.
- We print the obtained value and then invoke the internal loop again with a try-again procedure that will be able to try the next alternative.

</details>

<details><summary>Full source</summary>

The success continuation for the [[call]] to ambeval is more subtle.  We print the obtained value [[and]] then invoke
the internal loop [[again]] with a [[try-again]] procedure that will be
able to [[try]] the [[next]] alternative.  This [[next-alternative]] procedure is the second [[argument]] that was passed to the
success continuation.  [[Ordinarily]], we [[think]] of this second [[argument]]
as a [[failure]] continuation to be used if the current [[evaluation]] [[branch]]
later fails.  In this case, however, we have completed a [[successful]]
[[evaluation]], so we can invoke the “[[failure]]” alternative [[branch]] in
order to search for [[additional]] [[successful]] evaluations.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p54 -->

## 4.3.3 · define input-prompt ";;; Amb-Eval

> [!summary] Takeaway
> (define input-prompt ";;; Amb-Eval input:") (define output-prompt ";;; Amb-Eval value:") (define (driver-loop) (define (internal-loop try-again) (prompt-for-input input-prompt) (let ((input (read))) (if (eq? input 'try-again) (try-again) (begin (newline) (display ";;; Starting a new problem ") (ambeval input the-global-environment ;; ambeval success (lambda (val next-alternative) (announce-output output-prompt) (user-print val) (internal-loop next-alternative)) ;; ambeval failure (lambda () (announce-output ";;; There are no more values of") (user-print input) (driver-loop))))))) (internal-loop (lambda () (newline) (display ";;; There is no current problem") (driver-loop))))

**Key:** (define input-prompt ";;; Amb-Eval input:") (define output-prompt ";;; Amb-Eval value:") (define (driver-loop) (define (internal-loop try-again) (prompt-for-input input-prompt) (let ((input (read))) (if (eq? input 'try-again) (try-again) (begin (newline) (display ";;; Starting a new problem ") (ambeval input the-global-environment ;; ambeval success (lambda (val next-alternative) (announce-output output-prompt) (user-print val) (internal-loop next-alternative)) ;; ambeval failure (lambda () (announce-output ";;; There are no more values of") (user-print input) (driver-loop))))))) (internal-loop (lambda () (newline) (display ";;; There is no current problem") (driver-loop)))) The source illustrates define input-prompt ";;; amb-eval.

<details><summary>Brief (verbatim)</summary>

- (define input-prompt ";;; Amb-Eval input:") (define output-prompt ";;; Amb-Eval value:") (define (driver-loop) (define (internal-loop try-again) (prompt-for-input input-prompt) (let ((input (read))) (if (eq? input 'try-again) (try-again) (begin (newline) (display ";;; Starting a new problem ") (ambeval input the-global-environment ;; ambeval success (lambda (val next-alternative) (announce-output output-prompt) (user-print val) (internal-loop next-alternative)) ;; ambeval failure (lambda () (announce-output ";;; There are no more values of") (user-print input) (driver-loop))))))) (internal-loop (lambda () (newline) (display ";;; There is no current problem") (driver-loop))))

</details>

<details><summary>Full source</summary>

(define input-prompt ";;; [[Amb-Eval]] input:")

(define output-prompt ";;; [[Amb-Eval]] value:")
(define ([[driver-loop]])

  (define ([[internal-loop]] [[try-again]])

    (prompt-for-input input-prompt)

    ([[let]] ((input ([[read]])))

      (if (eq? input '[[try-again]])

          ([[try-again]])

          ([[begin]]

            (newline)

            (display ";;; Starting a new problem ")

            (ambeval input

                     the-global-environment

                     ;; ambeval success

                     (lambda (val [[next-alternative]])

                       ([[announce-output]] output-prompt)

                       (user-print val)

                       ([[internal-loop]] [[next-alternative]]))

                     ;; ambeval [[failure]]

                     (lambda ()

                       ([[announce-output]]

                        ";;; There [[are]] no more values of")

                       (user-print input)

                       ([[driver-loop]])))))))

  ([[internal-loop]]

   (lambda ()

     (newline)

     (display ";;; There is no current problem")

     ([[driver-loop]]))))

</details>

```scheme
(define input-prompt ";;; Amb-Eval input:")

(define output-prompt ";;; Amb-Eval value:")
(define (driver-loop)

  (define (internal-loop try-again)

    (prompt-for-input input-prompt)

    (let ((input (read)))

      (if (eq? input 'try-again)

          (try-again)

          (begin

            (newline)

            (display ";;; Starting a new problem ")

            (ambeval input

                     the-global-environment

                     ;; ambeval success

                     (lambda (val next-alternative)

                       (announce-output output-prompt)

                       (user-print val)

                       (internal-loop next-alternative))

                     ;; ambeval failure

                     (lambda ()

                       (announce-output

                        ";;; There are no more values of")

                       (user-print input)

                       (driver-loop)))))))

  (internal-loop

   (lambda ()

     (newline)

     (display ";;; There is no current problem")

     (driver-loop))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p55 -->

## 4.3.3 · The initial call

> [!summary] Takeaway
> The initial call to internal-loop uses a try-again procedure that complains that there is no current problem and restarts the driver loop.

**Key:** The initial call to internal-loop uses a try-again procedure that complains that there is no current problem and restarts the driver loop. This is the behavior that will happen if the user types try-again when there is no evaluation in progress.

<details><summary>Brief (verbatim)</summary>

- The initial call to internal-loop uses a try-again procedure that complains that there is no current problem and restarts the driver loop.
- This is the behavior that will happen if the user types try-again when there is no evaluation in progress.

</details>

<details><summary>Full source</summary>

The initial [[call]] to [[internal-loop]] uses a [[try-again]] procedure that complains that there is no current
problem [[and]] restarts the driver loop.  This is the behavior that will
happen if the user types [[try-again]] when there is no [[evaluation]]
in progress.

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p56 -->

## 4.3.3 · Exercise 4.50

> [!summary] Takeaway
> Exercise 4.50.

**Key:** Exercise 4.50. Implement a new special form ramb that is like amb except that it searches alternatives in a random order, rather than from left to right.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.50.
- Implement a new special form ramb that is like amb except that it searches alternatives in a random order, rather than from left to right.

</details>

<details><summary>Full source</summary>

Exercise 4.50. [[Implement]] a new special form ramb that is [[like]] [[amb]] except that it searches alternatives in a [[random]] order, [[rather]]
than from left to right.  [[Show]] [[how]] this can [[help]] with [[Alyssa]]'s problem
in exercise 4.49 .

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p57 -->

## 4.3.3 · Exercise 4.51

> [!summary] Takeaway
> Exercise 4.51.

**Key:** Exercise 4.51. Implement a new kind of assignment called permanent-set! that is not undone upon failure.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.51.
- Implement a new kind of assignment called permanent-set! that is not undone upon failure.

</details>

<details><summary>Full source</summary>

Exercise 4.51. [[Implement]] a new kind of [[assignment]] called [[permanent-set]]! that
is not undone upon [[failure]].  For example, we can [[choose]] [[two]] distinct
[[elements]] from a [[list]] [[and]] count the number of trials required to [[make]] a
[[successful]] choice as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p58 -->

## 4.3.3 · define count 0

> [!summary] Takeaway
> (define count 0) (let ((x (an-element-of '(a b c))) (y (an-element-of '(a b c)))) (permanent-set! count (+ count 1)) (require (not (eq? x y))) (list x y count)) ;;; Starting a new problem ;;; Amb-Eval value: (a b 2) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (a c 3)

**Key:** (define count 0) (let ((x (an-element-of '(a b c))) (y (an-element-of '(a b c)))) (permanent-set! count (+ count 1)) (require (not (eq? x y))) (list x y count)) ;;; Starting a new problem ;;; Amb-Eval value: (a b 2) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (a c 3) The source illustrates define count 0.

<details><summary>Brief (verbatim)</summary>

- (define count 0) (let ((x (an-element-of '(a b c))) (y (an-element-of '(a b c)))) (permanent-set! count (+ count 1)) (require (not (eq? x y))) (list x y count)) ;;; Starting a new problem ;;; Amb-Eval value: (a b 2) ;;; Amb-Eval input: try-again ;;; Amb-Eval value: (a c 3)

</details>

<details><summary>Full source</summary>

(define count 0)

([[let]] ((x ([[an-element-of]] '(a b c)))

      (y ([[an-element-of]] '(a b c))))

  ([[permanent-set]]! count (+ count 1))

  (require (not (eq? x y)))

  ([[list]] x y count))
;;; Starting a new problem
;;; [[Amb-Eval]] value:
(a b 2)
;;; [[Amb-Eval]] input:

[[try-again]]
;;; [[Amb-Eval]] value:
(a c 3)

</details>

```scheme
(define count 0)

(let ((x (an-element-of '(a b c)))

      (y (an-element-of '(a b c))))

  (permanent-set! count (+ count 1))

  (require (not (eq? x y)))

  (list x y count))
;;; Starting a new problem
;;; Amb-Eval value:
(a b 2)
;;; Amb-Eval input:

try-again
;;; Amb-Eval value:
(a c 3)
```

<!-- uri: book://sicp/ch4/sec4.3.3/p59 -->

## 4.3.3 · What values would

> [!summary] Takeaway
> What values would have been displayed if we had used set! here rather than permanent-set! ?

**Key:** What values would have been displayed if we had used set! here rather than permanent-set! ? The source illustrates what values would.

<details><summary>Brief (verbatim)</summary>

- What values would have been displayed if we had used set! here rather than permanent-set! ?

</details>

<details><summary>Full source</summary>

What values would have been displayed if we had used set! [[here]]
[[rather]] than [[permanent-set]]! ?

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p60 -->

## 4.3.3 · Exercise 4.52

> [!summary] Takeaway
> Exercise 4.52.

**Key:** Exercise 4.52. Implement a new construct called if-fail that permits the user to catch the failure of an expression.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.52.
- Implement a new construct called if-fail that permits the user to catch the failure of an expression.

</details>

<details><summary>Full source</summary>

Exercise 4.52. [[Implement]] a new construct called [[if-fail]] that permits the user to
catch the [[failure]] of an expression. [[If-fail]] takes [[two]]
expressions.  It evaluates the first expression as usual [[and]] returns
as usual if the [[evaluation]] succeeds.  If the [[evaluation]] fails,
however, the value of the second expression is returned, as in the
following example:

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p61 -->

## 4.3.3 · Amb-Eval input: (if-fail

> [!summary] Takeaway
> ;;; Amb-Eval input: (if-fail (let ((x (an-element-of '(1 3 5)))) (require (even? x)) x) 'all-odd) ;;; Starting a new problem ;;; Amb-Eval value: all-odd ;;; Amb-Eval input: (if-fail (let ((x (an-element-of '(1 3 5 8)))) (require (even? x)) x) 'all-odd) ;;; Starting a new problem ;;; Amb-Eval value: 8

**Key:** ;;; Amb-Eval input: (if-fail (let ((x (an-element-of '(1 3 5)))) (require (even? x)) x) 'all-odd) ;;; Starting a new problem ;;; Amb-Eval value: all-odd ;;; Amb-Eval input: (if-fail (let ((x (an-element-of '(1 3 5 8)))) (require (even? x)) x) 'all-odd) ;;; Starting a new problem ;;; Amb-Eval value: 8 The source illustrates amb-eval input: (if-fail.

<details><summary>Brief (verbatim)</summary>

- ;;; Amb-Eval input: (if-fail (let ((x (an-element-of '(1 3 5)))) (require (even? x)) x) 'all-odd) ;;; Starting a new problem ;;; Amb-Eval value: all-odd ;;; Amb-Eval input: (if-fail (let ((x (an-element-of '(1 3 5 8)))) (require (even? x)) x) 'all-odd) ;;; Starting a new problem ;;; Amb-Eval value: 8

</details>

<details><summary>Full source</summary>

;;; [[Amb-Eval]] input: ([[if-fail]] ([[let]] ((x ([[an-element-of]] '(1 3 5)))) (require ([[even]]? x)) x) '[[all-odd]]) ;;; Starting a new problem ;;; [[Amb-Eval]] value: [[all-odd]] ;;; [[Amb-Eval]] input: ([[if-fail]] ([[let]] ((x ([[an-element-of]] '(1 3 5 8)))) (require ([[even]]? x)) x) '[[all-odd]]) ;;; Starting a new problem ;;; [[Amb-Eval]] value: 8

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p62 -->

## 4.3.3 · Exercise 4.53

> [!summary] Takeaway
> Exercise 4.53.

**Key:** Exercise 4.53. With permanent-set! as described in exercise 4.51 and if-fail as in exercise 4.52 , what will be the result of evaluating

<details><summary>Brief (verbatim)</summary>

- Exercise 4.53.
- With permanent-set! as described in exercise 4.51 and if-fail as in exercise 4.52 , what will be the result of evaluating

</details>

<details><summary>Full source</summary>

Exercise 4.53. With [[permanent-set]]! as described in
exercise 4.51 [[and]] [[if-fail]] as in
exercise 4.52 , what will be the result of evaluating

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p63 -->

## 4.3.3 · let ((pairs '())) (if-fail

> [!summary] Takeaway
> (let ((pairs '())) (if-fail (let ((p (prime-sum-pair '(1 3 5 8) '(20 35 110)))) (permanent-set! pairs (cons p pairs)) (amb)) pairs))

**Key:** (let ((pairs '())) (if-fail (let ((p (prime-sum-pair '(1 3 5 8) '(20 35 110)))) (permanent-set! pairs (cons p pairs)) (amb)) pairs)) The source illustrates let ((pairs '())) (if-fail.

<details><summary>Brief (verbatim)</summary>

- (let ((pairs '())) (if-fail (let ((p (prime-sum-pair '(1 3 5 8) '(20 35 110)))) (permanent-set! pairs (cons p pairs)) (amb)) pairs))

</details>

<details><summary>Full source</summary>

([[let]] (([[pairs]] '()))

  ([[if-fail]] ([[let]] ((p ([[prime-sum-pair]] '(1 3 5 8) '(20 35 110))))

             ([[permanent-set]]! [[pairs]] ([[cons]] p [[pairs]]))

             ([[amb]]))

           [[pairs]]))

</details>

```scheme
(let ((pairs '()))

  (if-fail (let ((p (prime-sum-pair '(1 3 5 8) '(20 35 110))))

             (permanent-set! pairs (cons p pairs))

             (amb))

           pairs))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p64 -->

## 4.3.3 · Exercise 4.54

> [!summary] Takeaway
> Exercise 4.54.

**Key:** Exercise 4.54. If we had not realized that require could be implemented as an ordinary procedure that uses amb , to be defined by the user as part of a nondeterministic program, we would have had to implement it as a special form.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.54.
- If we had not realized that require could be implemented as an ordinary procedure that uses amb , to be defined by the user as part of a nondeterministic program, we would have had to implement it as a special form.

</details>

<details><summary>Full source</summary>

Exercise 4.54. If we had not realized that require could be implemented as an
ordinary procedure that uses [[amb]] , to be defined by the user as
[[part]] of a [[nondeterministic]] program, we would have had to [[implement]] it
as a special form.  This would require syntax [[procedures]]

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p65 -->

## 4.3.3 · define (require? exp

> [!summary] Takeaway
> (define (require? exp) (tagged-list? exp 'require)) (define (require-predicate exp) (cadr exp))

**Key:** (define (require? exp) (tagged-list? exp 'require)) (define (require-predicate exp) (cadr exp)) The source illustrates define (require? exp.

<details><summary>Brief (verbatim)</summary>

- (define (require? exp) (tagged-list? exp 'require)) (define (require-predicate exp) (cadr exp))

</details>

<details><summary>Full source</summary>

(define (require? [[exp]]) ([[tagged-list]]? [[exp]] 'require))


(define ([[require-predicate]] [[exp]]) (cadr [[exp]]))

</details>

```scheme
(define (require? exp) (tagged-list? exp 'require))


(define (require-predicate exp) (cadr exp))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p66 -->

## 4.3.3 · and a new

> [!summary] Takeaway
> and a new clause in the dispatch in analyze

**Key:** and a new clause in the dispatch in analyze The source illustrates and a new.

<details><summary>Brief (verbatim)</summary>

- and a new clause in the dispatch in analyze

</details>

<details><summary>Full source</summary>

[[and]] a new clause in the dispatch in [[analyze]]

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p67 -->

## 4.3.3 · require? exp) (analyze-require

> [!summary] Takeaway
> ((require? exp) (analyze-require exp))

**Key:** ((require? exp) (analyze-require exp)) The source illustrates require? exp) (analyze-require.

<details><summary>Brief (verbatim)</summary>

- ((require? exp) (analyze-require exp))

</details>

<details><summary>Full source</summary>

((require? [[exp]]) ([[analyze-require]] [[exp]]))

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p68 -->

## 4.3.3 · as well the

> [!summary] Takeaway
> as well the procedure analyze-require that handles require expressions.

**Key:** as well the procedure analyze-require that handles require expressions. Complete the following definition of analyze-require .

<details><summary>Brief (verbatim)</summary>

- as well the procedure analyze-require that handles require expressions.
- Complete the following definition of analyze-require .

</details>

<details><summary>Full source</summary>

as well the procedure [[analyze-require]] that handles require expressions.  [[Complete]] the following definition of [[analyze-require]] .

</details>

<!-- uri: book://sicp/ch4/sec4.3.3/p69 -->

## 4.3.3 · define (analyze-require exp

> [!summary] Takeaway
> (define (analyze-require exp) (let ((pproc (analyze (require-predicate exp)))) (lambda (env succeed fail) (pproc env (lambda (pred-value fail2) (if <??> <??> (succeed 'ok fail2))) fail))))

**Key:** (define (analyze-require exp) (let ((pproc (analyze (require-predicate exp)))) (lambda (env succeed fail) (pproc env (lambda (pred-value fail2) (if <??> <??> (succeed 'ok fail2))) fail)))) The source illustrates define (analyze-require exp.

<details><summary>Brief (verbatim)</summary>

- (define (analyze-require exp) (let ((pproc (analyze (require-predicate exp)))) (lambda (env succeed fail) (pproc env (lambda (pred-value fail2) (if <??> <??> (succeed 'ok fail2))) fail))))

</details>

<details><summary>Full source</summary>

(define ([[analyze-require]] [[exp]])

  ([[let]] ((pproc ([[analyze]] ([[require-predicate]] [[exp]]))))

    (lambda ([[env]] succeed fail)

      (pproc [[env]]

             (lambda ([[pred-value]] fail2)

               (if <??>

                   <??>

                   (succeed 'ok fail2)))

             fail))))

</details>

```scheme
(define (analyze-require exp)

  (let ((pproc (analyze (require-predicate exp))))

    (lambda (env succeed fail)

      (pproc env

             (lambda (pred-value fail2)

               (if <??>

                   <??>

                   (succeed 'ok fail2)))

             fail))))
```

<!-- uri: book://sicp/ch4/sec4.3.3/p70 -->

## 4.3.3 · 42 We assume

> [!summary] Takeaway
> 42 We assume that we have previously defined a procedure prime? that tests whether numbers are prime.

**Key:** 42 We assume that we have previously defined a procedure prime? that tests whether numbers are prime. Even with prime? defined, the prime-sum-pair procedure may look suspiciously like the unhelpful “pseudo-Lisp” attempt to define the square-root function, which we described at the beginning of section 1.1.7 .

<details><summary>Brief (verbatim)</summary>

- 42 We assume that we have previously defined a procedure prime? that tests whether numbers are prime.
- Even with prime? defined, the prime-sum-pair procedure may look suspiciously like the unhelpful “pseudo-Lisp” attempt to define the square-root function, which we described at the beginning of section 1.1.7 .

</details>

<details><summary>Full source</summary>

42 We assume that we have previously defined a
procedure prime? that tests whether [[numbers]] [[are]] prime.  [[Even]] with prime? defined, the [[prime-sum-pair]] procedure may look
suspiciously [[like]] the unhelpful “pseudo-[[Lisp]]” attempt to define the
[[square-root]] function, which we described at the beginning of
[[section]] 1.1.7 .  In fact, a [[square-root]] procedure along those
lines can [[actually]] be formulated as a [[nondeterministic]] program.
By incorporating a search mechanism into the evaluator, we
[[are]] eroding the distinction between purely declarative descriptions
[[and]] imperative specifications of [[how]] to [[compute]] answers.  We'll go
[[even]] farther in this direction in
[[section]] 4.4 . 43 The idea of [[amb]] for [[nondeterministic]] programming was first described in 1961 by [[John]] McCarthy ([[see]] McCarthy 1967). 44 In actuality, the distinction between nondeterministically
returning a single choice [[and]] returning all choices depends somewhat
on [[our]] point of view.  From the perspective of the code that uses the
value, the [[nondeterministic]] choice returns a single value.  From the
perspective of the programmer designing the code, the [[nondeterministic]]
choice potentially returns all possible values, [[and]] the [[computation]]
branches so that each value is investigated separately. 45 [[One]] might object that this is a hopelessly
inefficient mechanism.  It might require millions of processors to
solve some easily stated problem this way, [[and]] most of the time most
of those processors would be idle.  This objection should be taken in
the context of [[history]].  [[Memory]] used to be considered [[just]] such an
expensive commodity. In 1964 a megabyte of RAM cost about $400,000.
Now every personal [[computer]] has many megabytes of RAM, [[and]] most of the
time most of that RAM is unused.  It is hard to underestimate the cost
of mass-produced electronics. 46 Automagically: “Automatically, [[but]] in a way
which, for some reason (typically because it is too complicated, or
too ugly, or perhaps [[even]] too trivial), the speaker doesn't feel [[like]]
explaining.”  (Steele 1983, Raymond 1993) 47 The integration of automatic search strategies into programming languages has had a long [[and]] checkered [[history]].  The
first suggestions that [[nondeterministic]] [[algorithms]] might be elegantly
encoded in a programming language with search [[and]] automatic
backtracking came from Robert [[Floyd]] (1967). [[Carl]] Hewitt
(1969) invented a programming language called Planner that explicitly
supported automatic chronological backtracking, providing for a
[[built-in]] [[depth-first]] search strategy. Sussman, Winograd, [[and]] Charniak
(1971) implemented a subset of this language, called MicroPlanner,
which was used to support work in problem solving [[and]] robot planning.
Similar ideas, arising from [[logic]] [[and]] theorem proving, led to the
genesis in Edinburgh [[and]] Marseille of the elegant language Prolog
(which we will discuss in [[section]] 4.4 ).  After
sufficient frustration with automatic search, McDermott [[and]] Sussman
(1972) developed a language called [[Conniver]], which included [[mechanisms]]
for placing the search strategy under programmer control.  This proved
unwieldy, however, [[and]] Sussman [[and]] Stallman (1975) found a more
tractable approach while investigating methods of symbolic analysis
for [[electrical]] [[circuits]].  [[They]] developed a non-chronological
backtracking [[scheme]] that was based on tracing out the logical
dependencies connecting facts, a technique that has come to be known
as dependency-directed backtracking .  [[Although]] [[their]] method was
complex, it produced reasonably efficient [[programs]] because it did
little redundant search. [[Doyle]] (1979) [[and]] McAllester (1978, 1980)
generalized [[and]] clarified the methods of Stallman [[and]] Sussman,
developing a new paradigm for formulating search that is now called truth maintenance .  Modern problem-solving systems all
[[use]] some form of truth-maintenance system as a substrate.  [[See]] [[Forbus]]
[[and]] deKleer 1993 for a discussion of elegant ways to [[build]]
truth-maintenance systems [[and]] applications [[using]] truth maintenance. Zabih, McAllester, [[and]]
Chapman 1987 describes a [[nondeterministic]] extension to [[Scheme]] that
is based on [[amb]] ; it is similar to the interpreter described in
this [[section]], [[but]] more sophisticated, because it uses
dependency-directed backtracking [[rather]] than chronological backtracking.  Winston 1992 gives an [[introduction]] to [[both]] kinds of
backtracking. 48 [[Our]] program uses the following procedure to [[determine]]
if the [[elements]] of a [[list]] [[are]] distinct: (define (distinct? items) (cond ((null? items) true) ((null? (cdr items)) true) ((member (car items) (cdr items)) false) ([[else]] (distinct? (cdr items))))) Member is [[like]] memq except that it uses equal? [[instead]]
of eq? to [[test]] for equality. 49 This is taken from a booklet called “Problematical
Recreations,” published in the 1960s by Litton Industries, where it
is attributed to the Kansas State Engineer . 50 [[Here]] we [[use]] the convention that the first element of each [[list]]
designates the [[part]] of speech for the rest of the words in the [[list]]. 51 Notice that [[parse-word]] uses set! to [[modify]] the
unparsed input [[list]].  For this to work, [[our]] [[amb]] evaluator must
undo the effects of set! operations when it backtracks. 52 Observe that this
definition is [[recursive]] – a verb may be followed by [[any]] number
of prepositional phrases. 53 This kind of grammar can become arbitrarily complex, [[but]] it is only a toy as far as real language understanding is concerned.
Real natural-language understanding by [[computer]] requires an elaborate
mixture of syntactic analysis [[and]] interpretation of meaning.  On the
other hand, [[even]] toy parsers can be useful in supporting flexible
command languages for [[programs]] such as [[information-retrieval]] systems. Winston 1992 discusses [[computational]] approaches to real
language understanding [[and]] also the applications of simple grammars to
command languages. 54 [[Although Alyssa]]'s idea works [[just]] fine ([[and]] is
surprisingly simple), the sentences that it generates [[are]] a bit
boring – [[they]] [[don]]'t sample the possible sentences of this language in
a very interesting way.  In fact, the grammar is highly [[recursive]] in
many places, [[and]] [[Alyssa]]'s technique “falls into” [[one]] of these recursions [[and]]
gets stuck.  [[See]] exercise 4.50 for a way to deal with this. 55 We chose to [[implement]] the [[lazy]] evaluator in
[[section]] 4.2 as a modification of the ordinary
metacircular evaluator of [[section]] 4.1.1 .  In
[[contrast]], we will base the [[amb]] evaluator on the analyzing evaluator
of [[section]] 4.1.7 , because the [[execution]] [[procedures]]
in that evaluator provide a convenient framework for [[implementing]]
backtracking. 56 We assume that the evaluator supports [[let]] ([[see]] exercise 4.22 ),
which we have used in [[our]] [[nondeterministic]] [[programs]]. 57 We didn't worry about undoing [[definitions]], [[since]] we can assume that internal [[definitions]] [[are]] scanned out
([[section]] 4.1.6 ).

</details>

<!-- uri: book://sicp/ch4/sec4.4/p1 -->

## 4.4 · In chapter 1

> [!summary] Takeaway
> In chapter 1 we stressed that computer science deals with imperative (how to) knowledge, whereas mathematics deals with declarative (what is) knowledge.

**Key:** In chapter 1 we stressed that computer science deals with imperative (how to) knowledge, whereas mathematics deals with declarative (what is) knowledge. Indeed, programming languages require that the programmer express knowledge in a form that indicates the step-by-step methods for solving particular problems.

<details><summary>Brief (verbatim)</summary>

- In chapter 1 we stressed that computer science deals with imperative (how to) knowledge, whereas mathematics deals with declarative (what is) knowledge.
- Indeed, programming languages require that the programmer express knowledge in a form that indicates the step-by-step methods for solving particular problems.

</details>

<details><summary>Full source</summary>

In chapter 1 we stressed that [[computer science]] deals with imperative
([[how]] to) knowledge, [[whereas]] [[mathematics]] deals with declarative (what
is) knowledge.  [[Indeed]], programming languages require that the
programmer express knowledge in a form that indicates the step-by-step
methods for solving particular problems.  On the other hand,
[[high-level]] languages provide, as [[part]] of the language implementation,
a substantial [[amount]] of methodological knowledge that frees
the user from concern with numerous details of [[how]] a specified
[[computation]] will progress.

</details>

<!-- uri: book://sicp/ch4/sec4.4/p2 -->

## 4.4 · Most programming languages

> [!summary] Takeaway
> Most programming languages, including Lisp, are organized around computing the values of mathematical functions.

**Key:** Most programming languages, including Lisp, are organized around computing the values of mathematical functions. Expression-oriented languages (such as Lisp, Fortran, and Algol) capitalize on the “pun” that an expression that describes the value of a function may also be interpreted as a means of computing that value.

<details><summary>Brief (verbatim)</summary>

- Most programming languages, including Lisp, are organized around computing the values of mathematical functions.
- Expression-oriented languages (such as Lisp, Fortran, and Algol) capitalize on the “pun” that an expression that describes the value of a function may also be interpreted as a means of computing that value.

</details>

<details><summary>Full source</summary>

Most programming languages, including [[Lisp]], [[are]] organized around
[[computing]] the values of mathematical functions.  [[Expression-oriented]]
languages (such as [[Lisp]], [[Fortran]], [[and]] [[Algol]]) capitalize on the “pun”
that an expression that describes the value of a function may also be
interpreted as a means of [[computing]] that value.  Because of this, most
programming languages [[are]] strongly biased [[toward]] unidirectional
computations (computations with [[well-defined]] inputs [[and]] outputs).
There [[are]], however, radically different programming languages that
relax this bias.  We saw [[one]] such example in
[[section]] 3.3.5 , where the [[objects]] of [[computation]] were
arithmetic [[constraints]].  In a constraint system the direction [[and]] the
order of [[computation]] [[are]] not so well specified; in carrying out a
[[computation]] the system must [[therefore]] provide more detailed “[[how]] to”
knowledge than would be the case with an ordinary arithmetic
[[computation]].  This [[does]] not mean, however, that the user is released
altogether from the responsibility of providing imperative knowledge.
There [[are]] many constraint networks that [[implement]] the same set of
[[constraints]], [[and]] the user must [[choose]] from the set of mathematically
equivalent networks a suitable network to specify a particular
[[computation]].

</details>

<!-- uri: book://sicp/ch4/sec4.4/p3 -->

## 4.4 · The nondeterministic program

> [!summary] Takeaway
> The nondeterministic program evaluator of section 4.3 also moves away from the view that programming is about constructing algorithms for computing unidirectional functions.

**Key:** The nondeterministic program evaluator of section 4.3 also moves away from the view that programming is about constructing algorithms for computing unidirectional functions. In a nondeterministic language, expressions can have more than one value, and, as a result, the computation is dealing with relations rather than with single-valued functions.

<details><summary>Brief (verbatim)</summary>

- The nondeterministic program evaluator of section 4.3 also moves away from the view that programming is about constructing algorithms for computing unidirectional functions.
- In a nondeterministic language, expressions can have more than one value, and, as a result, the computation is dealing with relations rather than with single-valued functions.

</details>

<details><summary>Full source</summary>

The [[nondeterministic]] program evaluator of
[[section]] 4.3 also moves away from the
view that programming is about [[constructing]] [[algorithms]] for [[computing]]
unidirectional functions.  In a [[nondeterministic]] language, expressions
can have more than [[one]] value, [[and]], as a result, the [[computation]] is [[dealing]] with relations [[rather]] than with
[[single-valued]] functions.  [[Logic]] programming extends this idea by
[[combining]] a relational vision of programming with a powerful kind of
symbolic pattern matching called unification . 58

</details>

<!-- uri: book://sicp/ch4/sec4.4/p4 -->

## 4.4 · This approach, when

> [!summary] Takeaway
> This approach, when it works, can be a very powerful way to write programs.

**Key:** This approach, when it works, can be a very powerful way to write programs. Part of the power comes from the fact that a single “what is” fact can be used to solve a number of different problems that would have different “how to” components.

<details><summary>Brief (verbatim)</summary>

- This approach, when it works, can be a very powerful way to write programs.
- Part of the power comes from the fact that a single “what is” fact can be used to solve a number of different problems that would have different “how to” components.

</details>

<details><summary>Full source</summary>

This approach, when it works, can be a very powerful way to [[write]]
[[programs]].  [[Part]] of the power comes from the fact that a single “what
is” fact can be used to solve a number of different problems that
would have different “[[how]] to” components.  As an example, consider
the append operation, which takes [[two]] lists as arguments [[and]]
combines [[their]] [[elements]] to form a single [[list]].  In a procedural
language such as [[Lisp]], we could define append in [[terms]] of the
basic [[list]] constructor [[cons]] , as we did in
[[section]] 2.2.1 :

</details>

<!-- uri: book://sicp/ch4/sec4.4/p5 -->

## 4.4 · define (append x

> [!summary] Takeaway
> (define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y))))

**Key:** (define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y)))) The source illustrates define (append x.

<details><summary>Brief (verbatim)</summary>

- (define (append x y) (if (null? x) y (cons (car x) (append (cdr x) y))))

</details>

<details><summary>Full source</summary>

(define (append x y)

  (if (null? x)

      y

      ([[cons]] (car x) (append (cdr x) y))))

</details>

```scheme
(define (append x y)

  (if (null? x)

      y

      (cons (car x) (append (cdr x) y))))
```

<!-- uri: book://sicp/ch4/sec4.4/p6 -->

## 4.4 · This procedure can

> [!summary] Takeaway
> This procedure can be regarded as a translation into Lisp of the following two rules, the first of which covers the case where the first list is empty and the second of which handles the case of a nonempty list, which is a cons of two parts:

**Key:** This procedure can be regarded as a translation into Lisp of the following two rules, the first of which covers the case where the first list is empty and the second of which handles the case of a nonempty list, which is a cons of two parts: The source illustrates this procedure can.

<details><summary>Brief (verbatim)</summary>

- This procedure can be regarded as a translation into Lisp of the following two rules, the first of which covers the case where the first list is empty and the second of which handles the case of a nonempty list, which is a cons of two parts:

</details>

<details><summary>Full source</summary>

This procedure can be regarded as a translation into [[Lisp]] of the
following [[two]] [[rules]], the first of which covers the case where the
first [[list]] is [[empty]] [[and]] the second of which handles the case of a
nonempty [[list]], which is a [[cons]] of [[two]] parts:

</details>

<!-- uri: book://sicp/ch4/sec4.4/p7 -->

## 4.4 · For any list

> [!summary] Takeaway
> For any list y , the empty list and y append to form y .

**Key:** For any list y , the empty list and y append to form y . The source illustrates for any list.

<details><summary>Brief (verbatim)</summary>

- For any list y , the empty list and y append to form y .

</details>

<details><summary>Full source</summary>

For [[any]] [[list]] y , the [[empty]] [[list]] [[and]] y append to form y .

</details>

<!-- uri: book://sicp/ch4/sec4.4/p8 -->

## 4.4 · For any u

> [!summary] Takeaway
> For any u , v , y , and z , (cons u v) and y append to form (cons u z) if v and y append to form z .

**Key:** For any u , v , y , and z , (cons u v) and y append to form (cons u z) if v and y append to form z . 59

<details><summary>Brief (verbatim)</summary>

- For any u , v , y , and z , (cons u v) and y append to form (cons u z) if v and y append to form z .
- 59

</details>

<details><summary>Full source</summary>

For [[any]] u , v , y , [[and]] z , ([[cons]] u v) [[and]] y append to form ([[cons]] u z) if v [[and]] y append to form z . 59

</details>

<!-- uri: book://sicp/ch4/sec4.4/p9 -->

## 4.4 · Using the append

> [!summary] Takeaway
> Using the append procedure, we can answer questions such as

**Key:** Using the append procedure, we can answer questions such as The source illustrates using the append.

<details><summary>Brief (verbatim)</summary>

- Using the append procedure, we can answer questions such as

</details>

<details><summary>Full source</summary>

[[Using]] the append procedure, we can answer questions such as

</details>

<!-- uri: book://sicp/ch4/sec4.4/p10 -->

## 4.4 · Find the append

> [!summary] Takeaway
> Find the append of (a b) and (c d) .

**Key:** Find the append of (a b) and (c d) . The source illustrates find the append.

<details><summary>Brief (verbatim)</summary>

- Find the append of (a b) and (c d) .

</details>

<details><summary>Full source</summary>

[[Find]] the append of (a b) [[and]] (c d) .

</details>

<!-- uri: book://sicp/ch4/sec4.4/p11 -->

## 4.4 · But the same

> [!summary] Takeaway
> But the same two rules are also sufficient for answering the following sorts of questions, which the procedure can't answer:

**Key:** But the same two rules are also sufficient for answering the following sorts of questions, which the procedure can't answer: The source illustrates but the same.

<details><summary>Brief (verbatim)</summary>

- But the same two rules are also sufficient for answering the following sorts of questions, which the procedure can't answer:

</details>

<details><summary>Full source</summary>

[[But]] the same [[two]] [[rules]] [[are]] also sufficient for answering the following
sorts of questions, which the procedure can't answer:

</details>

<!-- uri: book://sicp/ch4/sec4.4/p12 -->

## 4.4 · Find a list

> [!summary] Takeaway
> Find a list y that append s with (a b) to produce (a b c d) .

**Key:** Find a list y that append s with (a b) to produce (a b c d) . Find all x and y that append to form (a b c d) .

<details><summary>Brief (verbatim)</summary>

- Find a list y that append s with (a b) to produce (a b c d) .
- Find all x and y that append to form (a b c d) .

</details>

<details><summary>Full source</summary>

[[Find]] a [[list]] y that append s with (a b) to [[produce]] (a b c d) . [[Find]] all x [[and]] y that append to form (a b c
d) .

</details>

<!-- uri: book://sicp/ch4/sec4.4/p13 -->

## 4.4 · In a logic

> [!summary] Takeaway
> In a logic programming language, the programmer writes an append “procedure” by stating the two rules about append given above.

**Key:** In a logic programming language, the programmer writes an append “procedure” by stating the two rules about append given above. “How to” knowledge is provided automatically by the interpreter to allow this single pair of rules to be used to answer all three types of questions about append .

<details><summary>Brief (verbatim)</summary>

- In a logic programming language, the programmer writes an append “procedure” by stating the two rules about append given above.
- “How to” knowledge is provided automatically by the interpreter to allow this single pair of rules to be used to answer all three types of questions about append .

</details>

<details><summary>Full source</summary>

In a [[logic]] programming language, the programmer writes an append “procedure” by stating the [[two]] [[rules]] about append [[given]] above.
“[[How]] to” knowledge is provided automatically by the interpreter to
allow this single pair of [[rules]] to be used to answer all three types
of questions about append . 60

</details>

<!-- uri: book://sicp/ch4/sec4.4/p14 -->

## 4.4 · Contemporary logic programming

> [!summary] Takeaway
> Contemporary logic programming languages (including the one we implement here) have substantial deficiencies, in that their general “how to” methods can lead them into spurious infinite loops or other undesirable behavior.

**Key:** Contemporary logic programming languages (including the one we implement here) have substantial deficiencies, in that their general “how to” methods can lead them into spurious infinite loops or other undesirable behavior. Logic programming is an active field of research in computer science.

<details><summary>Brief (verbatim)</summary>

- Contemporary logic programming languages (including the one we implement here) have substantial deficiencies, in that their general “how to” methods can lead them into spurious infinite loops or other undesirable behavior.
- Logic programming is an active field of research in computer science.

</details>

<details><summary>Full source</summary>

[[Contemporary]] [[logic]] programming languages (including the [[one]] we
[[implement]] [[here]]) have substantial deficiencies, in that [[their]] general
“[[how]] to” methods can lead them into spurious infinite loops or other
undesirable behavior.
[[Logic]] programming is an active field of research in [[computer science]]. 61

</details>

<!-- uri: book://sicp/ch4/sec4.4/p15 -->

## 4.4 · Earlier in this

> [!summary] Takeaway
> Earlier in this chapter we explored the technology of implementing interpreters and described the elements that are essential to an interpreter for a Lisp-like language (indeed, to an interpreter for any conventional language).

**Key:** Earlier in this chapter we explored the technology of implementing interpreters and described the elements that are essential to an interpreter for a Lisp-like language (indeed, to an interpreter for any conventional language). Now we will apply these ideas to discuss an interpreter for a logic programming language.

<details><summary>Brief (verbatim)</summary>

- Earlier in this chapter we explored the technology of implementing interpreters and described the elements that are essential to an interpreter for a Lisp-like language (indeed, to an interpreter for any conventional language).
- Now we will apply these ideas to discuss an interpreter for a logic programming language.

</details>

<details><summary>Full source</summary>

[[Earlier]] in this chapter we explored the [[technology]] of [[implementing]]
interpreters [[and]] described the [[elements]] that [[are]] essential to an
interpreter for a [[Lisp]]-[[like]] language ([[indeed]], to an interpreter for
[[any]] conventional language).  Now we will [[apply]] these ideas to discuss
an interpreter for a [[logic]] programming language.  We [[call]] this language the [[query]] language , because it is very useful for
retrieving information from [[data]] bases by formulating queries ,
or questions, expressed in the language.  [[Even]] though the [[query]]
language is very different from [[Lisp]], we will [[find]] it convenient to
[[describe]] the language in [[terms]] of the same general framework we have
been [[using]] all along: as a collection of primitive [[elements]], together
with means of combination that enable us to combine simple [[elements]] to
create more complex [[elements]] [[and]] means of abstraction that enable us
to regard complex [[elements]] as single conceptual units.  An interpreter
for a [[logic]] programming language is considerably more complex than an
interpreter for a language [[like]] [[Lisp]].  [[Nevertheless]], we will [[see]] that [[our]] [[query]]-language interpreter contains many of the same [[elements]]
found in the interpreter of [[section]] 4.1 .  In particular,
there will be an “[[eval]]” [[part]] that classifies expressions [[according]]
to [[type]] [[and]] an “[[apply]]” [[part]] that implements the language's
abstraction mechanism ([[procedures]] in the case of [[Lisp]], [[and]] [[rules]] in the case of [[logic]] programming).  Also, a central role is played in
the implementation by a frame [[data]] structure, which determines the
correspondence between symbols [[and]] [[their]] associated values.  [[One]]
[[additional]] interesting aspect of [[our]] [[query]]-language implementation is
that we [[make]] substantial [[use]] of [[streams]], which were introduced in
chapter 3.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p1 -->

## 4.4.1 · Logic programming excels

> [!summary] Takeaway
> Logic programming excels in providing interfaces to data bases for information retrieval.

**Key:** Logic programming excels in providing interfaces to data bases for information retrieval. The query language we shall implement in this chapter is designed to be used in this way.

<details><summary>Brief (verbatim)</summary>

- Logic programming excels in providing interfaces to data bases for information retrieval.
- The query language we shall implement in this chapter is designed to be used in this way.

</details>

<details><summary>Full source</summary>

[[Logic]] programming excels in providing interfaces to [[data]] bases for
information retrieval.  The [[query]] language we shall [[implement]] in this
chapter is designed to be used in this way.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p2 -->

## 4.4.1 · In order to

> [!summary] Takeaway
> In order to illustrate what the query system does, we will show how it can be used to manage the data base of personnel records for Microshaft, a thriving high-technology company in the Boston area.

**Key:** In order to illustrate what the query system does, we will show how it can be used to manage the data base of personnel records for Microshaft, a thriving high-technology company in the Boston area. The language provides pattern-directed access to personnel information and can also take advantage of general rules in order to make logical deductions.

<details><summary>Brief (verbatim)</summary>

- In order to illustrate what the query system does, we will show how it can be used to manage the data base of personnel records for Microshaft, a thriving high-technology company in the Boston area.
- The language provides pattern-directed access to personnel information and can also take advantage of general rules in order to make logical deductions.

</details>

<details><summary>Full source</summary>

In order to [[illustrate]] what the [[query]] system [[does]], we will [[show]] [[how]] it
can be used to manage the [[data]] base of personnel records for Microshaft, a thriving [[high-technology]] company in the
[[Boston]] area.  The language provides pattern-directed access to
personnel information [[and]] can also take advantage of general [[rules]] in
order to [[make]] logical deductions.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p3 -->

## 4.4.1 · The personnel data

> [!summary] Takeaway
> The personnel data base for Microshaft contains assertions about company personnel.

**Key:** The personnel data base for Microshaft contains assertions about company personnel. Here is the information about Ben Bitdiddle, the resident computer wizard:

<details><summary>Brief (verbatim)</summary>

- The personnel data base for Microshaft contains assertions about company personnel.
- Here is the information about Ben Bitdiddle, the resident computer wizard:

</details>

<details><summary>Full source</summary>

The personnel [[data]] base for Microshaft
contains assertions about company personnel.  [[Here]] is the
information about [[Ben Bitdiddle]], the resident [[computer]] wizard:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p4 -->

## 4.4.1 · address (Bitdiddle Ben

> [!summary] Takeaway
> (address (Bitdiddle Ben) (Slumerville (Ridge Road) 10)) (job (Bitdiddle Ben) (computer wizard)) (salary (Bitdiddle Ben) 60000)

**Key:** (address (Bitdiddle Ben) (Slumerville (Ridge Road) 10)) (job (Bitdiddle Ben) (computer wizard)) (salary (Bitdiddle Ben) 60000) The source illustrates address (bitdiddle ben.

<details><summary>Brief (verbatim)</summary>

- (address (Bitdiddle Ben) (Slumerville (Ridge Road) 10)) (job (Bitdiddle Ben) (computer wizard)) (salary (Bitdiddle Ben) 60000)

</details>

<details><summary>Full source</summary>

([[address]] ([[Bitdiddle Ben]]) (Slumerville ([[Ridge Road]]) 10))

(job ([[Bitdiddle Ben]]) ([[computer]] wizard))

(salary ([[Bitdiddle Ben]]) 60000)

</details>

```scheme
(address (Bitdiddle Ben) (Slumerville (Ridge Road) 10))

(job (Bitdiddle Ben) (computer wizard))

(salary (Bitdiddle Ben) 60000)
```

<!-- uri: book://sicp/ch4/sec4.4.1/p5 -->

## 4.4.1 · Each assertion is

> [!summary] Takeaway
> Each assertion is a list (in this case a triple) whose elements can themselves be lists.

**Key:** Each assertion is a list (in this case a triple) whose elements can themselves be lists. The source illustrates each assertion is.

<details><summary>Brief (verbatim)</summary>

- Each assertion is a list (in this case a triple) whose elements can themselves be lists.

</details>

<details><summary>Full source</summary>

Each assertion is a [[list]] (in this case a triple) whose [[elements]] can
themselves be lists.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p6 -->

## 4.4.1 · As resident wizard

> [!summary] Takeaway
> As resident wizard, Ben is in charge of the company's computer division, and he supervises two programmers and one technician.

**Key:** As resident wizard, Ben is in charge of the company's computer division, and he supervises two programmers and one technician. Here is the information about them:

<details><summary>Brief (verbatim)</summary>

- As resident wizard, Ben is in charge of the company's computer division, and he supervises two programmers and one technician.
- Here is the information about them:

</details>

<details><summary>Full source</summary>

As resident wizard, [[Ben]] is in charge of the company's [[computer]]
[[division]], [[and]] he supervises [[two]] programmers [[and]] [[one]] technician.  [[Here]]
is the information about them:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p7 -->

## 4.4.1 · address (Hacker Alyssa

> [!summary] Takeaway
> (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78)) (job (Hacker Alyssa P) (computer programmer)) (salary (Hacker Alyssa P) 40000) (supervisor (Hacker Alyssa P) (Bitdiddle Ben)) (address (Fect Cy D) (Cambridge (Ames Street) 3)) (job (Fect Cy D) (computer programmer)) (salary (Fect Cy D) 35000) (supervisor (Fect Cy D) (Bitdiddle Ben)) (address (Tweakit Lem E) (Boston (Bay State Road) 22)) (job (Tweakit Lem E) (computer technician)) (salary (Tweakit Lem E) 25000) (supervisor (Tweakit Lem E) (Bitdiddle Ben))

**Key:** (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78)) (job (Hacker Alyssa P) (computer programmer)) (salary (Hacker Alyssa P) 40000) (supervisor (Hacker Alyssa P) (Bitdiddle Ben)) (address (Fect Cy D) (Cambridge (Ames Street) 3)) (job (Fect Cy D) (computer programmer)) (salary (Fect Cy D) 35000) (supervisor (Fect Cy D) (Bitdiddle Ben)) (address (Tweakit Lem E) (Boston (Bay State Road) 22)) (job (Tweakit Lem E) (computer technician)) (salary (Tweakit Lem E) 25000) (supervisor (Tweakit Lem E) (Bitdiddle Ben)) The source illustrates address (hacker alyssa.

<details><summary>Brief (verbatim)</summary>

- (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78)) (job (Hacker Alyssa P) (computer programmer)) (salary (Hacker Alyssa P) 40000) (supervisor (Hacker Alyssa P) (Bitdiddle Ben)) (address (Fect Cy D) (Cambridge (Ames Street) 3)) (job (Fect Cy D) (computer programmer)) (salary (Fect Cy D) 35000) (supervisor (Fect Cy D) (Bitdiddle Ben)) (address (Tweakit Lem E) (Boston (Bay State Road) 22)) (job (Tweakit Lem E) (computer technician)) (salary (Tweakit Lem E) 25000) (supervisor (Tweakit Lem E) (Bitdiddle Ben))

</details>

<details><summary>Full source</summary>

([[address]] ([[Hacker Alyssa]] P) ([[Cambridge]] (Mass Ave) 78))

(job ([[Hacker Alyssa]] P) ([[computer]] programmer))

(salary ([[Hacker Alyssa]] P) 40000)

(supervisor ([[Hacker Alyssa]] P) ([[Bitdiddle Ben]]))

([[address]] ([[Fect Cy]] D) ([[Cambridge]] ([[Ames Street]]) 3))

(job ([[Fect Cy]] D) ([[computer]] programmer))

(salary ([[Fect Cy]] D) 35000)

(supervisor ([[Fect Cy]] D) ([[Bitdiddle Ben]]))

([[address]] (Tweakit [[Lem]] E) ([[Boston]] ([[Bay State Road]]) 22))

(job (Tweakit [[Lem]] E) ([[computer]] technician))

(salary (Tweakit [[Lem]] E) 25000)

(supervisor (Tweakit [[Lem]] E) ([[Bitdiddle Ben]]))

</details>

```scheme
(address (Hacker Alyssa P) (Cambridge (Mass Ave) 78))

(job (Hacker Alyssa P) (computer programmer))

(salary (Hacker Alyssa P) 40000)

(supervisor (Hacker Alyssa P) (Bitdiddle Ben))

(address (Fect Cy D) (Cambridge (Ames Street) 3))

(job (Fect Cy D) (computer programmer))

(salary (Fect Cy D) 35000)

(supervisor (Fect Cy D) (Bitdiddle Ben))

(address (Tweakit Lem E) (Boston (Bay State Road) 22))

(job (Tweakit Lem E) (computer technician))

(salary (Tweakit Lem E) 25000)

(supervisor (Tweakit Lem E) (Bitdiddle Ben))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p8 -->

## 4.4.1 · There is also

> [!summary] Takeaway
> There is also a programmer trainee, who is supervised by Alyssa:

**Key:** There is also a programmer trainee, who is supervised by Alyssa: The source illustrates there is also.

<details><summary>Brief (verbatim)</summary>

- There is also a programmer trainee, who is supervised by Alyssa:

</details>

<details><summary>Full source</summary>

There is also a programmer trainee, who is supervised by [[Alyssa]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p9 -->

## 4.4.1 · address (Reasoner Louis

> [!summary] Takeaway
> (address (Reasoner Louis) (Slumerville (Pine Tree Road) 80)) (job (Reasoner Louis) (computer programmer trainee)) (salary (Reasoner Louis) 30000) (supervisor (Reasoner Louis) (Hacker Alyssa P))

**Key:** (address (Reasoner Louis) (Slumerville (Pine Tree Road) 80)) (job (Reasoner Louis) (computer programmer trainee)) (salary (Reasoner Louis) 30000) (supervisor (Reasoner Louis) (Hacker Alyssa P)) The source illustrates address (reasoner louis.

<details><summary>Brief (verbatim)</summary>

- (address (Reasoner Louis) (Slumerville (Pine Tree Road) 80)) (job (Reasoner Louis) (computer programmer trainee)) (salary (Reasoner Louis) 30000) (supervisor (Reasoner Louis) (Hacker Alyssa P))

</details>

<details><summary>Full source</summary>

([[address]] (Reasoner [[Louis]]) (Slumerville ([[Pine Tree Road]]) 80))

(job (Reasoner [[Louis]]) ([[computer]] programmer trainee))

(salary (Reasoner [[Louis]]) 30000)

(supervisor (Reasoner [[Louis]]) ([[Hacker Alyssa]] P))

</details>

```scheme
(address (Reasoner Louis) (Slumerville (Pine Tree Road) 80))

(job (Reasoner Louis) (computer programmer trainee))

(salary (Reasoner Louis) 30000)

(supervisor (Reasoner Louis) (Hacker Alyssa P))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p10 -->

## 4.4.1 · All of these

> [!summary] Takeaway
> All of these people are in the computer division, as indicated by the word computer as the first item in their job descriptions.

**Key:** All of these people are in the computer division, as indicated by the word computer as the first item in their job descriptions. The source illustrates all of these.

<details><summary>Brief (verbatim)</summary>

- All of these people are in the computer division, as indicated by the word computer as the first item in their job descriptions.

</details>

<details><summary>Full source</summary>

All of these [[people]] [[are]] in the [[computer]] [[division]], as indicated by the
word [[computer]] as the first item in [[their]] job descriptions.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p11 -->

## 4.4.1 · Ben is a

> [!summary] Takeaway
> Ben is a high-level employee.

**Key:** Ben is a high-level employee. His supervisor is the company's big wheel himself:

<details><summary>Brief (verbatim)</summary>

- Ben is a high-level employee.
- His supervisor is the company's big wheel himself:

</details>

<details><summary>Full source</summary>

[[Ben]] is a [[high-level]] employee.  [[His]] supervisor is the company's big
wheel himself:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p12 -->

## 4.4.1 · supervisor (Bitdiddle Ben

> [!summary] Takeaway
> (supervisor (Bitdiddle Ben) (Warbucks Oliver)) (address (Warbucks Oliver) (Swellesley (Top Heap Road))) (job (Warbucks Oliver) (administration big wheel)) (salary (Warbucks Oliver) 150000)

**Key:** (supervisor (Bitdiddle Ben) (Warbucks Oliver)) (address (Warbucks Oliver) (Swellesley (Top Heap Road))) (job (Warbucks Oliver) (administration big wheel)) (salary (Warbucks Oliver) 150000) The source illustrates supervisor (bitdiddle ben.

<details><summary>Brief (verbatim)</summary>

- (supervisor (Bitdiddle Ben) (Warbucks Oliver)) (address (Warbucks Oliver) (Swellesley (Top Heap Road))) (job (Warbucks Oliver) (administration big wheel)) (salary (Warbucks Oliver) 150000)

</details>

<details><summary>Full source</summary>

(supervisor ([[Bitdiddle Ben]]) (Warbucks Oliver))

([[address]] (Warbucks Oliver) ([[Swellesley]] (Top Heap Road)))

(job (Warbucks Oliver) (administration big wheel))

(salary (Warbucks Oliver) 150000)

</details>

```scheme
(supervisor (Bitdiddle Ben) (Warbucks Oliver))

(address (Warbucks Oliver) (Swellesley (Top Heap Road)))

(job (Warbucks Oliver) (administration big wheel))

(salary (Warbucks Oliver) 150000)
```

<!-- uri: book://sicp/ch4/sec4.4.1/p13 -->

## 4.4.1 · Besides the computer

> [!summary] Takeaway
> Besides the computer division supervised by Ben, the company has an accounting division, consisting of a chief accountant and his assistant:

**Key:** Besides the computer division supervised by Ben, the company has an accounting division, consisting of a chief accountant and his assistant: The source illustrates besides the computer.

<details><summary>Brief (verbatim)</summary>

- Besides the computer division supervised by Ben, the company has an accounting division, consisting of a chief accountant and his assistant:

</details>

<details><summary>Full source</summary>

[[Besides]] the [[computer]] [[division]] supervised by [[Ben]], the company has an
accounting [[division]], consisting of a chief accountant [[and]] [[his]]
assistant:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p14 -->

## 4.4.1 · address (Scrooge Eben

> [!summary] Takeaway
> (address (Scrooge Eben) (Weston (Shady Lane) 10)) (job (Scrooge Eben) (accounting chief accountant)) (salary (Scrooge Eben) 75000) (supervisor (Scrooge Eben) (Warbucks Oliver)) (address (Cratchet Robert) (Allston (N Harvard Street) 16)) (job (Cratchet Robert) (accounting scrivener)) (salary (Cratchet Robert) 18000) (supervisor (Cratchet Robert) (Scrooge Eben))

**Key:** (address (Scrooge Eben) (Weston (Shady Lane) 10)) (job (Scrooge Eben) (accounting chief accountant)) (salary (Scrooge Eben) 75000) (supervisor (Scrooge Eben) (Warbucks Oliver)) (address (Cratchet Robert) (Allston (N Harvard Street) 16)) (job (Cratchet Robert) (accounting scrivener)) (salary (Cratchet Robert) 18000) (supervisor (Cratchet Robert) (Scrooge Eben)) The source illustrates address (scrooge eben.

<details><summary>Brief (verbatim)</summary>

- (address (Scrooge Eben) (Weston (Shady Lane) 10)) (job (Scrooge Eben) (accounting chief accountant)) (salary (Scrooge Eben) 75000) (supervisor (Scrooge Eben) (Warbucks Oliver)) (address (Cratchet Robert) (Allston (N Harvard Street) 16)) (job (Cratchet Robert) (accounting scrivener)) (salary (Cratchet Robert) 18000) (supervisor (Cratchet Robert) (Scrooge Eben))

</details>

<details><summary>Full source</summary>

([[address]] (Scrooge Eben) (Weston (Shady Lane) 10))

(job (Scrooge Eben) (accounting chief accountant))

(salary (Scrooge Eben) 75000)

(supervisor (Scrooge Eben) (Warbucks Oliver))

([[address]] ([[Cratchet Robert]]) ([[Allston]] (N Harvard Street) 16))

(job ([[Cratchet Robert]]) (accounting scrivener))

(salary ([[Cratchet Robert]]) 18000)

(supervisor ([[Cratchet Robert]]) (Scrooge Eben))

</details>

```scheme
(address (Scrooge Eben) (Weston (Shady Lane) 10))

(job (Scrooge Eben) (accounting chief accountant))

(salary (Scrooge Eben) 75000)

(supervisor (Scrooge Eben) (Warbucks Oliver))

(address (Cratchet Robert) (Allston (N Harvard Street) 16))

(job (Cratchet Robert) (accounting scrivener))

(salary (Cratchet Robert) 18000)

(supervisor (Cratchet Robert) (Scrooge Eben))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p15 -->

## 4.4.1 · There is also

> [!summary] Takeaway
> There is also a secretary for the big wheel:

**Key:** There is also a secretary for the big wheel: The source illustrates there is also.

<details><summary>Brief (verbatim)</summary>

- There is also a secretary for the big wheel:

</details>

<details><summary>Full source</summary>

There is also a secretary for the big wheel:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p16 -->

## 4.4.1 · address (Aull DeWitt

> [!summary] Takeaway
> (address (Aull DeWitt) (Slumerville (Onion Square) 5)) (job (Aull DeWitt) (administration secretary)) (salary (Aull DeWitt) 25000) (supervisor (Aull DeWitt) (Warbucks Oliver))

**Key:** (address (Aull DeWitt) (Slumerville (Onion Square) 5)) (job (Aull DeWitt) (administration secretary)) (salary (Aull DeWitt) 25000) (supervisor (Aull DeWitt) (Warbucks Oliver)) The source illustrates address (aull dewitt.

<details><summary>Brief (verbatim)</summary>

- (address (Aull DeWitt) (Slumerville (Onion Square) 5)) (job (Aull DeWitt) (administration secretary)) (salary (Aull DeWitt) 25000) (supervisor (Aull DeWitt) (Warbucks Oliver))

</details>

<details><summary>Full source</summary>

([[address]] ([[Aull DeWitt]]) (Slumerville ([[Onion Square]]) 5))

(job ([[Aull DeWitt]]) (administration secretary))

(salary ([[Aull DeWitt]]) 25000)

(supervisor ([[Aull DeWitt]]) (Warbucks Oliver))

</details>

```scheme
(address (Aull DeWitt) (Slumerville (Onion Square) 5))

(job (Aull DeWitt) (administration secretary))

(salary (Aull DeWitt) 25000)

(supervisor (Aull DeWitt) (Warbucks Oliver))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p17 -->

## 4.4.1 · The data base

> [!summary] Takeaway
> The data base also contains assertions about which kinds of jobs can be done by people holding other kinds of jobs.

**Key:** The data base also contains assertions about which kinds of jobs can be done by people holding other kinds of jobs. For instance, a computer wizard can do the jobs of both a computer programmer and a computer technician:

<details><summary>Brief (verbatim)</summary>

- The data base also contains assertions about which kinds of jobs can be done by people holding other kinds of jobs.
- For instance, a computer wizard can do the jobs of both a computer programmer and a computer technician:

</details>

<details><summary>Full source</summary>

The [[data]] base also contains assertions about which kinds of jobs can
be done by [[people]] holding other kinds of jobs.  For instance, a
[[computer]] wizard can do the jobs of [[both]] a [[computer]] programmer [[and]] a
[[computer]] technician:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p18 -->

## 4.4.1 · can-do-job (computer wizard

> [!summary] Takeaway
> (can-do-job (computer wizard) (computer programmer)) (can-do-job (computer wizard) (computer technician))

**Key:** (can-do-job (computer wizard) (computer programmer)) (can-do-job (computer wizard) (computer technician)) The source illustrates can-do-job (computer wizard.

<details><summary>Brief (verbatim)</summary>

- (can-do-job (computer wizard) (computer programmer)) (can-do-job (computer wizard) (computer technician))

</details>

<details><summary>Full source</summary>

(can-do-job ([[computer]] wizard) ([[computer]] programmer))

(can-do-job ([[computer]] wizard) ([[computer]] technician))

</details>

```scheme
(can-do-job (computer wizard) (computer programmer))

(can-do-job (computer wizard) (computer technician))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p19 -->

## 4.4.1 · A computer programmer

> [!summary] Takeaway
> A computer programmer could fill in for a trainee:

**Key:** A computer programmer could fill in for a trainee: The source illustrates a computer programmer.

<details><summary>Brief (verbatim)</summary>

- A computer programmer could fill in for a trainee:

</details>

<details><summary>Full source</summary>

A [[computer]] programmer could [[fill]] in for a trainee:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p20 -->

## 4.4.1 · can-do-job (computer programmer

> [!summary] Takeaway
> (can-do-job (computer programmer) (computer programmer trainee))

**Key:** (can-do-job (computer programmer) (computer programmer trainee)) The source illustrates can-do-job (computer programmer.

<details><summary>Brief (verbatim)</summary>

- (can-do-job (computer programmer) (computer programmer trainee))

</details>

<details><summary>Full source</summary>

(can-do-job ([[computer]] programmer)

            ([[computer]] programmer trainee))

</details>

```scheme
(can-do-job (computer programmer)

            (computer programmer trainee))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p21 -->

## 4.4.1 · Also, as is

> [!summary] Takeaway
> Also, as is well known,

**Key:** Also, as is well known, The source illustrates also, as is.

<details><summary>Brief (verbatim)</summary>

- Also, as is well known,

</details>

<details><summary>Full source</summary>

Also, as is well known,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p22 -->

## 4.4.1 · can-do-job (administration secretary

> [!summary] Takeaway
> (can-do-job (administration secretary) (administration big wheel))

**Key:** (can-do-job (administration secretary) (administration big wheel)) The source illustrates can-do-job (administration secretary.

<details><summary>Brief (verbatim)</summary>

- (can-do-job (administration secretary) (administration big wheel))

</details>

<details><summary>Full source</summary>

(can-do-job (administration secretary)

            (administration big wheel))

</details>

```scheme
(can-do-job (administration secretary)

            (administration big wheel))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p23 -->

## 4.4.1 · The query language

> [!summary] Takeaway
> The query language allows users to retrieve information from the data base by posing queries in response to the system's prompt.

**Key:** The query language allows users to retrieve information from the data base by posing queries in response to the system's prompt. For example, to find all computer programmers one can say

<details><summary>Brief (verbatim)</summary>

- The query language allows users to retrieve information from the data base by posing queries in response to the system's prompt.
- For example, to find all computer programmers one can say

</details>

<details><summary>Full source</summary>

The [[query]] language allows [[users]] to retrieve information from the [[data]]
base by posing queries in response to the system's prompt.  For
example, to [[find]] all [[computer]] programmers [[one]] can say

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p24 -->

## 4.4.1 · Query input: (job

> [!summary] Takeaway
> ;;; Query input: (job ?x (computer programmer))

**Key:** ;;; Query input: (job ?x (computer programmer)) The source illustrates query input: (job.

<details><summary>Brief (verbatim)</summary>

- ;;; Query input: (job ?x (computer programmer))

</details>

<details><summary>Full source</summary>

;;; [[Query]] input: (job ?x ([[computer]] programmer))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p25 -->

## 4.4.1 · The system will

> [!summary] Takeaway
> The system will respond with the following items:

**Key:** The system will respond with the following items: The source illustrates the system will.

<details><summary>Brief (verbatim)</summary>

- The system will respond with the following items:

</details>

<details><summary>Full source</summary>

The system will respond with the following items:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p26 -->

## 4.4.1 · Query results: (job

> [!summary] Takeaway
> ;;; Query results: (job (Hacker Alyssa P) (computer programmer)) (job (Fect Cy D) (computer programmer))

**Key:** ;;; Query results: (job (Hacker Alyssa P) (computer programmer)) (job (Fect Cy D) (computer programmer)) The source illustrates query results: (job.

<details><summary>Brief (verbatim)</summary>

- ;;; Query results: (job (Hacker Alyssa P) (computer programmer)) (job (Fect Cy D) (computer programmer))

</details>

<details><summary>Full source</summary>

;;; [[Query]] results: (job ([[Hacker]] [[Alyssa]] P) ([[computer]] programmer)) (job (Fect Cy D) ([[computer]] programmer))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p27 -->

## 4.4.1 · The input query

> [!summary] Takeaway
> The input query specifies that we are looking for entries in the data base that match a certain pattern .

**Key:** The input query specifies that we are looking for entries in the data base that match a certain pattern . In this example, the pattern specifies entries consisting of three items, of which the first is the literal symbol job , the second can be anything, and the third is the literal list (computer programmer) .

<details><summary>Brief (verbatim)</summary>

- The input query specifies that we are looking for entries in the data base that match a certain pattern .
- In this example, the pattern specifies entries consisting of three items, of which the first is the literal symbol job , the second can be anything, and the third is the literal list (computer programmer) .

</details>

<details><summary>Full source</summary>

The input [[query]] specifies that we [[are]] looking for entries in the [[data]]
base that match a certain pattern .  In this example, the pattern
specifies entries consisting of three items, of which the first is the
literal symbol job , the second can be anything, [[and]] the third is
the literal [[list]] ([[computer]] programmer) .  The “anything” that
can be the second item in the matching [[list]] is specified by a pattern variable , ?x .  The general form of a pattern variable
is a symbol, taken to be the name of the variable, preceded by a
question mark.  We will [[see]] below [[why]] it is useful to specify names
for pattern variables [[rather]] than [[just]] putting ? into patterns
to represent “anything.”  The system responds to a simple [[query]] by
showing all entries in the [[data]] base that match the specified pattern.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p28 -->

## 4.4.1 · A pattern can

> [!summary] Takeaway
> A pattern can have more than one variable.

**Key:** A pattern can have more than one variable. For example, the query

<details><summary>Brief (verbatim)</summary>

- A pattern can have more than one variable.
- For example, the query

</details>

<details><summary>Full source</summary>

A pattern can have more than [[one]] variable.  For example, the [[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p29 -->

## 4.4.1 · address ?x ?y

> [!summary] Takeaway
> (address ?x ?y)

**Key:** (address ?x ?y) The source illustrates address ?x ?y.

<details><summary>Brief (verbatim)</summary>

- (address ?x ?y)

</details>

<details><summary>Full source</summary>

([[address]] ?x ?y)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p30 -->

## 4.4.1 · will list all

> [!summary] Takeaway
> will list all the employees' addresses.

**Key:** will list all the employees' addresses. The source illustrates will list all.

<details><summary>Brief (verbatim)</summary>

- will list all the employees' addresses.

</details>

<details><summary>Full source</summary>

will [[list]] all the employees' addresses.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p31 -->

## 4.4.1 · A pattern can

> [!summary] Takeaway
> A pattern can have no variables, in which case the query simply determines whether that pattern is an entry in the data base.

**Key:** A pattern can have no variables, in which case the query simply determines whether that pattern is an entry in the data base. If so, there will be one match; if not, there will be no matches.

<details><summary>Brief (verbatim)</summary>

- A pattern can have no variables, in which case the query simply determines whether that pattern is an entry in the data base.
- If so, there will be one match; if not, there will be no matches.

</details>

<details><summary>Full source</summary>

A pattern can have no variables, in which case the [[query]] simply
determines whether that pattern is an entry in the [[data]] base.  If so,
there will be [[one]] match; if not, there will be no matches.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p32 -->

## 4.4.1 · The same pattern

> [!summary] Takeaway
> The same pattern variable can appear more than once in a query, specifying that the same “anything” must appear in each position.

**Key:** The same pattern variable can appear more than once in a query, specifying that the same “anything” must appear in each position. This is why variables have names.

<details><summary>Brief (verbatim)</summary>

- The same pattern variable can appear more than once in a query, specifying that the same “anything” must appear in each position.
- This is why variables have names.

</details>

<details><summary>Full source</summary>

The same pattern variable can appear more than [[once]] in a [[query]],
specifying that the same “anything” must appear in each position.
This is [[why]] variables have names.  For example,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p33 -->

## 4.4.1 · supervisor ?x ?x

> [!summary] Takeaway
> (supervisor ?x ?x)

**Key:** (supervisor ?x ?x) The source illustrates supervisor ?x ?x.

<details><summary>Brief (verbatim)</summary>

- (supervisor ?x ?x)

</details>

<details><summary>Full source</summary>

(supervisor ?x ?x)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p34 -->

## 4.4.1 · finds all people

> [!summary] Takeaway
> finds all people who supervise themselves (though there are no such assertions in our sample data base).

**Key:** finds all people who supervise themselves (though there are no such assertions in our sample data base). The source illustrates finds all people.

<details><summary>Brief (verbatim)</summary>

- finds all people who supervise themselves (though there are no such assertions in our sample data base).

</details>

<details><summary>Full source</summary>

finds all [[people]] who supervise themselves (though there [[are]] no such
assertions in [[our]] sample [[data]] base).

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p35 -->

## 4.4.1 · The query

> [!summary] Takeaway
> The query

**Key:** The query The source illustrates the query.

<details><summary>Brief (verbatim)</summary>

- The query

</details>

<details><summary>Full source</summary>

The [[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p36 -->

## 4.4.1 · job ?x (computer

> [!summary] Takeaway
> (job ?x (computer ?type))

**Key:** (job ?x (computer ?type)) The source illustrates job ?x (computer.

<details><summary>Brief (verbatim)</summary>

- (job ?x (computer ?type))

</details>

<details><summary>Full source</summary>

(job ?x ([[computer]] ?[[type]]))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p37 -->

## 4.4.1 · matches all job

> [!summary] Takeaway
> matches all job entries whose third item is a two-element list whose first item is computer :

**Key:** matches all job entries whose third item is a two-element list whose first item is computer : The source illustrates matches all job.

<details><summary>Brief (verbatim)</summary>

- matches all job entries whose third item is a two-element list whose first item is computer :

</details>

<details><summary>Full source</summary>

matches all job entries whose third item is a [[two]]-element [[list]] whose
first item is [[computer]] :

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p38 -->

## 4.4.1 · job (Bitdiddle Ben

> [!summary] Takeaway
> (job (Bitdiddle Ben) (computer wizard)) (job (Hacker Alyssa P) (computer programmer)) (job (Fect Cy D) (computer programmer)) (job (Tweakit Lem E) (computer technician))

**Key:** (job (Bitdiddle Ben) (computer wizard)) (job (Hacker Alyssa P) (computer programmer)) (job (Fect Cy D) (computer programmer)) (job (Tweakit Lem E) (computer technician)) The source illustrates job (bitdiddle ben.

<details><summary>Brief (verbatim)</summary>

- (job (Bitdiddle Ben) (computer wizard)) (job (Hacker Alyssa P) (computer programmer)) (job (Fect Cy D) (computer programmer)) (job (Tweakit Lem E) (computer technician))

</details>

<details><summary>Full source</summary>

(job ([[Bitdiddle Ben]]) ([[computer]] wizard))

(job ([[Hacker Alyssa]] P) ([[computer]] programmer))

(job ([[Fect Cy]] D) ([[computer]] programmer))

(job (Tweakit [[Lem]] E) ([[computer]] technician))

</details>

```scheme
(job (Bitdiddle Ben) (computer wizard))

(job (Hacker Alyssa P) (computer programmer))

(job (Fect Cy D) (computer programmer))

(job (Tweakit Lem E) (computer technician))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p39 -->

## 4.4.1 · This same pattern

> [!summary] Takeaway
> This same pattern does not match

**Key:** This same pattern does not match The source illustrates this same pattern.

<details><summary>Brief (verbatim)</summary>

- This same pattern does not match

</details>

<details><summary>Full source</summary>

This same pattern [[does]] not match

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p40 -->

## 4.4.1 · job (Reasoner Louis

> [!summary] Takeaway
> (job (Reasoner Louis) (computer programmer trainee))

**Key:** (job (Reasoner Louis) (computer programmer trainee)) The source illustrates job (reasoner louis.

<details><summary>Brief (verbatim)</summary>

- (job (Reasoner Louis) (computer programmer trainee))

</details>

<details><summary>Full source</summary>

(job (Reasoner [[Louis]]) ([[computer]] programmer trainee))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p41 -->

## 4.4.1 · because the third

> [!summary] Takeaway
> because the third item in the entry is a list of three elements, and the pattern's third item specifies that there should be two elements.

**Key:** because the third item in the entry is a list of three elements, and the pattern's third item specifies that there should be two elements. If we wanted to change the pattern so that the third item could be any list beginning with computer , we could specify 62

<details><summary>Brief (verbatim)</summary>

- because the third item in the entry is a list of three elements, and the pattern's third item specifies that there should be two elements.
- If we wanted to change the pattern so that the third item could be any list beginning with computer , we could specify 62

</details>

<details><summary>Full source</summary>

because the third item in the entry is a [[list]] of three [[elements]], [[and]]
the pattern's third item specifies that there should be [[two]] [[elements]].
If we wanted to [[change]] the pattern so that the third item could be [[any]]
[[list]] beginning with [[computer]] , we could specify 62

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p42 -->

## 4.4.1 · job ?x (computer

> [!summary] Takeaway
> (job ?x (computer . ?type))

**Key:** (job ?x (computer . ?type)) The source illustrates job ?x (computer.

<details><summary>Brief (verbatim)</summary>

- (job ?x (computer . ?type))

</details>

<details><summary>Full source</summary>

(job ?x ([[computer]] . ?[[type]]))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p43 -->

## 4.4.1 · For example

> [!summary] Takeaway
> For example,

**Key:** For example, The source illustrates for example.

<details><summary>Brief (verbatim)</summary>

- For example,

</details>

<details><summary>Full source</summary>

For example,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p44 -->

## 4.4.1 · computer . ?type

> [!summary] Takeaway
> (computer . ?type)

**Key:** (computer . ?type) The source illustrates computer . ?type.

<details><summary>Brief (verbatim)</summary>

- (computer . ?type)

</details>

<details><summary>Full source</summary>

([[computer]] . ?[[type]])

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p45 -->

## 4.4.1 · matches the data

> [!summary] Takeaway
> matches the data

**Key:** matches the data The source illustrates matches the data.

<details><summary>Brief (verbatim)</summary>

- matches the data

</details>

<details><summary>Full source</summary>

matches the [[data]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p46 -->

## 4.4.1 · computer programmer trainee

> [!summary] Takeaway
> (computer programmer trainee)

**Key:** (computer programmer trainee) The source illustrates computer programmer trainee.

<details><summary>Brief (verbatim)</summary>

- (computer programmer trainee)

</details>

<details><summary>Full source</summary>

([[computer]] programmer trainee)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p47 -->

## 4.4.1 · with ?type as

> [!summary] Takeaway
> with ?type as the list (programmer trainee) .

**Key:** with ?type as the list (programmer trainee) . It also matches the data

<details><summary>Brief (verbatim)</summary>

- with ?type as the list (programmer trainee) .
- It also matches the data

</details>

<details><summary>Full source</summary>

with ?[[type]] as the [[list]] (programmer trainee) .  It also
matches the [[data]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p48 -->

## 4.4.1 · computer programmer

> [!summary] Takeaway
> (computer programmer)

**Key:** (computer programmer) The source illustrates computer programmer.

<details><summary>Brief (verbatim)</summary>

- (computer programmer)

</details>

<details><summary>Full source</summary>

([[computer]] programmer)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p49 -->

## 4.4.1 · with ?type as

> [!summary] Takeaway
> with ?type as the list (programmer) , and matches the data

**Key:** with ?type as the list (programmer) , and matches the data The source illustrates with ?type as.

<details><summary>Brief (verbatim)</summary>

- with ?type as the list (programmer) , and matches the data

</details>

<details><summary>Full source</summary>

with ?[[type]] as the [[list]] (programmer) , [[and]] matches the [[data]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p50 -->

## 4.4.1 · computer

> [!summary] Takeaway
> (computer)

**Key:** (computer) The source illustrates computer.

<details><summary>Brief (verbatim)</summary>

- (computer)

</details>

<details><summary>Full source</summary>

([[computer]])

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p51 -->

## 4.4.1 · with ?type as

> [!summary] Takeaway
> with ?type as the empty list () .

**Key:** with ?type as the empty list () . The source illustrates with ?type as.

<details><summary>Brief (verbatim)</summary>

- with ?type as the empty list () .

</details>

<details><summary>Full source</summary>

with ?[[type]] as the [[empty]] [[list]] () .

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p52 -->

## 4.4.1 · We can describe

> [!summary] Takeaway
> We can describe the query language's processing of simple queries as follows:

**Key:** We can describe the query language's processing of simple queries as follows: The source illustrates we can describe.

<details><summary>Brief (verbatim)</summary>

- We can describe the query language's processing of simple queries as follows:

</details>

<details><summary>Full source</summary>

We can [[describe]] the [[query]] language's processing of simple queries as
follows:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p53 -->

## 4.4.1 · The system finds

> [!summary] Takeaway
> The system finds all assignments to variables in the query pattern that satisfy the pattern – that is, all sets of values for the variables such that if the pattern variables are instantiated with (replaced by) the values, the result is in the data base.

**Key:** The system finds all assignments to variables in the query pattern that satisfy the pattern – that is, all sets of values for the variables such that if the pattern variables are instantiated with (replaced by) the values, the result is in the data base. The source illustrates the system finds.

<details><summary>Brief (verbatim)</summary>

- The system finds all assignments to variables in the query pattern that satisfy the pattern – that is, all sets of values for the variables such that if the pattern variables are instantiated with (replaced by) the values, the result is in the data base.

</details>

<details><summary>Full source</summary>

The system finds all [[assignments]] to variables in the [[query]] pattern that satisfy the pattern – that is, all sets of values
for the variables such that if the pattern variables [[are]] instantiated with (replaced by) the values, the result is in the [[data]]
base.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p54 -->

## 4.4.1 · The system responds

> [!summary] Takeaway
> The system responds to the query by listing all instantiations of the query pattern with the variable assignments that satisfy it.

**Key:** The system responds to the query by listing all instantiations of the query pattern with the variable assignments that satisfy it. The source illustrates the system responds.

<details><summary>Brief (verbatim)</summary>

- The system responds to the query by listing all instantiations of the query pattern with the variable assignments that satisfy it.

</details>

<details><summary>Full source</summary>

The system responds to the [[query]] by listing all instantiations of the
[[query]] pattern with the variable [[assignments]] that satisfy it.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p55 -->

## 4.4.1 · Note that if

> [!summary] Takeaway
> Note that if the pattern has no variables, the query reduces to a determination of whether that pattern is in the data base.

**Key:** Note that if the pattern has no variables, the query reduces to a determination of whether that pattern is in the data base. If so, the empty assignment, which assigns no values to variables, satisfies that pattern for that data base.

<details><summary>Brief (verbatim)</summary>

- Note that if the pattern has no variables, the query reduces to a determination of whether that pattern is in the data base.
- If so, the empty assignment, which assigns no values to variables, satisfies that pattern for that data base.

</details>

<details><summary>Full source</summary>

[[Note]] that if the pattern has no variables, the [[query]] reduces to a
determination of whether that pattern is in the [[data]] base.  If so, the
[[empty]] [[assignment]], which assigns no values to variables, satisfies that
pattern for that [[data]] base.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p56 -->

## 4.4.1 · Exercise 4.55

> [!summary] Takeaway
> Exercise 4.55.

**Key:** Exercise 4.55. Give simple queries that retrieve the following information from the data base:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.55.
- Give simple queries that retrieve the following information from the data base:

</details>

<details><summary>Full source</summary>

Exercise 4.55. [[Give]] simple queries that retrieve the following information from the
[[data]] base:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p57 -->

## 4.4.1 · a. all people

> [!summary] Takeaway
> a. all people supervised by Ben Bitdiddle;

**Key:** a. all people supervised by Ben Bitdiddle; The source illustrates a. all people.

<details><summary>Brief (verbatim)</summary>

- a. all people supervised by Ben Bitdiddle;

</details>

<details><summary>Full source</summary>

a. all [[people]] supervised by [[Ben Bitdiddle]];

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p58 -->

## 4.4.1 · b. the names

> [!summary] Takeaway
> b. the names and jobs of all people in the accounting division;

**Key:** b. the names and jobs of all people in the accounting division; The source illustrates b. the names.

<details><summary>Brief (verbatim)</summary>

- b. the names and jobs of all people in the accounting division;

</details>

<details><summary>Full source</summary>

b. the names [[and]] jobs of all [[people]] in the accounting [[division]];

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p59 -->

## 4.4.1 · c. the names

> [!summary] Takeaway
> c. the names and addresses of all people who live in Slumerville.

**Key:** c. the names and addresses of all people who live in Slumerville. The source illustrates c. the names.

<details><summary>Brief (verbatim)</summary>

- c. the names and addresses of all people who live in Slumerville.

</details>

<details><summary>Full source</summary>

c. the names [[and]] addresses of all [[people]] who live
in Slumerville.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p60 -->

## 4.4.1 · Simple queries form

> [!summary] Takeaway
> Simple queries form the primitive operations of the query language.

**Key:** Simple queries form the primitive operations of the query language. In order to form compound operations, the query language provides means of combination.

<details><summary>Brief (verbatim)</summary>

- Simple queries form the primitive operations of the query language.
- In order to form compound operations, the query language provides means of combination.

</details>

<details><summary>Full source</summary>

Simple queries form the primitive operations of the [[query]] language.
In order to form [[compound]] operations, the [[query]] language provides
means of combination.  [[One]] thing that makes the [[query]] language a [[logic]]
programming language is that the means of combination mirror the means
of combination used in forming logical expressions: [[and]] , or , [[and]] not .  ([[Here]] [[and]] , or , [[and]] not [[are]] not
the [[Lisp]] primitives, [[but]] [[rather]] operations built into the [[query]]
language.)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p61 -->

## 4.4.1 · We can use

> [!summary] Takeaway
> We can use and as follows to find the addresses of all the computer programmers:

**Key:** We can use and as follows to find the addresses of all the computer programmers: The source illustrates we can use.

<details><summary>Brief (verbatim)</summary>

- We can use and as follows to find the addresses of all the computer programmers:

</details>

<details><summary>Full source</summary>

We can [[use]] [[and]] as follows to [[find]] the addresses of all the
[[computer]] programmers:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p62 -->

## 4.4.1 · and (job ?person

> [!summary] Takeaway
> (and (job ?person (computer programmer)) (address ?person ?where))

**Key:** (and (job ?person (computer programmer)) (address ?person ?where)) The source illustrates and (job ?person.

<details><summary>Brief (verbatim)</summary>

- (and (job ?person (computer programmer)) (address ?person ?where))

</details>

<details><summary>Full source</summary>

([[and]] (job ?person ([[computer]] programmer))

     ([[address]] ?person ?where))

</details>

```scheme
(and (job ?person (computer programmer))

     (address ?person ?where))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p63 -->

## 4.4.1 · The resulting output

> [!summary] Takeaway
> The resulting output is

**Key:** The resulting output is The source illustrates the resulting output.

<details><summary>Brief (verbatim)</summary>

- The resulting output is

</details>

<details><summary>Full source</summary>

The resulting output is

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p64 -->

## 4.4.1 · and (job (Hacker

> [!summary] Takeaway
> (and (job (Hacker Alyssa P) (computer programmer)) (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78))) (and (job (Fect Cy D) (computer programmer)) (address (Fect Cy D) (Cambridge (Ames Street) 3)))

**Key:** (and (job (Hacker Alyssa P) (computer programmer)) (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78))) (and (job (Fect Cy D) (computer programmer)) (address (Fect Cy D) (Cambridge (Ames Street) 3))) The source illustrates and (job (hacker.

<details><summary>Brief (verbatim)</summary>

- (and (job (Hacker Alyssa P) (computer programmer)) (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78))) (and (job (Fect Cy D) (computer programmer)) (address (Fect Cy D) (Cambridge (Ames Street) 3)))

</details>

<details><summary>Full source</summary>

([[and]] (job ([[Hacker Alyssa]] P) ([[computer]] programmer))

     ([[address]] ([[Hacker Alyssa]] P) ([[Cambridge]] (Mass Ave) 78)))

([[and]] (job ([[Fect Cy]] D) ([[computer]] programmer))

     ([[address]] ([[Fect Cy]] D) ([[Cambridge]] ([[Ames Street]]) 3)))

</details>

```scheme
(and (job (Hacker Alyssa P) (computer programmer))

     (address (Hacker Alyssa P) (Cambridge (Mass Ave) 78)))

(and (job (Fect Cy D) (computer programmer))

     (address (Fect Cy D) (Cambridge (Ames Street) 3)))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p65 -->

## 4.4.1 · In general

> [!summary] Takeaway
> In general,

**Key:** In general, The source illustrates in general.

<details><summary>Brief (verbatim)</summary>

- In general,

</details>

<details><summary>Full source</summary>

In general,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p66 -->

## 4.4.1 · and < query 1

> [!summary] Takeaway
> (and < query 1 > < query 2 > ... < query n >)

**Key:** (and < query 1 > < query 2 > ... < query n >) The source illustrates and < query 1.

<details><summary>Brief (verbatim)</summary>

- (and < query 1 > < query 2 > ... < query n >)

</details>

<details><summary>Full source</summary>

([[and]] < [[query]] 1 > < [[query]] 2 > ... < [[query]] n >)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p67 -->

## 4.4.1 · is satisfied by

> [!summary] Takeaway
> is satisfied by all sets of values for the pattern variables that simultaneously satisfy < query 1 > ... < query n >.

**Key:** is satisfied by all sets of values for the pattern variables that simultaneously satisfy < query 1 > ... < query n >. The source illustrates is satisfied by.

<details><summary>Brief (verbatim)</summary>

- is satisfied by all sets of values for the pattern variables that simultaneously satisfy < query 1 > ... < query n >.

</details>

<details><summary>Full source</summary>

is satisfied by all sets of values for the pattern variables that
simultaneously satisfy < [[query]] 1 > ... < [[query]] n >.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p68 -->

## 4.4.1 · As for simple

> [!summary] Takeaway
> As for simple queries, the system processes a compound query by finding all assignments to the pattern variables that satisfy the query, then displaying instantiations of the query with those values.

**Key:** As for simple queries, the system processes a compound query by finding all assignments to the pattern variables that satisfy the query, then displaying instantiations of the query with those values. The source illustrates as for simple.

<details><summary>Brief (verbatim)</summary>

- As for simple queries, the system processes a compound query by finding all assignments to the pattern variables that satisfy the query, then displaying instantiations of the query with those values.

</details>

<details><summary>Full source</summary>

As for simple queries, the system [[processes]] a [[compound]] [[query]] by
finding all [[assignments]] to the pattern variables that satisfy the
[[query]], then displaying instantiations of the [[query]] with those values.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p69 -->

## 4.4.1 · Another means of

> [!summary] Takeaway
> Another means of constructing compound queries is through or .

**Key:** Another means of constructing compound queries is through or . For example,

<details><summary>Brief (verbatim)</summary>

- Another means of constructing compound queries is through or .
- For example,

</details>

<details><summary>Full source</summary>

[[Another]] means of [[constructing]] [[compound]] queries is through or .
For example,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p70 -->

## 4.4.1 · or (supervisor ?x

> [!summary] Takeaway
> (or (supervisor ?x (Bitdiddle Ben)) (supervisor ?x (Hacker Alyssa P)))

**Key:** (or (supervisor ?x (Bitdiddle Ben)) (supervisor ?x (Hacker Alyssa P))) The source illustrates or (supervisor ?x.

<details><summary>Brief (verbatim)</summary>

- (or (supervisor ?x (Bitdiddle Ben)) (supervisor ?x (Hacker Alyssa P)))

</details>

<details><summary>Full source</summary>

(or (supervisor ?x ([[Bitdiddle Ben]]))

    (supervisor ?x ([[Hacker Alyssa]] P)))

</details>

```scheme
(or (supervisor ?x (Bitdiddle Ben))

    (supervisor ?x (Hacker Alyssa P)))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p71 -->

## 4.4.1 · will find all

> [!summary] Takeaway
> will find all employees supervised by Ben Bitdiddle or Alyssa P.

**Key:** will find all employees supervised by Ben Bitdiddle or Alyssa P. Hacker:

<details><summary>Brief (verbatim)</summary>

- will find all employees supervised by Ben Bitdiddle or Alyssa P.
- Hacker:

</details>

<details><summary>Full source</summary>

will [[find]] all employees supervised by [[Ben Bitdiddle]] or [[Alyssa]] P.
[[Hacker]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p72 -->

## 4.4.1 · or (supervisor (Hacker

> [!summary] Takeaway
> (or (supervisor (Hacker Alyssa P) (Bitdiddle Ben)) (supervisor (Hacker Alyssa P) (Hacker Alyssa P))) (or (supervisor (Fect Cy D) (Bitdiddle Ben)) (supervisor (Fect Cy D) (Hacker Alyssa P))) (or (supervisor (Tweakit Lem E) (Bitdiddle Ben)) (supervisor (Tweakit Lem E) (Hacker Alyssa P))) (or (supervisor (Reasoner Louis) (Bitdiddle Ben)) (supervisor (Reasoner Louis) (Hacker Alyssa P)))

**Key:** (or (supervisor (Hacker Alyssa P) (Bitdiddle Ben)) (supervisor (Hacker Alyssa P) (Hacker Alyssa P))) (or (supervisor (Fect Cy D) (Bitdiddle Ben)) (supervisor (Fect Cy D) (Hacker Alyssa P))) (or (supervisor (Tweakit Lem E) (Bitdiddle Ben)) (supervisor (Tweakit Lem E) (Hacker Alyssa P))) (or (supervisor (Reasoner Louis) (Bitdiddle Ben)) (supervisor (Reasoner Louis) (Hacker Alyssa P))) The source illustrates or (supervisor (hacker.

<details><summary>Brief (verbatim)</summary>

- (or (supervisor (Hacker Alyssa P) (Bitdiddle Ben)) (supervisor (Hacker Alyssa P) (Hacker Alyssa P))) (or (supervisor (Fect Cy D) (Bitdiddle Ben)) (supervisor (Fect Cy D) (Hacker Alyssa P))) (or (supervisor (Tweakit Lem E) (Bitdiddle Ben)) (supervisor (Tweakit Lem E) (Hacker Alyssa P))) (or (supervisor (Reasoner Louis) (Bitdiddle Ben)) (supervisor (Reasoner Louis) (Hacker Alyssa P)))

</details>

<details><summary>Full source</summary>

(or (supervisor ([[Hacker Alyssa]] P) ([[Bitdiddle Ben]]))

    (supervisor ([[Hacker Alyssa]] P) ([[Hacker Alyssa]] P)))

(or (supervisor ([[Fect Cy]] D) ([[Bitdiddle Ben]]))

    (supervisor ([[Fect Cy]] D) ([[Hacker Alyssa]] P)))

(or (supervisor (Tweakit [[Lem]] E) ([[Bitdiddle Ben]]))

    (supervisor (Tweakit [[Lem]] E) ([[Hacker Alyssa]] P)))

(or (supervisor (Reasoner [[Louis]]) ([[Bitdiddle Ben]]))

    (supervisor (Reasoner [[Louis]]) ([[Hacker Alyssa]] P)))

</details>

```scheme
(or (supervisor (Hacker Alyssa P) (Bitdiddle Ben))

    (supervisor (Hacker Alyssa P) (Hacker Alyssa P)))

(or (supervisor (Fect Cy D) (Bitdiddle Ben))

    (supervisor (Fect Cy D) (Hacker Alyssa P)))

(or (supervisor (Tweakit Lem E) (Bitdiddle Ben))

    (supervisor (Tweakit Lem E) (Hacker Alyssa P)))

(or (supervisor (Reasoner Louis) (Bitdiddle Ben))

    (supervisor (Reasoner Louis) (Hacker Alyssa P)))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p73 -->

## 4.4.1 · In general

> [!summary] Takeaway
> In general,

**Key:** In general, The source illustrates in general.

<details><summary>Brief (verbatim)</summary>

- In general,

</details>

<details><summary>Full source</summary>

In general,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p74 -->

## 4.4.1 · or < query 1

> [!summary] Takeaway
> (or < query 1 > < query 2 > ... < query n >)

**Key:** (or < query 1 > < query 2 > ... < query n >) The source illustrates or < query 1.

<details><summary>Brief (verbatim)</summary>

- (or < query 1 > < query 2 > ... < query n >)

</details>

<details><summary>Full source</summary>

(or < [[query]] 1 > < [[query]] 2 > ... < [[query]] n >)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p75 -->

## 4.4.1 · is satisfied by

> [!summary] Takeaway
> is satisfied by all sets of values for the pattern variables that satisfy at least one of < query 1 > ... < query n >.

**Key:** is satisfied by all sets of values for the pattern variables that satisfy at least one of < query 1 > ... < query n >. The source illustrates is satisfied by.

<details><summary>Brief (verbatim)</summary>

- is satisfied by all sets of values for the pattern variables that satisfy at least one of < query 1 > ... < query n >.

</details>

<details><summary>Full source</summary>

is satisfied by all sets of values for the pattern variables that
satisfy at least [[one]] of < [[query]] 1 > ... < [[query]] n >.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p76 -->

## 4.4.1 · Compound queries can

> [!summary] Takeaway
> Compound queries can also be formed with not .

**Key:** Compound queries can also be formed with not . For example,

<details><summary>Brief (verbatim)</summary>

- Compound queries can also be formed with not .
- For example,

</details>

<details><summary>Full source</summary>

[[Compound]] queries can also be formed with not . For example,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p77 -->

## 4.4.1 · and (supervisor ?x

> [!summary] Takeaway
> (and (supervisor ?x (Bitdiddle Ben)) (not (job ?x (computer programmer))))

**Key:** (and (supervisor ?x (Bitdiddle Ben)) (not (job ?x (computer programmer)))) The source illustrates and (supervisor ?x.

<details><summary>Brief (verbatim)</summary>

- (and (supervisor ?x (Bitdiddle Ben)) (not (job ?x (computer programmer))))

</details>

<details><summary>Full source</summary>

([[and]] (supervisor ?x ([[Bitdiddle Ben]]))

     (not (job ?x ([[computer]] programmer))))

</details>

```scheme
(and (supervisor ?x (Bitdiddle Ben))

     (not (job ?x (computer programmer))))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p78 -->

## 4.4.1 · finds all people

> [!summary] Takeaway
> finds all people supervised by Ben Bitdiddle who are not computer programmers.

**Key:** finds all people supervised by Ben Bitdiddle who are not computer programmers. In general,

<details><summary>Brief (verbatim)</summary>

- finds all people supervised by Ben Bitdiddle who are not computer programmers.
- In general,

</details>

<details><summary>Full source</summary>

finds all [[people]] supervised by [[Ben Bitdiddle]] who [[are]] not [[computer]]
programmers.  In general,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p79 -->

## 4.4.1 · not < query 1

> [!summary] Takeaway
> (not < query 1 >)

**Key:** (not < query 1 >) The source illustrates not < query 1.

<details><summary>Brief (verbatim)</summary>

- (not < query 1 >)

</details>

<details><summary>Full source</summary>

(not < [[query]] 1 >)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p80 -->

## 4.4.1 · is satisfied by

> [!summary] Takeaway
> is satisfied by all assignments to the pattern variables that do not satisfy < query 1 >.

**Key:** is satisfied by all assignments to the pattern variables that do not satisfy < query 1 >. 63

<details><summary>Brief (verbatim)</summary>

- is satisfied by all assignments to the pattern variables that do not satisfy < query 1 >.
- 63

</details>

<details><summary>Full source</summary>

is satisfied by all [[assignments]] to the pattern variables that do not
satisfy < [[query]] 1 >. 63

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p81 -->

## 4.4.1 · The final combining

> [!summary] Takeaway
> The final combining form is called lisp-value .

**Key:** The final combining form is called lisp-value . When lisp-value is the first element of a pattern, it specifies that the next element is a Lisp predicate to be applied to the rest of the (instantiated) elements as arguments.

<details><summary>Brief (verbatim)</summary>

- The final combining form is called lisp-value .
- When lisp-value is the first element of a pattern, it specifies that the next element is a Lisp predicate to be applied to the rest of the (instantiated) elements as arguments.

</details>

<details><summary>Full source</summary>

The final [[combining]] form is called [[lisp-value]] .  When [[lisp-value]] is the first element of a pattern, it specifies that the
[[next]] element is a [[Lisp]] predicate to be applied to the rest of the
(instantiated) [[elements]] as arguments.  In general,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p82 -->

## 4.4.1 · lisp-value < predicate > < arg

> [!summary] Takeaway
> (lisp-value < predicate > < arg 1 > ... < arg n >)

**Key:** (lisp-value < predicate > < arg 1 > ... < arg n >) The source illustrates lisp-value < predicate > < arg.

<details><summary>Brief (verbatim)</summary>

- (lisp-value < predicate > < arg 1 > ... < arg n >)

</details>

<details><summary>Full source</summary>

([[lisp-value]] < predicate > < arg 1 > ... < arg n >)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p83 -->

## 4.4.1 · will be satisfied

> [!summary] Takeaway
> will be satisfied by assignments to the pattern variables for which the < predicate > applied to the instantiated < arg 1 > ... < arg n > is true.

**Key:** will be satisfied by assignments to the pattern variables for which the < predicate > applied to the instantiated < arg 1 > ... < arg n > is true. For example, to find all people whose salary is greater than $30,000 we could write 64

<details><summary>Brief (verbatim)</summary>

- will be satisfied by assignments to the pattern variables for which the < predicate > applied to the instantiated < arg 1 > ... < arg n > is true.
- For example, to find all people whose salary is greater than $30,000 we could write 64

</details>

<details><summary>Full source</summary>

will be satisfied by [[assignments]] to the pattern variables for which the
< predicate > applied to the instantiated
< arg 1 > ... < arg n >
is true.  For example, to [[find]] all [[people]] whose salary is greater than
$30,000 we could [[write]] 64

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p84 -->

## 4.4.1 · and (salary ?person

> [!summary] Takeaway
> (and (salary ?person ?amount) (lisp-value > ?amount 30000))

**Key:** (and (salary ?person ?amount) (lisp-value > ?amount 30000)) The source illustrates and (salary ?person.

<details><summary>Brief (verbatim)</summary>

- (and (salary ?person ?amount) (lisp-value > ?amount 30000))

</details>

<details><summary>Full source</summary>

([[and]] (salary ?person ?[[amount]])

     ([[lisp-value]] > ?[[amount]] 30000))

</details>

```scheme
(and (salary ?person ?amount)

     (lisp-value > ?amount 30000))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p85 -->

## 4.4.1 · Exercise 4.56

> [!summary] Takeaway
> Exercise 4.56.

**Key:** Exercise 4.56. Formulate compound queries that retrieve the following information:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.56.
- Formulate compound queries that retrieve the following information:

</details>

<details><summary>Full source</summary>

Exercise 4.56. [[Formulate]] [[compound]] queries that retrieve the following information:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p86 -->

## 4.4.1 · a. the names

> [!summary] Takeaway
> a. the names of all people who are supervised by Ben Bitdiddle, together with their addresses;

**Key:** a. the names of all people who are supervised by Ben Bitdiddle, together with their addresses; The source illustrates a. the names.

<details><summary>Brief (verbatim)</summary>

- a. the names of all people who are supervised by Ben Bitdiddle, together with their addresses;

</details>

<details><summary>Full source</summary>

a. the names of all [[people]] who [[are]] supervised by [[Ben Bitdiddle]], together
with [[their]] addresses;

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p87 -->

## 4.4.1 · b. all people

> [!summary] Takeaway
> b. all people whose salary is less than Ben Bitdiddle's, together with their salary and Ben Bitdiddle's salary;

**Key:** b. all people whose salary is less than Ben Bitdiddle's, together with their salary and Ben Bitdiddle's salary; The source illustrates b. all people.

<details><summary>Brief (verbatim)</summary>

- b. all people whose salary is less than Ben Bitdiddle's, together with their salary and Ben Bitdiddle's salary;

</details>

<details><summary>Full source</summary>

b. all [[people]] whose salary is less than [[Ben Bitdiddle]]'s, together with
[[their]] salary [[and]] [[Ben Bitdiddle]]'s salary;

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p88 -->

## 4.4.1 · c. all people

> [!summary] Takeaway
> c. all people who are supervised by someone who is not in the computer division, together with the supervisor's name and job.

**Key:** c. all people who are supervised by someone who is not in the computer division, together with the supervisor's name and job. The source illustrates c. all people.

<details><summary>Brief (verbatim)</summary>

- c. all people who are supervised by someone who is not in the computer division, together with the supervisor's name and job.

</details>

<details><summary>Full source</summary>

c. all [[people]] who [[are]] supervised by someone who is not in the [[computer]]
[[division]], together with the supervisor's name [[and]] job.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p89 -->

## 4.4.1 · In addition to

> [!summary] Takeaway
> In addition to primitive queries and compound queries, the query language provides means for abstracting queries.

**Key:** In addition to primitive queries and compound queries, the query language provides means for abstracting queries. These are given by rules .

<details><summary>Brief (verbatim)</summary>

- In addition to primitive queries and compound queries, the query language provides means for abstracting queries.
- These are given by rules .

</details>

<details><summary>Full source</summary>

In [[addition]] to primitive queries [[and]] [[compound]] queries, the [[query]]
language provides means for abstracting queries.  These [[are]] [[given]] by [[rules]] .  The [[rule]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p90 -->

## 4.4.1 · rule (lives-near ?person-1

> [!summary] Takeaway
> (rule (lives-near ?person-1 ?person-2) (and (address ?person-1 (?town . ?rest-1)) (address ?person-2 (?town . ?rest-2)) (not (same ?person-1 ?person-2))))

**Key:** (rule (lives-near ?person-1 ?person-2) (and (address ?person-1 (?town . ?rest-1)) (address ?person-2 (?town . ?rest-2)) (not (same ?person-1 ?person-2)))) The source illustrates rule (lives-near ?person-1.

<details><summary>Brief (verbatim)</summary>

- (rule (lives-near ?person-1 ?person-2) (and (address ?person-1 (?town . ?rest-1)) (address ?person-2 (?town . ?rest-2)) (not (same ?person-1 ?person-2))))

</details>

<details><summary>Full source</summary>

([[rule]] ([[lives-near]] ?person-1 ?person-2)

      ([[and]] ([[address]] ?person-1 (?town . ?rest-1))

           ([[address]] ?person-2 (?town . ?rest-2))

           (not (same ?person-1 ?person-2))))

</details>

```scheme
(rule (lives-near ?person-1 ?person-2)

      (and (address ?person-1 (?town . ?rest-1))

           (address ?person-2 (?town . ?rest-2))

           (not (same ?person-1 ?person-2))))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p91 -->

## 4.4.1 · specifies that two

> [!summary] Takeaway
> specifies that two people live near each other if they live in the same town.

**Key:** specifies that two people live near each other if they live in the same town. The final not clause prevents the rule from saying that all people live near themselves.

<details><summary>Brief (verbatim)</summary>

- specifies that two people live near each other if they live in the same town.
- The final not clause prevents the rule from saying that all people live near themselves.

</details>

<details><summary>Full source</summary>

specifies that [[two]] [[people]] live near each other if [[they]] live in the
same town.  The final not clause prevents the [[rule]] from saying
that all [[people]] live near themselves.  The same relation is
defined by a very simple [[rule]]: 65

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p92 -->

## 4.4.1 · rule (same ?x

> [!summary] Takeaway
> (rule (same ?x ?x))

**Key:** (rule (same ?x ?x)) The source illustrates rule (same ?x.

<details><summary>Brief (verbatim)</summary>

- (rule (same ?x ?x))

</details>

<details><summary>Full source</summary>

([[rule]] (same ?x ?x))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p93 -->

## 4.4.1 · The following rule

> [!summary] Takeaway
> The following rule declares that a person is a “wheel” in an organization if he supervises someone who is in turn a supervisor:

**Key:** The following rule declares that a person is a “wheel” in an organization if he supervises someone who is in turn a supervisor: The source illustrates the following rule.

<details><summary>Brief (verbatim)</summary>

- The following rule declares that a person is a “wheel” in an organization if he supervises someone who is in turn a supervisor:

</details>

<details><summary>Full source</summary>

The following [[rule]] declares that a person is a “wheel” in an
organization if he supervises someone who is in turn a supervisor:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p94 -->

## 4.4.1 · rule (wheel ?person

> [!summary] Takeaway
> (rule (wheel ?person) (and (supervisor ?middle-manager ?person) (supervisor ?x ?middle-manager)))

**Key:** (rule (wheel ?person) (and (supervisor ?middle-manager ?person) (supervisor ?x ?middle-manager))) The source illustrates rule (wheel ?person.

<details><summary>Brief (verbatim)</summary>

- (rule (wheel ?person) (and (supervisor ?middle-manager ?person) (supervisor ?x ?middle-manager)))

</details>

<details><summary>Full source</summary>

([[rule]] (wheel ?person)

      ([[and]] (supervisor ?[[middle-manager]] ?person)

           (supervisor ?x ?[[middle-manager]])))

</details>

```scheme
(rule (wheel ?person)

      (and (supervisor ?middle-manager ?person)

           (supervisor ?x ?middle-manager)))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p95 -->

## 4.4.1 · The general form

> [!summary] Takeaway
> The general form of a rule is

**Key:** The general form of a rule is The source illustrates the general form.

<details><summary>Brief (verbatim)</summary>

- The general form of a rule is

</details>

<details><summary>Full source</summary>

The general form of a [[rule]] is

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p96 -->

## 4.4.1 · rule < conclusion > < body

> [!summary] Takeaway
> (rule < conclusion > < body >)

**Key:** (rule < conclusion > < body >) The source illustrates rule < conclusion > < body.

<details><summary>Brief (verbatim)</summary>

- (rule < conclusion > < body >)

</details>

<details><summary>Full source</summary>

([[rule]] < conclusion > < body >)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p97 -->

## 4.4.1 · where < conclusion > is

> [!summary] Takeaway
> where < conclusion > is a pattern and < body > is any query.

**Key:** where < conclusion > is a pattern and < body > is any query. 66 We can think of a rule as representing a large (even infinite) set of assertions, namely all instantiations of the rule conclusion with variable assignments that satisfy the rule body.

<details><summary>Brief (verbatim)</summary>

- where < conclusion > is a pattern and < body > is any query.
- 66 We can think of a rule as representing a large (even infinite) set of assertions, namely all instantiations of the rule conclusion with variable assignments that satisfy the rule body.

</details>

<details><summary>Full source</summary>

where < conclusion > is a pattern [[and]] < body > is [[any]]
[[query]]. 66 We can [[think]]
of a [[rule]] as [[representing]] a large ([[even]] infinite) set of assertions,
[[namely]] all instantiations of the [[rule]] conclusion with variable
[[assignments]] that satisfy the [[rule]] body.  When we described simple
queries (patterns), we said that an [[assignment]] to variables satisfies
a pattern if the instantiated pattern is in the [[data]] base.  [[But]] the
pattern needn't be explicitly in the [[data]] base as an assertion.  It can be an implicit assertion implied by a [[rule]].  For example, the
[[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p98 -->

## 4.4.1 · lives-near ?x (Bitdiddle

> [!summary] Takeaway
> (lives-near ?x (Bitdiddle Ben))

**Key:** (lives-near ?x (Bitdiddle Ben)) The source illustrates lives-near ?x (bitdiddle.

<details><summary>Brief (verbatim)</summary>

- (lives-near ?x (Bitdiddle Ben))

</details>

<details><summary>Full source</summary>

([[lives-near]] ?x (Bitdiddle [[Ben]]))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p99 -->

## 4.4.1 · results in

> [!summary] Takeaway
> results in

**Key:** results in The source illustrates results in.

<details><summary>Brief (verbatim)</summary>

- results in

</details>

<details><summary>Full source</summary>

results in

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p100 -->

## 4.4.1 · lives-near (Reasoner Louis

> [!summary] Takeaway
> (lives-near (Reasoner Louis) (Bitdiddle Ben)) (lives-near (Aull DeWitt) (Bitdiddle Ben))

**Key:** (lives-near (Reasoner Louis) (Bitdiddle Ben)) (lives-near (Aull DeWitt) (Bitdiddle Ben)) The source illustrates lives-near (reasoner louis.

<details><summary>Brief (verbatim)</summary>

- (lives-near (Reasoner Louis) (Bitdiddle Ben)) (lives-near (Aull DeWitt) (Bitdiddle Ben))

</details>

<details><summary>Full source</summary>

([[lives-near]] (Reasoner [[Louis]]) ([[Bitdiddle Ben]]))

([[lives-near]] ([[Aull DeWitt]]) ([[Bitdiddle Ben]]))

</details>

```scheme
(lives-near (Reasoner Louis) (Bitdiddle Ben))

(lives-near (Aull DeWitt) (Bitdiddle Ben))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p101 -->

## 4.4.1 · To find all

> [!summary] Takeaway
> To find all computer programmers who live near Ben Bitdiddle, we can ask

**Key:** To find all computer programmers who live near Ben Bitdiddle, we can ask The source illustrates to find all.

<details><summary>Brief (verbatim)</summary>

- To find all computer programmers who live near Ben Bitdiddle, we can ask

</details>

<details><summary>Full source</summary>

To [[find]] all [[computer]] programmers who live near [[Ben Bitdiddle]], we can
ask

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p102 -->

## 4.4.1 · and (job ?x

> [!summary] Takeaway
> (and (job ?x (computer programmer)) (lives-near ?x (Bitdiddle Ben)))

**Key:** (and (job ?x (computer programmer)) (lives-near ?x (Bitdiddle Ben))) The source illustrates and (job ?x.

<details><summary>Brief (verbatim)</summary>

- (and (job ?x (computer programmer)) (lives-near ?x (Bitdiddle Ben)))

</details>

<details><summary>Full source</summary>

([[and]] (job ?x ([[computer]] programmer))

     ([[lives-near]] ?x ([[Bitdiddle Ben]])))

</details>

```scheme
(and (job ?x (computer programmer))

     (lives-near ?x (Bitdiddle Ben)))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p103 -->

## 4.4.1 · As in the

> [!summary] Takeaway
> As in the case of compound procedures, rules can be used as parts of other rules (as we saw with the lives-near rule above) or even be defined recursively.

**Key:** As in the case of compound procedures, rules can be used as parts of other rules (as we saw with the lives-near rule above) or even be defined recursively. For instance, the rule

<details><summary>Brief (verbatim)</summary>

- As in the case of compound procedures, rules can be used as parts of other rules (as we saw with the lives-near rule above) or even be defined recursively.
- For instance, the rule

</details>

<details><summary>Full source</summary>

As in the case of [[compound]] [[procedures]], [[rules]] can be used as parts of
other [[rules]] (as we saw with the [[lives-near]] [[rule]] above)
or [[even]] be defined recursively.  For instance, the [[rule]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p104 -->

## 4.4.1 · rule (outranked-by ?staff-person

> [!summary] Takeaway
> (rule (outranked-by ?staff-person ?boss) (or (supervisor ?staff-person ?boss) (and (supervisor ?staff-person ?middle-manager) (outranked-by ?middle-manager ?boss))))

**Key:** (rule (outranked-by ?staff-person ?boss) (or (supervisor ?staff-person ?boss) (and (supervisor ?staff-person ?middle-manager) (outranked-by ?middle-manager ?boss)))) The source illustrates rule (outranked-by ?staff-person.

<details><summary>Brief (verbatim)</summary>

- (rule (outranked-by ?staff-person ?boss) (or (supervisor ?staff-person ?boss) (and (supervisor ?staff-person ?middle-manager) (outranked-by ?middle-manager ?boss))))

</details>

<details><summary>Full source</summary>

([[rule]] ([[outranked-by]] ?staff-person ?boss)

      (or (supervisor ?staff-person ?boss)

          ([[and]] (supervisor ?staff-person ?[[middle-manager]])

               ([[outranked-by]] ?[[middle-manager]] ?boss))))

</details>

```scheme
(rule (outranked-by ?staff-person ?boss)

      (or (supervisor ?staff-person ?boss)

          (and (supervisor ?staff-person ?middle-manager)

               (outranked-by ?middle-manager ?boss))))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p105 -->

## 4.4.1 · says that a

> [!summary] Takeaway
> says that a staff person is outranked by a boss in the organization if the boss is the person's supervisor or (recursively) if the person's supervisor is outranked by the boss.

**Key:** says that a staff person is outranked by a boss in the organization if the boss is the person's supervisor or (recursively) if the person's supervisor is outranked by the boss. The source illustrates says that a.

<details><summary>Brief (verbatim)</summary>

- says that a staff person is outranked by a boss in the organization if the boss is the person's supervisor or (recursively) if the person's supervisor is outranked by the boss.

</details>

<details><summary>Full source</summary>

says that a staff person is outranked by a boss in the organization if
the boss is the person's supervisor or (recursively) if the person's
supervisor is outranked by the boss.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p106 -->

## 4.4.1 · Exercise 4.57

> [!summary] Takeaway
> Exercise 4.57.

**Key:** Exercise 4.57. Define a rule that says that person 1 can replace person 2 if either person 1 does the same job as person 2 or someone who does person 1's job can also do person 2's job, and if person 1 and person 2 are not the same person.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.57.
- Define a rule that says that person 1 can replace person 2 if either person 1 does the same job as person 2 or someone who does person 1's job can also do person 2's job, and if person 1 and person 2 are not the same person.

</details>

<details><summary>Full source</summary>

Exercise 4.57. Define a [[rule]] that says that person 1 can replace person 2 if [[either]]
person 1 [[does]] the same job as person 2 or someone who [[does]] person 1's
job can also do person 2's job, [[and]] if person 1 [[and]] person 2 [[are]] not
the same person. [[Using]] [[your]] [[rule]], [[give]] queries that [[find]] the
following:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p107 -->

## 4.4.1 · a. all people

> [!summary] Takeaway
> a. all people who can replace Cy D.

**Key:** a. all people who can replace Cy D. Fect;

<details><summary>Brief (verbatim)</summary>

- a. all people who can replace Cy D.
- Fect;

</details>

<details><summary>Full source</summary>

a.  all [[people]] who can replace Cy D. Fect;

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p108 -->

## 4.4.1 · b. all people

> [!summary] Takeaway
> b. all people who can replace someone who is being paid more than they are, together with the two salaries.

**Key:** b. all people who can replace someone who is being paid more than they are, together with the two salaries. The source illustrates b. all people.

<details><summary>Brief (verbatim)</summary>

- b. all people who can replace someone who is being paid more than they are, together with the two salaries.

</details>

<details><summary>Full source</summary>

b.  all [[people]] who can replace someone who is being paid more than [[they]]
[[are]], together with the [[two]] salaries.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p109 -->

## 4.4.1 · Exercise 4.58

> [!summary] Takeaway
> Exercise 4.58.

**Key:** Exercise 4.58. Define a rule that says that a person is a “big shot” in a division if the person works in the division but does not have a supervisor who works in the division.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.58.
- Define a rule that says that a person is a “big shot” in a division if the person works in the division but does not have a supervisor who works in the division.

</details>

<details><summary>Full source</summary>

Exercise 4.58. Define a [[rule]] that says that a person is a “big shot” in a [[division]]
if the person works in the [[division]] [[but]] [[does]] not have a supervisor who
works in the [[division]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p110 -->

## 4.4.1 · Exercise 4.59

> [!summary] Takeaway
> Exercise 4.59.

**Key:** Exercise 4.59. Ben Bitdiddle has missed one meeting too many.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.59.
- Ben Bitdiddle has missed one meeting too many.

</details>

<details><summary>Full source</summary>

Exercise 4.59. [[Ben Bitdiddle]] has missed [[one]] meeting too many.
Fearing that [[his]] habit of forgetting meetings could cost him [[his]]
job, [[Ben]] decides to do something about it.  He adds all the weekly
meetings of the firm to the Microshaft [[data]] base by
asserting the following:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p111 -->

## 4.4.1 · meeting accounting (Monday

> [!summary] Takeaway
> (meeting accounting (Monday 9am)) (meeting administration (Monday 10am)) (meeting computer (Wednesday 3pm)) (meeting administration (Friday 1pm))

**Key:** (meeting accounting (Monday 9am)) (meeting administration (Monday 10am)) (meeting computer (Wednesday 3pm)) (meeting administration (Friday 1pm)) The source illustrates meeting accounting (monday.

<details><summary>Brief (verbatim)</summary>

- (meeting accounting (Monday 9am)) (meeting administration (Monday 10am)) (meeting computer (Wednesday 3pm)) (meeting administration (Friday 1pm))

</details>

<details><summary>Full source</summary>

(meeting accounting ([[Monday]] 9am))

(meeting administration ([[Monday]] 10am))

(meeting [[computer]] ([[Wednesday]] 3pm))

(meeting administration ([[Friday]] 1pm))

</details>

```scheme
(meeting accounting (Monday 9am))

(meeting administration (Monday 10am))

(meeting computer (Wednesday 3pm))

(meeting administration (Friday 1pm))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p112 -->

## 4.4.1 · Each of the

> [!summary] Takeaway
> Each of the above assertions is for a meeting of an entire division.

**Key:** Each of the above assertions is for a meeting of an entire division. Ben also adds an entry for the company-wide meeting that spans all the divisions.

<details><summary>Brief (verbatim)</summary>

- Each of the above assertions is for a meeting of an entire division.
- Ben also adds an entry for the company-wide meeting that spans all the divisions.

</details>

<details><summary>Full source</summary>

Each of the above assertions is for a meeting of an entire [[division]].
[[Ben]] also adds an entry for the [[company-wide]] meeting that spans all the
divisions.  All of the company's employees attend this meeting.

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p113 -->

## 4.4.1 · meeting whole-company (Wednesday

> [!summary] Takeaway
> (meeting whole-company (Wednesday 4pm))

**Key:** (meeting whole-company (Wednesday 4pm)) The source illustrates meeting whole-company (wednesday.

<details><summary>Brief (verbatim)</summary>

- (meeting whole-company (Wednesday 4pm))

</details>

<details><summary>Full source</summary>

(meeting [[whole-company]] ([[Wednesday]] 4pm))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p114 -->

## 4.4.1 · On Friday morning

> [!summary] Takeaway
> On Friday morning, Ben wants to query the data base for all the meetings that occur that day.

**Key:** On Friday morning, Ben wants to query the data base for all the meetings that occur that day. What query should he use?

<details><summary>Brief (verbatim)</summary>

- On Friday morning, Ben wants to query the data base for all the meetings that occur that day.
- What query should he use?

</details>

<details><summary>Full source</summary>

a. On [[Friday]] morning, [[Ben]] wants to [[query]] the [[data]] base for all the meetings
that occur that day.  What [[query]] should he [[use]]?

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p115 -->

## 4.4.1 · Alyssa P

> [!summary] Takeaway
> Alyssa P.

**Key:** Alyssa P. Hacker is unimpressed.

<details><summary>Brief (verbatim)</summary>

- Alyssa P.
- Hacker is unimpressed.

</details>

<details><summary>Full source</summary>

b. [[Alyssa]] P. [[Hacker]] is unimpressed.  She thinks it would be much more
useful to be able to ask for her meetings by specifying her name.  So
she designs a [[rule]] that says that a person's meetings include all [[whole-company]] meetings plus all meetings of that person's [[division]].
[[Fill]] in the body of [[Alyssa]]'s [[rule]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p116 -->

## 4.4.1 · rule (meeting-time ?person

> [!summary] Takeaway
> (rule (meeting-time ?person ?day-and-time) <rule-body>)

**Key:** (rule (meeting-time ?person ?day-and-time) <rule-body>) The source illustrates rule (meeting-time ?person.

<details><summary>Brief (verbatim)</summary>

- (rule (meeting-time ?person ?day-and-time) <rule-body>)

</details>

<details><summary>Full source</summary>

([[rule]] ([[meeting-time]] ?person ?[[day-and-time]])

      <[[rule-body]]>)

</details>

```scheme
(rule (meeting-time ?person ?day-and-time)

      <rule-body>)
```

<!-- uri: book://sicp/ch4/sec4.4.1/p117 -->

## 4.4.1 · Alyssa arrives at

> [!summary] Takeaway
> Alyssa arrives at work on Wednesday morning and wonders what meetings she has to attend that day.

**Key:** Alyssa arrives at work on Wednesday morning and wonders what meetings she has to attend that day. Having defined the above rule, what query should she make to find this out?

<details><summary>Brief (verbatim)</summary>

- Alyssa arrives at work on Wednesday morning and wonders what meetings she has to attend that day.
- Having defined the above rule, what query should she make to find this out?

</details>

<details><summary>Full source</summary>

c. [[Alyssa]] arrives at work on [[Wednesday]] morning [[and]] wonders what meetings she
has to attend that day.  [[Having]] defined the above [[rule]],
what [[query]] should she [[make]] to [[find]] this out?

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p118 -->

## 4.4.1 · Exercise 4.60

> [!summary] Takeaway
> Exercise 4.60.

**Key:** Exercise 4.60. By giving the query

<details><summary>Brief (verbatim)</summary>

- Exercise 4.60.
- By giving the query

</details>

<details><summary>Full source</summary>

Exercise 4.60. By giving the [[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p119 -->

## 4.4.1 · lives-near ?person (Hacker

> [!summary] Takeaway
> (lives-near ?person (Hacker Alyssa P))

**Key:** (lives-near ?person (Hacker Alyssa P)) The source illustrates lives-near ?person (hacker.

<details><summary>Brief (verbatim)</summary>

- (lives-near ?person (Hacker Alyssa P))

</details>

<details><summary>Full source</summary>

([[lives-near]] ?person ([[Hacker]] [[Alyssa]] P))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p120 -->

## 4.4.1 · Alyssa P

> [!summary] Takeaway
> Alyssa P.

**Key:** Alyssa P. Hacker is able to find people who live near her, with whom she can ride to work.

<details><summary>Brief (verbatim)</summary>

- Alyssa P.
- Hacker is able to find people who live near her, with whom she can ride to work.

</details>

<details><summary>Full source</summary>

[[Alyssa]] P. [[Hacker]] is able to [[find]] [[people]] who live near her, with whom
she can ride to work.  On the other hand, when she tries to [[find]] all
[[pairs]] of [[people]] who live near each other by querying

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p121 -->

## 4.4.1 · lives-near ?person-1 ?person-2

> [!summary] Takeaway
> (lives-near ?person-1 ?person-2)

**Key:** (lives-near ?person-1 ?person-2) The source illustrates lives-near ?person-1 ?person-2.

<details><summary>Brief (verbatim)</summary>

- (lives-near ?person-1 ?person-2)

</details>

<details><summary>Full source</summary>

([[lives-near]] ?person-1 ?person-2)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p122 -->

## 4.4.1 · she notices that

> [!summary] Takeaway
> she notices that each pair of people who live near each other is listed twice; for example,

**Key:** she notices that each pair of people who live near each other is listed twice; for example, The source illustrates she notices that.

<details><summary>Brief (verbatim)</summary>

- she notices that each pair of people who live near each other is listed twice; for example,

</details>

<details><summary>Full source</summary>

she notices that each pair of [[people]] who live near each other is
listed twice; for example,

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p123 -->

## 4.4.1 · lives-near (Hacker Alyssa

> [!summary] Takeaway
> (lives-near (Hacker Alyssa P) (Fect Cy D)) (lives-near (Fect Cy D) (Hacker Alyssa P))

**Key:** (lives-near (Hacker Alyssa P) (Fect Cy D)) (lives-near (Fect Cy D) (Hacker Alyssa P)) The source illustrates lives-near (hacker alyssa.

<details><summary>Brief (verbatim)</summary>

- (lives-near (Hacker Alyssa P) (Fect Cy D)) (lives-near (Fect Cy D) (Hacker Alyssa P))

</details>

<details><summary>Full source</summary>

([[lives-near]] ([[Hacker Alyssa]] P) ([[Fect Cy]] D))

([[lives-near]] ([[Fect Cy]] D) ([[Hacker Alyssa]] P))

</details>

```scheme
(lives-near (Hacker Alyssa P) (Fect Cy D))

(lives-near (Fect Cy D) (Hacker Alyssa P))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p124 -->

## 4.4.1 · Why does this

> [!summary] Takeaway
> Why does this happen?

**Key:** Why does this happen? Is there a way to find a list of people who live near each other, in which each pair appears only once?

<details><summary>Brief (verbatim)</summary>

- Why does this happen?
- Is there a way to find a list of people who live near each other, in which each pair appears only once?

</details>

<details><summary>Full source</summary>

[[Why]] [[does]] this happen?
Is there a way to [[find]] a [[list]] of [[people]] who live near each other, in
which each pair appears only [[once]]?  [[Explain]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p125 -->

## 4.4.1 · We can regard

> [!summary] Takeaway
> We can regard a rule as a kind of logical implication: If an assignment of values to pattern variables satisfies the body, then it satisfies the conclusion.

**Key:** We can regard a rule as a kind of logical implication: If an assignment of values to pattern variables satisfies the body, then it satisfies the conclusion. Consequently, we can regard the query language as having the ability to perform logical deductions based upon the rules.

<details><summary>Brief (verbatim)</summary>

- We can regard a rule as a kind of logical implication: If an assignment of values to pattern variables satisfies the body, then it satisfies the conclusion.
- Consequently, we can regard the query language as having the ability to perform logical deductions based upon the rules.

</details>

<details><summary>Full source</summary>

We can regard a [[rule]] as a kind of logical implication: If an
[[assignment]] of values to pattern variables satisfies the body, then it satisfies the conclusion.  [[Consequently]], we can regard the
[[query]] language as [[having]] the ability to perform logical
deductions based upon the [[rules]].  As an example, consider the append operation described at the beginning of
[[section]] 4.4 .  As we said, append can be
characterized by the following [[two]] [[rules]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p126 -->

## 4.4.1 · For any list

> [!summary] Takeaway
> For any list y , the empty list and y append to form y .

**Key:** For any list y , the empty list and y append to form y . The source illustrates for any list.

<details><summary>Brief (verbatim)</summary>

- For any list y , the empty list and y append to form y .

</details>

<details><summary>Full source</summary>

For [[any]] [[list]] y , the [[empty]] [[list]] [[and]] y append to form y .

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p127 -->

## 4.4.1 · For any u

> [!summary] Takeaway
> For any u , v , y , and z , (cons u v) and y append to form (cons u z) if v and y append to form z .

**Key:** For any u , v , y , and z , (cons u v) and y append to form (cons u z) if v and y append to form z . The source illustrates for any u.

<details><summary>Brief (verbatim)</summary>

- For any u , v , y , and z , (cons u v) and y append to form (cons u z) if v and y append to form z .

</details>

<details><summary>Full source</summary>

For [[any]] u , v , y , [[and]] z , ([[cons]] u v) [[and]] y append to form ([[cons]] u z) if v [[and]] y append to form z .

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p128 -->

## 4.4.1 · To express this

> [!summary] Takeaway
> To express this in our query language, we define two rules for a relation

**Key:** To express this in our query language, we define two rules for a relation The source illustrates to express this.

<details><summary>Brief (verbatim)</summary>

- To express this in our query language, we define two rules for a relation

</details>

<details><summary>Full source</summary>

To express this in [[our]] [[query]] language, we define [[two]] [[rules]] for a
relation

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p129 -->

## 4.4.1 · append-to-form x y

> [!summary] Takeaway
> (append-to-form x y z)

**Key:** (append-to-form x y z) The source illustrates append-to-form x y.

<details><summary>Brief (verbatim)</summary>

- (append-to-form x y z)

</details>

<details><summary>Full source</summary>

([[append-to-form]] x y z)

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p130 -->

## 4.4.1 · which we can

> [!summary] Takeaway
> which we can interpret to mean “ x and y append to form z ”:

**Key:** which we can interpret to mean “ x and y append to form z ”: The source illustrates which we can.

<details><summary>Brief (verbatim)</summary>

- which we can interpret to mean “ x and y append to form z ”:

</details>

<details><summary>Full source</summary>

which we can interpret to mean “ x [[and]] y append to
form z ”:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p131 -->

## 4.4.1 · rule (append-to-form () ?y

> [!summary] Takeaway
> (rule (append-to-form () ?y ?y)) (rule (append-to-form (?u . ?v) ?y (?u . ?z)) (append-to-form ?v ?y ?z))

**Key:** (rule (append-to-form () ?y ?y)) (rule (append-to-form (?u . ?v) ?y (?u . ?z)) (append-to-form ?v ?y ?z)) The source illustrates rule (append-to-form () ?y.

<details><summary>Brief (verbatim)</summary>

- (rule (append-to-form () ?y ?y)) (rule (append-to-form (?u . ?v) ?y (?u . ?z)) (append-to-form ?v ?y ?z))

</details>

<details><summary>Full source</summary>

([[rule]] ([[append-to-form]] () ?y ?y))

([[rule]] ([[append-to-form]] (?u . ?v) ?y (?u . ?z))

      ([[append-to-form]] ?v ?y ?z))

</details>

```scheme
(rule (append-to-form () ?y ?y))

(rule (append-to-form (?u . ?v) ?y (?u . ?z))

      (append-to-form ?v ?y ?z))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p132 -->

## 4.4.1 · The first rule

> [!summary] Takeaway
> The first rule has no body, which means that the conclusion holds for any value of ?y .

**Key:** The first rule has no body, which means that the conclusion holds for any value of ?y . Note how the second rule makes use of dotted-tail notation to name the car and cdr of a list.

<details><summary>Brief (verbatim)</summary>

- The first rule has no body, which means that the conclusion holds for any value of ?y .
- Note how the second rule makes use of dotted-tail notation to name the car and cdr of a list.

</details>

<details><summary>Full source</summary>

The first [[rule]] has no body, which means that the conclusion holds for
[[any]] value of ?y .  [[Note]] [[how]] the second [[rule]] makes [[use]] of [[dotted-tail]] notation to name the car [[and]] cdr of a [[list]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p133 -->

## 4.4.1 · Given these two

> [!summary] Takeaway
> Given these two rules, we can formulate queries that compute the append of two lists:

**Key:** Given these two rules, we can formulate queries that compute the append of two lists: The source illustrates given these two.

<details><summary>Brief (verbatim)</summary>

- Given these two rules, we can formulate queries that compute the append of two lists:

</details>

<details><summary>Full source</summary>

[[Given]] these [[two]] [[rules]], we can [[formulate]] queries that [[compute]] the append of [[two]] lists:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p134 -->

## 4.4.1 · Query input: (append-to-form

> [!summary] Takeaway
> ;;; Query input: (append-to-form (a b) (c d) ?z) ;;; Query results: (append-to-form (a b) (c d) (a b c d))

**Key:** ;;; Query input: (append-to-form (a b) (c d) ?z) ;;; Query results: (append-to-form (a b) (c d) (a b c d)) The source illustrates query input: (append-to-form.

<details><summary>Brief (verbatim)</summary>

- ;;; Query input: (append-to-form (a b) (c d) ?z) ;;; Query results: (append-to-form (a b) (c d) (a b c d))

</details>

<details><summary>Full source</summary>

;;; [[Query]] input: ([[append-to-form]] (a b) (c d) ?z) ;;; [[Query]] results: ([[append-to-form]] (a b) (c d) (a b c d))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p135 -->

## 4.4.1 · What is more

> [!summary] Takeaway
> What is more striking, we can use the same rules to ask the question “Which list, when append ed to (a b) , yields (a b c d) ?” This is done as follows:

**Key:** What is more striking, we can use the same rules to ask the question “Which list, when append ed to (a b) , yields (a b c d) ?” This is done as follows: The source illustrates what is more.

<details><summary>Brief (verbatim)</summary>

- What is more striking, we can use the same rules to ask the question “Which list, when append ed to (a b) , yields (a b c d) ?” This is done as follows:

</details>

<details><summary>Full source</summary>

What is more striking, we can [[use]] the same [[rules]] to ask the question
“Which [[list]], when append ed to (a b) , yields (a b c d) ?”
This is done as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p136 -->

## 4.4.1 · Query input: (append-to-form

> [!summary] Takeaway
> ;;; Query input: (append-to-form (a b) ?y (a b c d)) ;;; Query results: (append-to-form (a b) (c d) (a b c d))

**Key:** ;;; Query input: (append-to-form (a b) ?y (a b c d)) ;;; Query results: (append-to-form (a b) (c d) (a b c d)) The source illustrates query input: (append-to-form.

<details><summary>Brief (verbatim)</summary>

- ;;; Query input: (append-to-form (a b) ?y (a b c d)) ;;; Query results: (append-to-form (a b) (c d) (a b c d))

</details>

<details><summary>Full source</summary>

;;; [[Query]] input: ([[append-to-form]] (a b) ?y (a b c d)) ;;; [[Query]] results: ([[append-to-form]] (a b) (c d) (a b c d))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p137 -->

## 4.4.1 · We can also

> [!summary] Takeaway
> We can also ask for all pairs of lists that append to form (a b c d) :

**Key:** We can also ask for all pairs of lists that append to form (a b c d) : The source illustrates we can also.

<details><summary>Brief (verbatim)</summary>

- We can also ask for all pairs of lists that append to form (a b c d) :

</details>

<details><summary>Full source</summary>

We can also ask for all [[pairs]] of lists that append to form (a b c d) :

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p138 -->

## 4.4.1 · Query input: (append-to-form

> [!summary] Takeaway
> ;;; Query input: (append-to-form ?x ?y (a b c d)) ;;; Query results: (append-to-form () (a b c d) (a b c d)) (append-to-form (a) (b c d) (a b c d)) (append-to-form (a b) (c d) (a b c d)) (append-to-form (a b c) (d) (a b c d)) (append-to-form (a b c d) () (a b c d))

**Key:** ;;; Query input: (append-to-form ?x ?y (a b c d)) ;;; Query results: (append-to-form () (a b c d) (a b c d)) (append-to-form (a) (b c d) (a b c d)) (append-to-form (a b) (c d) (a b c d)) (append-to-form (a b c) (d) (a b c d)) (append-to-form (a b c d) () (a b c d)) The source illustrates query input: (append-to-form.

<details><summary>Brief (verbatim)</summary>

- ;;; Query input: (append-to-form ?x ?y (a b c d)) ;;; Query results: (append-to-form () (a b c d) (a b c d)) (append-to-form (a) (b c d) (a b c d)) (append-to-form (a b) (c d) (a b c d)) (append-to-form (a b c) (d) (a b c d)) (append-to-form (a b c d) () (a b c d))

</details>

<details><summary>Full source</summary>

;;; [[Query]] input: ([[append-to-form]] ?x ?y (a b c d)) ;;; [[Query]] results: ([[append-to-form]] () (a b c d) (a b c d)) ([[append-to-form]] (a) (b c d) (a b c d)) ([[append-to-form]] (a b) (c d) (a b c d)) ([[append-to-form]] (a b c) (d) (a b c d)) ([[append-to-form]] (a b c d) () (a b c d))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p139 -->

## 4.4.1 · The query system

> [!summary] Takeaway
> The query system may seem to exhibit quite a bit of intelligence in using the rules to deduce the answers to the queries above.

**Key:** The query system may seem to exhibit quite a bit of intelligence in using the rules to deduce the answers to the queries above. Actually, as we will see in the next section, the system is following a well-determined algorithm in unraveling the rules.

<details><summary>Brief (verbatim)</summary>

- The query system may seem to exhibit quite a bit of intelligence in using the rules to deduce the answers to the queries above.
- Actually, as we will see in the next section, the system is following a well-determined algorithm in unraveling the rules.

</details>

<details><summary>Full source</summary>

The [[query]] system may seem to exhibit quite a bit of intelligence in
[[using]] the [[rules]] to deduce the answers to the queries above.  [[Actually]],
as we will [[see]] in the [[next]] [[section]], the system is following a
well-determined [[algorithm]] in unraveling the [[rules]].  [[Unfortunately]],
[[although]] the system works impressively in the append case, the
general methods may break down in more complex cases, as we will [[see]]
in [[section]] 4.4.3 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p140 -->

## 4.4.1 · Exercise 4.61

> [!summary] Takeaway
> Exercise 4.61.

**Key:** Exercise 4.61. The following rules implement a next-to relation that finds adjacent elements of a list:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.61.
- The following rules implement a next-to relation that finds adjacent elements of a list:

</details>

<details><summary>Full source</summary>

Exercise 4.61. The following [[rules]] [[implement]] a [[next]]-to relation that finds
adjacent [[elements]] of a [[list]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p141 -->

## 4.4.1 · rule (?x next-to

> [!summary] Takeaway
> (rule (?x next-to ?y in (?x ?y . ?u))) (rule (?x next-to ?y in (?v . ?z)) (?x next-to ?y in ?z))

**Key:** (rule (?x next-to ?y in (?x ?y . ?u))) (rule (?x next-to ?y in (?v . ?z)) (?x next-to ?y in ?z)) The source illustrates rule (?x next-to.

<details><summary>Brief (verbatim)</summary>

- (rule (?x next-to ?y in (?x ?y . ?u))) (rule (?x next-to ?y in (?v . ?z)) (?x next-to ?y in ?z))

</details>

<details><summary>Full source</summary>

([[rule]] (?x [[next]]-to ?y in (?x ?y . ?u)))


([[rule]] (?x [[next]]-to ?y in (?v . ?z))

      (?x [[next]]-to ?y in ?z))

</details>

```scheme
(rule (?x next-to ?y in (?x ?y . ?u)))


(rule (?x next-to ?y in (?v . ?z))

      (?x next-to ?y in ?z))
```

<!-- uri: book://sicp/ch4/sec4.4.1/p142 -->

## 4.4.1 · What will the

> [!summary] Takeaway
> What will the response be to the following queries?

**Key:** What will the response be to the following queries? The source illustrates what will the.

<details><summary>Brief (verbatim)</summary>

- What will the response be to the following queries?

</details>

<details><summary>Full source</summary>

What will the response be to the following queries?

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p143 -->

## 4.4.1 · ?x next-to ?y

> [!summary] Takeaway
> (?x next-to ?y in (1 (2 3) 4)) (?x next-to 1 in (2 1 3 1))

**Key:** (?x next-to ?y in (1 (2 3) 4)) (?x next-to 1 in (2 1 3 1)) The source illustrates ?x next-to ?y.

<details><summary>Brief (verbatim)</summary>

- (?x next-to ?y in (1 (2 3) 4)) (?x next-to 1 in (2 1 3 1))

</details>

<details><summary>Full source</summary>

(?x [[next]]-to ?y in (1 (2 3) 4)) (?x [[next]]-to 1 in (2 1 3 1))

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p144 -->

## 4.4.1 · Exercise 4.62

> [!summary] Takeaway
> Exercise 4.62.

**Key:** Exercise 4.62. Define rules to implement the last-pair operation of exercise 2.17 , which returns a list containing the last element of a nonempty list.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.62.
- Define rules to implement the last-pair operation of exercise 2.17 , which returns a list containing the last element of a nonempty list.

</details>

<details><summary>Full source</summary>

Exercise 4.62. Define [[rules]] to [[implement]] the [[last-pair]] operation of
exercise 2.17 , which returns a [[list]] containing the last
element of a nonempty [[list]].  [[Check]] [[your]] [[rules]] on queries such as ([[last-pair]] (3) ?x) , ([[last-pair]] (1 2 3) ?x) , [[and]] ([[last-pair]] (2 ?x) (3)) .
Do [[your]] [[rules]] work correctly on queries such as ([[last-pair]] ?x (3)) ?

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p145 -->

## 4.4.1 · Exercise 4.63

> [!summary] Takeaway
> Exercise 4.63.

**Key:** Exercise 4.63. The following data base (see Genesis 4) traces the genealogy of the descendants of Ada back to Adam, by way of Cain:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.63.
- The following data base (see Genesis 4) traces the genealogy of the descendants of Ada back to Adam, by way of Cain:

</details>

<details><summary>Full source</summary>

Exercise 4.63. The following [[data]] base ([[see]] Genesis 4) traces the genealogy of the
descendants of [[Ada]] back to [[Adam]], by way of [[Cain]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.1/p146 -->

## 4.4.1 · son Adam Cain

> [!summary] Takeaway
> (son Adam Cain) (son Cain Enoch) (son Enoch Irad) (son Irad Mehujael) (son Mehujael Methushael) (son Methushael Lamech) (wife Lamech Ada) (son Ada Jabal) (son Ada Jubal)

**Key:** (son Adam Cain) (son Cain Enoch) (son Enoch Irad) (son Irad Mehujael) (son Mehujael Methushael) (son Methushael Lamech) (wife Lamech Ada) (son Ada Jabal) (son Ada Jubal) The source illustrates son adam cain.

<details><summary>Brief (verbatim)</summary>

- (son Adam Cain) (son Cain Enoch) (son Enoch Irad) (son Irad Mehujael) (son Mehujael Methushael) (son Methushael Lamech) (wife Lamech Ada) (son Ada Jabal) (son Ada Jubal)

</details>

<details><summary>Full source</summary>

(son [[Adam]] [[Cain]])

(son [[Cain]] Enoch)

(son Enoch Irad)

(son Irad Mehujael)

(son Mehujael Methushael)

(son Methushael Lamech)

(wife Lamech [[Ada]])

(son [[Ada Jabal]])

(son [[Ada Jubal]])

</details>

```scheme
(son Adam Cain)

(son Cain Enoch)

(son Enoch Irad)

(son Irad Mehujael)

(son Mehujael Methushael)

(son Methushael Lamech)

(wife Lamech Ada)

(son Ada Jabal)

(son Ada Jubal)
```

<!-- uri: book://sicp/ch4/sec4.4.1/p147 -->

## 4.4.1 · Formulate rules such

> [!summary] Takeaway
> Formulate rules such as “If S is the son of F , and F is the son of G , then S is the grandson of G ” and “If W is the wife of M , and S is the son of W , then S is the son of M ” (which was supposedly more true in biblical times than today) that will enable the query system to find the grandson of Cain; the sons of Lamech; the grandsons of Methushael.

**Key:** Formulate rules such as “If S is the son of F , and F is the son of G , then S is the grandson of G ” and “If W is the wife of M , and S is the son of W , then S is the son of M ” (which was supposedly more true in biblical times than today) that will enable the query system to find the grandson of Cain; the sons of Lamech; the grandsons of Methushael. (See exercise 4.69 for some rules to deduce more complicated relationships.)

<details><summary>Brief (verbatim)</summary>

- Formulate rules such as “If S is the son of F , and F is the son of G , then S is the grandson of G ” and “If W is the wife of M , and S is the son of W , then S is the son of M ” (which was supposedly more true in biblical times than today) that will enable the query system to find the grandson of Cain; the sons of Lamech; the grandsons of Methushael.
- (See exercise 4.69 for some rules to deduce more complicated relationships.)

</details>

<details><summary>Full source</summary>

[[Formulate]] [[rules]] such as “If S is the son of F , [[and]] F is the son of G , then S is the grandson of G ”
[[and]] “If W is the wife of M , [[and]] S is the son of W , then S is the son of M ” (which was supposedly
more true in biblical times than today) that will enable the [[query]]
system to [[find]] the grandson of [[Cain]]; the sons of Lamech; the grandsons
of Methushael.
([[See]] exercise 4.69 for some [[rules]] to
deduce more complicated relationships.)

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p1 -->

## 4.4.2 · In section 4

> [!summary] Takeaway
> In section 4.4.4 we will present an implementation of the query interpreter as a collection of procedures.

**Key:** In section 4.4.4 we will present an implementation of the query interpreter as a collection of procedures. In this section we give an overview that explains the general structure of the system independent of low-level implementation details.

<details><summary>Brief (verbatim)</summary>

- In section 4.4.4 we will present an implementation of the query interpreter as a collection of procedures.
- In this section we give an overview that explains the general structure of the system independent of low-level implementation details.

</details>

<details><summary>Full source</summary>

In [[section]] 4.4.4 we will present an
implementation of the [[query]] interpreter as a collection of [[procedures]].
In this [[section]] we [[give]] an overview that explains the general
structure of the system independent of [[low-level]] implementation
details.  After describing the implementation of the interpreter, we
will be in a position to understand some of [[its]] limitations [[and]] some
of the subtle ways in which the [[query]] language's logical operations
differ from the operations of mathematical [[logic]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p2 -->

## 4.4.2 · It should be

> [!summary] Takeaway
> It should be apparent that the query evaluator must perform some kind of search in order to match queries against facts and rules in the data base.

**Key:** It should be apparent that the query evaluator must perform some kind of search in order to match queries against facts and rules in the data base. One way to do this would be to implement the query system as a nondeterministic program, using the amb evaluator of section 4.3 (see exercise 4.78 ).

<details><summary>Brief (verbatim)</summary>

- It should be apparent that the query evaluator must perform some kind of search in order to match queries against facts and rules in the data base.
- One way to do this would be to implement the query system as a nondeterministic program, using the amb evaluator of section 4.3 (see exercise 4.78 ).

</details>

<details><summary>Full source</summary>

It should be apparent that the [[query]] evaluator must perform some kind
of search in order to match queries against facts [[and]] [[rules]] in the
[[data]] base.  [[One]] way to do this would be to [[implement]] the [[query]] system
as a [[nondeterministic]] program, [[using]] the [[amb]] evaluator of
[[section]] 4.3 ([[see]]
exercise 4.78 ).  [[Another]] possibility is to manage
the search with the aid of [[streams]].  [[Our]] implementation follows this
second approach.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p3 -->

## 4.4.2 · The query system

> [!summary] Takeaway
> The query system is organized around two central operations called pattern matching and unification .

**Key:** The query system is organized around two central operations called pattern matching and unification . We first describe pattern matching and explain how this operation, together with the organization of information in terms of streams of frames, enables us to implement both simple and compound queries.

<details><summary>Brief (verbatim)</summary>

- The query system is organized around two central operations called pattern matching and unification .
- We first describe pattern matching and explain how this operation, together with the organization of information in terms of streams of frames, enables us to implement both simple and compound queries.

</details>

<details><summary>Full source</summary>

The [[query]] system is organized around [[two]] central operations called pattern matching [[and]] unification .  We first [[describe]]
pattern matching [[and]] [[explain]] [[how]] this operation, together with the
organization of information in [[terms]] of [[streams]] of [[frames]], enables us
to [[implement]] [[both]] simple [[and]] [[compound]] queries.  We [[next]] discuss
unification, a generalization of pattern matching needed to [[implement]]
[[rules]].  Finally, we [[show]] [[how]] the entire [[query]] interpreter fits
together through a procedure that classifies expressions in a manner
analogous to the way [[eval]] classifies expressions for the
interpreter described in [[section]] 4.1 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p4 -->

## 4.4.2 · A pattern matcher

> [!summary] Takeaway
> A pattern matcher is a program that tests whether some datum fits a specified pattern.

**Key:** A pattern matcher is a program that tests whether some datum fits a specified pattern. For example, the data list ((a b) c (a b)) matches the pattern (?x c ?x) with the pattern variable ?x bound to (a b) .

<details><summary>Brief (verbatim)</summary>

- A pattern matcher is a program that tests whether some datum fits a specified pattern.
- For example, the data list ((a b) c (a b)) matches the pattern (?x c ?x) with the pattern variable ?x bound to (a b) .

</details>

<details><summary>Full source</summary>

A pattern matcher is a program that tests whether some datum
fits a specified pattern.  For example, the [[data]] [[list]] ((a b) c (a
b)) matches the pattern (?x c ?x) with the pattern variable ?x bound to (a b) .  The same [[data]] [[list]] matches the pattern (?x ?y ?z) with ?x [[and]] ?z [[both]] bound to (a b) [[and]] ?y bound to c .  It also matches the pattern ((?x ?y) c (?x ?y)) with ?x bound to a [[and]] ?y bound
to b .  However, it [[does]] not match the pattern (?x a ?y) ,
[[since]] that pattern specifies a [[list]] whose second element is the symbol a .

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p5 -->

## 4.4.2 · The pattern matcher

> [!summary] Takeaway
> The pattern matcher used by the query system takes as inputs a pattern, a datum, and a frame that specifies bindings for various pattern variables.

**Key:** The pattern matcher used by the query system takes as inputs a pattern, a datum, and a frame that specifies bindings for various pattern variables. It checks whether the datum matches the pattern in a way that is consistent with the bindings already in the frame.

<details><summary>Brief (verbatim)</summary>

- The pattern matcher used by the query system takes as inputs a pattern, a datum, and a frame that specifies bindings for various pattern variables.
- It checks whether the datum matches the pattern in a way that is consistent with the bindings already in the frame.

</details>

<details><summary>Full source</summary>

The pattern matcher used by the [[query]] system takes as inputs a
pattern, a datum, [[and]] a frame that specifies bindings for
various pattern variables.  It checks whether the datum matches the
pattern in a way that is consistent with the bindings [[already]] in the
frame.  If so, it returns the [[given]] frame augmented by [[any]] bindings
that may have been determined by the match.  [[Otherwise]], it indicates
that the match has failed.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p6 -->

## 4.4.2 · For example, using

> [!summary] Takeaway
> For example, using the pattern (?x ?y ?x) to match (a b a) given an empty frame will return a frame specifying that ?x is bound to a and ?y is bound to b .

**Key:** For example, using the pattern (?x ?y ?x) to match (a b a) given an empty frame will return a frame specifying that ?x is bound to a and ?y is bound to b . Trying the match with the same pattern, the same datum, and a frame specifying that ?y is bound to a will fail.

<details><summary>Brief (verbatim)</summary>

- For example, using the pattern (?x ?y ?x) to match (a b a) given an empty frame will return a frame specifying that ?x is bound to a and ?y is bound to b .
- Trying the match with the same pattern, the same datum, and a frame specifying that ?y is bound to a will fail.

</details>

<details><summary>Full source</summary>

For example, [[using]] the pattern (?x ?y ?x) to match (a b a) [[given]] an [[empty]] frame will return a frame specifying that ?x is
bound to a [[and]] ?y is bound to b .  Trying the match
with the same pattern, the same datum, [[and]] a frame specifying that ?y is bound to a will fail.  Trying the match with the
same pattern, the same datum, [[and]] a frame in which ?y is bound
to b [[and]] ?x is unbound will return the [[given]] frame
augmented by a binding of ?x to a .

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p7 -->

## 4.4.2 · The pattern matcher

> [!summary] Takeaway
> The pattern matcher is all the mechanism that is needed to process simple queries that don't involve rules.

**Key:** The pattern matcher is all the mechanism that is needed to process simple queries that don't involve rules. For instance, to process the query

<details><summary>Brief (verbatim)</summary>

- The pattern matcher is all the mechanism that is needed to process simple queries that don't involve rules.
- For instance, to process the query

</details>

<details><summary>Full source</summary>

The pattern matcher is all the mechanism that is needed to process
simple queries that [[don]]'t involve [[rules]].  For instance, to process the
[[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p8 -->

## 4.4.2 · job ?x (computer

> [!summary] Takeaway
> (job ?x (computer programmer))

**Key:** (job ?x (computer programmer)) The source illustrates job ?x (computer.

<details><summary>Brief (verbatim)</summary>

- (job ?x (computer programmer))

</details>

<details><summary>Full source</summary>

(job ?x ([[computer]] programmer))

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p9 -->

## 4.4.2 · we scan through

> [!summary] Takeaway
> we scan through all assertions in the data base and select those that match the pattern with respect to an initially empty frame.

**Key:** we scan through all assertions in the data base and select those that match the pattern with respect to an initially empty frame. For each match we find, we use the frame returned by the match to instantiate the pattern with a value for ?x .

<details><summary>Brief (verbatim)</summary>

- we scan through all assertions in the data base and select those that match the pattern with respect to an initially empty frame.
- For each match we find, we use the frame returned by the match to instantiate the pattern with a value for ?x .

</details>

<details><summary>Full source</summary>

we scan through all assertions in the [[data]] base [[and]] select those that
match the pattern with respect to an initially [[empty]] frame.  For each
match we [[find]], we [[use]] the frame returned by the match to instantiate
the pattern with a value for ?x .

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p10 -->

## 4.4.2 · The testing of

> [!summary] Takeaway
> The testing of patterns against frames is organized through the use of streams.

**Key:** The testing of patterns against frames is organized through the use of streams. Given a single frame, the matching process runs through the data-base entries one by one.

<details><summary>Brief (verbatim)</summary>

- The testing of patterns against frames is organized through the use of streams.
- Given a single frame, the matching process runs through the data-base entries one by one.

</details>

<details><summary>Full source</summary>

The testing of patterns against [[frames]] is organized through the [[use]] of
[[streams]].  [[Given]] a single frame, the matching process runs through the
[[data-base]] entries [[one]] by [[one]].  For each [[data-base]] entry, the matcher
generates [[either]] a special symbol indicating that the match has failed
or an extension to the frame.  The results for all the [[data-base]]
entries [[are]] collected into a [[stream]], which is passed through a filter
to weed out the failures.  The result is a [[stream]] of all the [[frames]]
that [[extend]] the [[given]] frame via a match to some assertion in the [[data]]
base. 67

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p11 -->

## 4.4.2 · In our system

> [!summary] Takeaway
> In our system, a query takes an input stream of frames and performs the above matching operation for every frame in the stream, as indicated in figure 4.4 .

**Key:** In our system, a query takes an input stream of frames and performs the above matching operation for every frame in the stream, as indicated in figure 4.4 . That is, for each frame in the input stream, the query generates a new stream consisting of all extensions to that frame by matches to assertions in the data base.

<details><summary>Brief (verbatim)</summary>

- In our system, a query takes an input stream of frames and performs the above matching operation for every frame in the stream, as indicated in figure 4.4 .
- That is, for each frame in the input stream, the query generates a new stream consisting of all extensions to that frame by matches to assertions in the data base.

</details>

<details><summary>Full source</summary>

In [[our]] system, a [[query]] takes an input [[stream]] of [[frames]] [[and]] performs
the above matching operation for every frame in the [[stream]], as
indicated in [[figure]] 4.4 .  That is, for each frame in
the input [[stream]], the [[query]] generates a new [[stream]] consisting of all
extensions to that frame by matches to assertions in the [[data]] base.
All these [[streams]] [[are]] then combined to form [[one]] huge [[stream]], which
contains all possible extensions of every frame in the input [[stream]].
This [[stream]] is the output of the [[query]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p12 -->

## 4.4.2 · To answer a

> [!summary] Takeaway
> To answer a simple query, we use the query with an input stream consisting of a single empty frame.

**Key:** To answer a simple query, we use the query with an input stream consisting of a single empty frame. The resulting output stream contains all extensions to the empty frame (that is, all answers to our query).

<details><summary>Brief (verbatim)</summary>

- To answer a simple query, we use the query with an input stream consisting of a single empty frame.
- The resulting output stream contains all extensions to the empty frame (that is, all answers to our query).

</details>

<details><summary>Full source</summary>

To answer a simple [[query]], we [[use]] the [[query]] with an input [[stream]]
consisting of a single [[empty]] frame.  The resulting output [[stream]]
contains all extensions to the [[empty]] frame (that is, all answers to
[[our]] [[query]]).  This [[stream]] of [[frames]] is then used to generate a [[stream]]
of copies of the original [[query]] pattern with the variables
instantiated by the values in each frame, [[and]] this is the [[stream]] that
is finally printed.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p13 -->

## 4.4.2 · The real elegance

> [!summary] Takeaway
> The real elegance of the stream-of-frames implementation is evident when we deal with compound queries.

**Key:** The real elegance of the stream-of-frames implementation is evident when we deal with compound queries. The processing of compound queries makes use of the ability of our matcher to demand that a match be consistent with a specified frame.

<details><summary>Brief (verbatim)</summary>

- The real elegance of the stream-of-frames implementation is evident when we deal with compound queries.
- The processing of compound queries makes use of the ability of our matcher to demand that a match be consistent with a specified frame.

</details>

<details><summary>Full source</summary>

The real elegance of the [[stream]]-of-[[frames]] implementation is evident
when we deal with [[compound]] queries.  The processing of [[compound]]
queries makes [[use]] of the ability of [[our]] matcher to demand that a match be consistent with a specified frame.  For example, to handle the [[and]] of [[two]] queries, such as

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p14 -->

## 4.4.2 · and (can-do-job ?x

> [!summary] Takeaway
> (and (can-do-job ?x (computer programmer trainee)) (job ?person ?x))

**Key:** (and (can-do-job ?x (computer programmer trainee)) (job ?person ?x)) The source illustrates and (can-do-job ?x.

<details><summary>Brief (verbatim)</summary>

- (and (can-do-job ?x (computer programmer trainee)) (job ?person ?x))

</details>

<details><summary>Full source</summary>

([[and]] (can-do-job ?x ([[computer]] programmer trainee))

     (job ?person ?x))

</details>

```scheme
(and (can-do-job ?x (computer programmer trainee))

     (job ?person ?x))
```

<!-- uri: book://sicp/ch4/sec4.4.2/p15 -->

## 4.4.2 · informally, “Find all

> [!summary] Takeaway
> (informally, “Find all people who can do the job of a computer programmer trainee”), we first find all entries that match the pattern

**Key:** (informally, “Find all people who can do the job of a computer programmer trainee”), we first find all entries that match the pattern The source illustrates informally, “find all.

<details><summary>Brief (verbatim)</summary>

- (informally, “Find all people who can do the job of a computer programmer trainee”), we first find all entries that match the pattern

</details>

<details><summary>Full source</summary>

(informally, “[[Find]] all [[people]] who can do the job of a [[computer]]
programmer trainee”), we first [[find]] all entries that match the
pattern

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p16 -->

## 4.4.2 · can-do-job ?x (computer

> [!summary] Takeaway
> (can-do-job ?x (computer programmer trainee))

**Key:** (can-do-job ?x (computer programmer trainee)) The source illustrates can-do-job ?x (computer.

<details><summary>Brief (verbatim)</summary>

- (can-do-job ?x (computer programmer trainee))

</details>

<details><summary>Full source</summary>

(can-do-job ?x ([[computer]] programmer trainee))

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p17 -->

## 4.4.2 · This produces a

> [!summary] Takeaway
> This produces a stream of frames, each of which contains a binding for ?x .

**Key:** This produces a stream of frames, each of which contains a binding for ?x . Then for each frame in the stream we find all entries that match

<details><summary>Brief (verbatim)</summary>

- This produces a stream of frames, each of which contains a binding for ?x .
- Then for each frame in the stream we find all entries that match

</details>

<details><summary>Full source</summary>

This produces a [[stream]] of [[frames]], each of which contains a binding for ?x .  Then for each frame in the [[stream]] we [[find]] all entries that
match

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p18 -->

## 4.4.2 · job ?person ?x

> [!summary] Takeaway
> (job ?person ?x)

**Key:** (job ?person ?x) The source illustrates job ?person ?x.

<details><summary>Brief (verbatim)</summary>

- (job ?person ?x)

</details>

<details><summary>Full source</summary>

(job ?person ?x)

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p19 -->

## 4.4.2 · in a way

> [!summary] Takeaway
> in a way that is consistent with the given binding for ?x .

**Key:** in a way that is consistent with the given binding for ?x . Each such match will produce a frame containing bindings for ?x and ?person .

<details><summary>Brief (verbatim)</summary>

- in a way that is consistent with the given binding for ?x .
- Each such match will produce a frame containing bindings for ?x and ?person .

</details>

<details><summary>Full source</summary>

in a way that is consistent with the [[given]] binding for ?x .  Each
such match will [[produce]] a frame containing bindings for ?x [[and]] ?person .  The [[and]] of [[two]] queries can be viewed as a series
combination of the [[two]] component queries, as shown in
[[figure]] 4.5 .  The [[frames]] that pass through the first
[[query]] filter [[are]] filtered [[and]] further extended by the second [[query]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p20 -->

## 4.4.2 · Figure 4.6

> [!summary] Takeaway
> Figure 4.6 shows the analogous method for computing the or of two queries as a parallel combination of the two component queries.

**Key:** Figure 4.6 shows the analogous method for computing the or of two queries as a parallel combination of the two component queries. The input stream of frames is extended separately by each query.

<details><summary>Brief (verbatim)</summary>

- Figure 4.6 shows the analogous method for computing the or of two queries as a parallel combination of the two component queries.
- The input stream of frames is extended separately by each query.

</details>

<details><summary>Full source</summary>

[[Figure]] 4.6 shows the analogous method for [[computing]] the or of [[two]] queries as a parallel combination of the [[two]] component
queries.  The input [[stream]] of [[frames]] is extended separately by each
[[query]].  The [[two]] resulting [[streams]] [[are]] then merged to [[produce]] the final
output [[stream]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p21 -->

## 4.4.2 · Even from this

> [!summary] Takeaway
> Even from this high-level description, it is apparent that the processing of compound queries can be slow.

**Key:** Even from this high-level description, it is apparent that the processing of compound queries can be slow. For example, since a query may produce more than one output frame for each input frame, and each query in an and gets its input frames from the previous query, an and query could, in the worst case, have to perform a number of matches that is exponential in the number of queries (see exercise 4.76 ).

<details><summary>Brief (verbatim)</summary>

- Even from this high-level description, it is apparent that the processing of compound queries can be slow.
- For example, since a query may produce more than one output frame for each input frame, and each query in an and gets its input frames from the previous query, an and query could, in the worst case, have to perform a number of matches that is exponential in the number of queries (see exercise 4.76 ).

</details>

<details><summary>Full source</summary>

[[Even]] from this [[high-level]] description, it is apparent that the
processing of [[compound]] queries can be slow.
For example, [[since]] a [[query]] may [[produce]] more than [[one]] output frame for
each input frame, [[and]] each [[query]] in an [[and]] gets [[its]] input [[frames]]
from the previous [[query]], an [[and]] [[query]] could, in the worst case,
have to perform a number of matches that is exponential in the number
of queries ([[see]] exercise 4.76 ). 68 Though systems for handling only simple queries [[are]] quite practical,
[[dealing]] with complex queries is extremely difficult. 69

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p22 -->

## 4.4.2 · From the stream-of-frames

> [!summary] Takeaway
> From the stream-of-frames viewpoint, the not of some query acts as a filter that removes all frames for which the query can be satisfied.

**Key:** From the stream-of-frames viewpoint, the not of some query acts as a filter that removes all frames for which the query can be satisfied. For instance, given the pattern

<details><summary>Brief (verbatim)</summary>

- From the stream-of-frames viewpoint, the not of some query acts as a filter that removes all frames for which the query can be satisfied.
- For instance, given the pattern

</details>

<details><summary>Full source</summary>

From the [[stream]]-of-[[frames]] viewpoint, the not of some [[query]] acts
as a filter that removes all [[frames]] for which the [[query]] can be
satisfied.  For instance, [[given]] the pattern

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p23 -->

## 4.4.2 · not (job ?x

> [!summary] Takeaway
> (not (job ?x (computer programmer)))

**Key:** (not (job ?x (computer programmer))) The source illustrates not (job ?x.

<details><summary>Brief (verbatim)</summary>

- (not (job ?x (computer programmer)))

</details>

<details><summary>Full source</summary>

(not (job ?x ([[computer]] programmer)))

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p24 -->

## 4.4.2 · we attempt, for

> [!summary] Takeaway
> we attempt, for each frame in the input stream, to produce extension frames that satisfy (job ?x (computer programmer)) .

**Key:** we attempt, for each frame in the input stream, to produce extension frames that satisfy (job ?x (computer programmer)) . We remove from the input stream all frames for which such extensions exist.

<details><summary>Brief (verbatim)</summary>

- we attempt, for each frame in the input stream, to produce extension frames that satisfy (job ?x (computer programmer)) .
- We remove from the input stream all frames for which such extensions exist.

</details>

<details><summary>Full source</summary>

we attempt, for each frame in the input [[stream]], to [[produce]] extension
[[frames]] that satisfy (job ?x ([[computer]] programmer)) .  We remove
from the input [[stream]] all [[frames]] for which such extensions exist.  The
result is a [[stream]] consisting of only those [[frames]] in which the
binding for ?x [[does]] not satisfy (job ?x ([[computer]]
programmer)) .  For example, in processing the [[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p25 -->

## 4.4.2 · and (supervisor ?x

> [!summary] Takeaway
> (and (supervisor ?x ?y) (not (job ?x (computer programmer))))

**Key:** (and (supervisor ?x ?y) (not (job ?x (computer programmer)))) The source illustrates and (supervisor ?x.

<details><summary>Brief (verbatim)</summary>

- (and (supervisor ?x ?y) (not (job ?x (computer programmer))))

</details>

<details><summary>Full source</summary>

([[and]] (supervisor ?x ?y)

     (not (job ?x ([[computer]] programmer))))

</details>

```scheme
(and (supervisor ?x ?y)

     (not (job ?x (computer programmer))))
```

<!-- uri: book://sicp/ch4/sec4.4.2/p26 -->

## 4.4.2 · the first clause

> [!summary] Takeaway
> the first clause will generate frames with bindings for ?x and ?y .

**Key:** the first clause will generate frames with bindings for ?x and ?y . The not clause will then filter these by removing all frames in which the binding for ?x satisfies the restriction that ?x is a computer programmer.

<details><summary>Brief (verbatim)</summary>

- the first clause will generate frames with bindings for ?x and ?y .
- The not clause will then filter these by removing all frames in which the binding for ?x satisfies the restriction that ?x is a computer programmer.

</details>

<details><summary>Full source</summary>

the first clause will generate [[frames]] with bindings for ?x [[and]] ?y .  The not clause will then filter
these by removing all [[frames]] in which the binding for ?x satisfies the restriction that ?x is a [[computer]]
programmer. 70

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p27 -->

## 4.4.2 · The lisp-value special

> [!summary] Takeaway
> The lisp-value special form is implemented as a similar filter on frame streams.

**Key:** The lisp-value special form is implemented as a similar filter on frame streams. We use each frame in the stream to instantiate any variables in the pattern, then apply the Lisp predicate.

<details><summary>Brief (verbatim)</summary>

- The lisp-value special form is implemented as a similar filter on frame streams.
- We use each frame in the stream to instantiate any variables in the pattern, then apply the Lisp predicate.

</details>

<details><summary>Full source</summary>

The [[lisp-value]] special form is implemented as a similar filter
on frame [[streams]].  We [[use]] each frame in the [[stream]] to instantiate [[any]]
variables in the pattern, then [[apply]] the [[Lisp]] predicate.  We remove
from the input [[stream]] all [[frames]] for which the predicate fails.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p28 -->

## 4.4.2 · In order to

> [!summary] Takeaway
> In order to handle rules in the query language, we must be able to find the rules whose conclusions match a given query pattern.

**Key:** In order to handle rules in the query language, we must be able to find the rules whose conclusions match a given query pattern. Rule conclusions are like assertions except that they can contain variables, so we will need a generalization of pattern matching – called unification – in which both the “pattern” and the “datum” may contain variables.

<details><summary>Brief (verbatim)</summary>

- In order to handle rules in the query language, we must be able to find the rules whose conclusions match a given query pattern.
- Rule conclusions are like assertions except that they can contain variables, so we will need a generalization of pattern matching – called unification – in which both the “pattern” and the “datum” may contain variables.

</details>

<details><summary>Full source</summary>

In order to handle [[rules]] in the [[query]] language, we must be able to
[[find]] the [[rules]] whose conclusions match a [[given]] [[query]] pattern.  [[Rule]]
conclusions [[are]] [[like]] assertions except that [[they]] can contain
variables, so we will need a generalization of pattern
matching – called unification – in which [[both]] the “pattern”
[[and]] the “datum” may contain variables.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p29 -->

## 4.4.2 · A unifier takes

> [!summary] Takeaway
> A unifier takes two patterns, each containing constants and variables, and determines whether it is possible to assign values to the variables that will make the two patterns equal.

**Key:** A unifier takes two patterns, each containing constants and variables, and determines whether it is possible to assign values to the variables that will make the two patterns equal. If so, it returns a frame containing these bindings.

<details><summary>Brief (verbatim)</summary>

- A unifier takes two patterns, each containing constants and variables, and determines whether it is possible to assign values to the variables that will make the two patterns equal.
- If so, it returns a frame containing these bindings.

</details>

<details><summary>Full source</summary>

A unifier takes [[two]] patterns, each containing constants [[and]] variables,
[[and]] determines whether it is possible to assign values to the
variables that will [[make]] the [[two]] patterns equal.  If so, it returns a
frame containing these bindings.  For example, unifying (?x a
?y) [[and]] (?y ?z a) will specify a frame in which ?x , ?y , [[and]] ?z must all be bound to a .  On the other
hand, unifying (?x ?y a) [[and]] (?x b ?y) will fail, because
there is no value for ?y that can [[make]] the [[two]] patterns equal.
(For the second [[elements]] of the patterns to be equal, ?y would
have to be b ; however, for the third [[elements]] to be equal, ?y would have to be a .)  The unifier used in the [[query]] system,
[[like]] the pattern matcher, takes a frame as input [[and]] performs
unifications that [[are]] consistent with this frame.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p30 -->

## 4.4.2 · The unification algorithm

> [!summary] Takeaway
> The unification algorithm is the most technically difficult part of the query system.

**Key:** The unification algorithm is the most technically difficult part of the query system. With complex patterns, performing unification may seem to require deduction.

<details><summary>Brief (verbatim)</summary>

- The unification algorithm is the most technically difficult part of the query system.
- With complex patterns, performing unification may seem to require deduction.

</details>

<details><summary>Full source</summary>

The unification [[algorithm]] is the most technically difficult [[part]] of
the [[query]] system.  With complex patterns, performing unification may
seem to require deduction.  To unify (?x ?x) [[and]] ((a ?y c)
(a b ?z)) , for example, the [[algorithm]] must infer that ?x should
be (a b c) , ?y should be b , [[and]] ?z should
be c .  We may [[think]] of this process as solving a set of
equations [[among]] the pattern components.  In general, these [[are]]
simultaneous equations, which may require substantial manipulation to
solve. 71 For example, unifying (?x
?x) [[and]] ((a ?y c) (a b ?z)) may be thought of as specifying the
simultaneous equations

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p31 -->

## 4.4.2 · ?x = (a ?y

> [!summary] Takeaway
> ?x = (a ?y c) ?x = (a b ?z)

**Key:** ?x = (a ?y c) ?x = (a b ?z) The source illustrates ?x = (a ?y.

<details><summary>Brief (verbatim)</summary>

- ?x = (a ?y c) ?x = (a b ?z)

</details>

<details><summary>Full source</summary>

?x  =  (a ?y c) ?x  =  (a b ?z)

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p32 -->

## 4.4.2 · These equations imply

> [!summary] Takeaway
> These equations imply that

**Key:** These equations imply that The source illustrates these equations imply.

<details><summary>Brief (verbatim)</summary>

- These equations imply that

</details>

<details><summary>Full source</summary>

These equations imply that

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p33 -->

## 4.4.2 · a ?y c

> [!summary] Takeaway
> (a ?y c) = (a b ?z)

**Key:** (a ?y c) = (a b ?z) The source illustrates a ?y c.

<details><summary>Brief (verbatim)</summary>

- (a ?y c) = (a b ?z)

</details>

<details><summary>Full source</summary>

(a ?y c)  =  (a b ?z)

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p34 -->

## 4.4.2 · which in turn

> [!summary] Takeaway
> which in turn implies that

**Key:** which in turn implies that The source illustrates which in turn.

<details><summary>Brief (verbatim)</summary>

- which in turn implies that

</details>

<details><summary>Full source</summary>

which in turn implies that

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p35 -->

## 4.4.2 · a = a, ?y

> [!summary] Takeaway
> a = a, ?y = b, c = ?z,

**Key:** a = a, ?y = b, c = ?z, The source illustrates a = a, ?y.

<details><summary>Brief (verbatim)</summary>

- a = a, ?y = b, c = ?z,

</details>

<details><summary>Full source</summary>

a  =  a, ?y  =  b, c  =  ?z,

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p36 -->

## 4.4.2 · and hence that

> [!summary] Takeaway
> and hence that

**Key:** and hence that The source illustrates and hence that.

<details><summary>Brief (verbatim)</summary>

- and hence that

</details>

<details><summary>Full source</summary>

[[and]] [[hence]] that

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p37 -->

## 4.4.2 · ?x = (a b

> [!summary] Takeaway
> ?x = (a b c)

**Key:** ?x = (a b c) The source illustrates ?x = (a b.

<details><summary>Brief (verbatim)</summary>

- ?x = (a b c)

</details>

<details><summary>Full source</summary>

?x  =  (a b c)

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p38 -->

## 4.4.2 · In a successful

> [!summary] Takeaway
> In a successful pattern match, all pattern variables become bound, and the values to which they are bound contain only constants.

**Key:** In a successful pattern match, all pattern variables become bound, and the values to which they are bound contain only constants. This is also true of all the examples of unification we have seen so far.

<details><summary>Brief (verbatim)</summary>

- In a successful pattern match, all pattern variables become bound, and the values to which they are bound contain only constants.
- This is also true of all the examples of unification we have seen so far.

</details>

<details><summary>Full source</summary>

In a [[successful]] pattern match, all pattern variables become bound, [[and]]
the values to which [[they]] [[are]] bound contain only constants.  This is
also true of all the examples of unification we have seen so far.  In
general, however, a [[successful]] unification may not completely
[[determine]] the variable values; some variables may remain unbound [[and]]
others may be bound to values that contain variables.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p39 -->

## 4.4.2 · Consider the unification

> [!summary] Takeaway
> Consider the unification of (?x a) and ((b ?y) ?z) .

**Key:** Consider the unification of (?x a) and ((b ?y) ?z) . We can deduce that ?x = (b ?y) and a = ?z , but we cannot further solve for ?x or ?y .

<details><summary>Brief (verbatim)</summary>

- Consider the unification of (?x a) and ((b ?y) ?z) .
- We can deduce that ?x = (b ?y) and a = ?z , but we cannot further solve for ?x or ?y .

</details>

<details><summary>Full source</summary>

Consider the unification of (?x a) [[and]] ((b ?y) ?z) .  We
can deduce that ?x  =  (b ?y) [[and]] a  =  ?z , [[but]] we cannot
further solve for ?x or ?y .  The unification doesn't fail,
[[since]] it is certainly possible to [[make]] the [[two]] patterns equal by
assigning values to ?x [[and]] ?y .  [[Since]] this match in no way
restricts the values ?y can take on, no binding for ?y is
put into the result frame.  The match [[does]], however, restrict the
value of ?x .  [[Whatever]] value ?y has, ?x must be (b ?y) .  A binding of ?x to the pattern (b ?y) is thus
put into the frame.  If a value for ?y is later determined [[and]]
added to the frame (by a pattern match or unification that is required
to be consistent with this frame), the previously bound ?x will
refer to this value. 72

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p40 -->

## 4.4.2 · Unification is the

> [!summary] Takeaway
> Unification is the key to the component of the query system that makes inferences from rules.

**Key:** Unification is the key to the component of the query system that makes inferences from rules. To see how this is accomplished, consider processing a query that involves applying a rule, such as

<details><summary>Brief (verbatim)</summary>

- Unification is the key to the component of the query system that makes inferences from rules.
- To see how this is accomplished, consider processing a query that involves applying a rule, such as

</details>

<details><summary>Full source</summary>

Unification is the key to the component of the [[query]] system that makes
inferences from [[rules]]. To [[see]] [[how]] this is accomplished, consider
processing a [[query]] that involves [[applying]] a [[rule]], such as

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p41 -->

## 4.4.2 · lives-near ?x (Hacker

> [!summary] Takeaway
> (lives-near ?x (Hacker Alyssa P))

**Key:** (lives-near ?x (Hacker Alyssa P)) The source illustrates lives-near ?x (hacker.

<details><summary>Brief (verbatim)</summary>

- (lives-near ?x (Hacker Alyssa P))

</details>

<details><summary>Full source</summary>

([[lives-near]] ?x ([[Hacker]] [[Alyssa]] P))

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p42 -->

## 4.4.2 · To process this

> [!summary] Takeaway
> To process this query, we first use the ordinary pattern-match procedure described above to see if there are any assertions in the data base that match this pattern.

**Key:** To process this query, we first use the ordinary pattern-match procedure described above to see if there are any assertions in the data base that match this pattern. (There will not be any in this case, since our data base includes no direct assertions about who lives near whom.) The next step is to attempt to unify the query pattern with the conclusion of each rule.

<details><summary>Brief (verbatim)</summary>

- To process this query, we first use the ordinary pattern-match procedure described above to see if there are any assertions in the data base that match this pattern.
- (There will not be any in this case, since our data base includes no direct assertions about who lives near whom.) The next step is to attempt to unify the query pattern with the conclusion of each rule.

</details>

<details><summary>Full source</summary>

To process this [[query]], we first [[use]] the ordinary [[pattern-match]]
procedure described above to [[see]] if there [[are]] [[any]] assertions in the
[[data]] base that match this pattern.  (There will not be [[any]] in this
case, [[since]] [[our]] [[data]] base includes no direct assertions about who
lives near whom.)  The [[next]] step is to attempt to unify the [[query]]
pattern with the conclusion of each [[rule]].  We [[find]] that the pattern
unifies with the conclusion of the [[rule]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p43 -->

## 4.4.2 · rule (lives-near ?person-1

> [!summary] Takeaway
> (rule (lives-near ?person-1 ?person-2) (and (address ?person-1 (?town . ?rest-1)) (address ?person-2 (?town . ?rest-2)) (not (same ?person-1 ?person-2))))

**Key:** (rule (lives-near ?person-1 ?person-2) (and (address ?person-1 (?town . ?rest-1)) (address ?person-2 (?town . ?rest-2)) (not (same ?person-1 ?person-2)))) The source illustrates rule (lives-near ?person-1.

<details><summary>Brief (verbatim)</summary>

- (rule (lives-near ?person-1 ?person-2) (and (address ?person-1 (?town . ?rest-1)) (address ?person-2 (?town . ?rest-2)) (not (same ?person-1 ?person-2))))

</details>

<details><summary>Full source</summary>

([[rule]] ([[lives-near]] ?person-1 ?person-2)

      ([[and]] ([[address]] ?person-1 (?town . ?rest-1))

           ([[address]] ?person-2 (?town . ?rest-2))

           (not (same ?person-1 ?person-2))))

</details>

```scheme
(rule (lives-near ?person-1 ?person-2)

      (and (address ?person-1 (?town . ?rest-1))

           (address ?person-2 (?town . ?rest-2))

           (not (same ?person-1 ?person-2))))
```

<!-- uri: book://sicp/ch4/sec4.4.2/p44 -->

## 4.4.2 · resulting in a

> [!summary] Takeaway
> resulting in a frame specifying that ?person-2 is bound to (Hacker Alyssa P) and that ?x should be bound to (have the same value as) ?person-1 .

**Key:** resulting in a frame specifying that ?person-2 is bound to (Hacker Alyssa P) and that ?x should be bound to (have the same value as) ?person-1 . Now, relative to this frame, we evaluate the compound query given by the body of the rule.

<details><summary>Brief (verbatim)</summary>

- resulting in a frame specifying that ?person-2 is bound to (Hacker Alyssa P) and that ?x should be bound to (have the same value as) ?person-1 .
- Now, relative to this frame, we evaluate the compound query given by the body of the rule.

</details>

<details><summary>Full source</summary>

resulting in a frame specifying that ?person-2 is bound
to ([[Hacker Alyssa]] P) [[and]] that ?x should be bound to (have
the same value as) ?person-1 .  Now, relative to this frame, we
[[evaluate]] the [[compound]] [[query]] [[given]] by the body of the [[rule]].  [[Successful]]
matches will [[extend]] this frame by providing a binding for ?person-1 , [[and]] [[consequently]] a value for ?x , which we can [[use]] to
instantiate the original [[query]] pattern.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p45 -->

## 4.4.2 · In general, the

> [!summary] Takeaway
> In general, the query evaluator uses the following method to apply a rule when trying to establish a query pattern in a frame that specifies bindings for some of the pattern variables:

**Key:** In general, the query evaluator uses the following method to apply a rule when trying to establish a query pattern in a frame that specifies bindings for some of the pattern variables: The source illustrates in general, the.

<details><summary>Brief (verbatim)</summary>

- In general, the query evaluator uses the following method to apply a rule when trying to establish a query pattern in a frame that specifies bindings for some of the pattern variables:

</details>

<details><summary>Full source</summary>

In general, the [[query]] evaluator uses the following method to [[apply]] a
[[rule]] when trying to establish a [[query]] pattern in a frame that
specifies bindings for some of the pattern variables:

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p46 -->

## 4.4.2 · Unify the query

> [!summary] Takeaway
> Unify the query with the conclusion of the rule to form, if successful, an extension of the original frame.

**Key:** Unify the query with the conclusion of the rule to form, if successful, an extension of the original frame. The source illustrates unify the query.

<details><summary>Brief (verbatim)</summary>

- Unify the query with the conclusion of the rule to form, if successful, an extension of the original frame.

</details>

<details><summary>Full source</summary>

Unify the [[query]] with the conclusion of the [[rule]] to form, if
[[successful]], an extension of the original frame.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p47 -->

## 4.4.2 · Relative to the

> [!summary] Takeaway
> Relative to the extended frame, evaluate the query formed by the body of the rule.

**Key:** Relative to the extended frame, evaluate the query formed by the body of the rule. The source illustrates relative to the.

<details><summary>Brief (verbatim)</summary>

- Relative to the extended frame, evaluate the query formed by the body of the rule.

</details>

<details><summary>Full source</summary>

Relative to the extended frame, [[evaluate]] the [[query]] formed by
the body of the [[rule]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p48 -->

## 4.4.2 · Notice how similar

> [!summary] Takeaway
> Notice how similar this is to the method for applying a procedure in the eval / apply evaluator for Lisp:

**Key:** Notice how similar this is to the method for applying a procedure in the eval / apply evaluator for Lisp: The source illustrates notice how similar.

<details><summary>Brief (verbatim)</summary>

- Notice how similar this is to the method for applying a procedure in the eval / apply evaluator for Lisp:

</details>

<details><summary>Full source</summary>

Notice [[how]] similar this is to the method for [[applying]] a procedure in
the [[eval]] / [[apply]] evaluator for [[Lisp]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p49 -->

## 4.4.2 · Bind the procedure

> [!summary] Takeaway
> Bind the procedure's parameters to its arguments to form a frame that extends the original procedure environment.

**Key:** Bind the procedure's parameters to its arguments to form a frame that extends the original procedure environment. The source illustrates bind the procedure.

<details><summary>Brief (verbatim)</summary>

- Bind the procedure's parameters to its arguments to form a frame that extends the original procedure environment.

</details>

<details><summary>Full source</summary>

Bind the procedure's parameters to [[its]] arguments to form a
frame that extends the original procedure environment.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p50 -->

## 4.4.2 · Relative to the

> [!summary] Takeaway
> Relative to the extended environment, evaluate the expression formed by the body of the procedure.

**Key:** Relative to the extended environment, evaluate the expression formed by the body of the procedure. The source illustrates relative to the.

<details><summary>Brief (verbatim)</summary>

- Relative to the extended environment, evaluate the expression formed by the body of the procedure.

</details>

<details><summary>Full source</summary>

Relative to the extended environment, [[evaluate]] the expression
formed by the body of the procedure.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p51 -->

## 4.4.2 · The similarity between

> [!summary] Takeaway
> The similarity between the two evaluators should come as no surprise.

**Key:** The similarity between the two evaluators should come as no surprise. Just as procedure definitions are the means of abstraction in Lisp, rule definitions are the means of abstraction in the query language.

<details><summary>Brief (verbatim)</summary>

- The similarity between the two evaluators should come as no surprise.
- Just as procedure definitions are the means of abstraction in Lisp, rule definitions are the means of abstraction in the query language.

</details>

<details><summary>Full source</summary>

The similarity between the [[two]] evaluators should come as no surprise.
[[Just]] as procedure [[definitions]] [[are]] the means of abstraction in [[Lisp]],
[[rule]] [[definitions]] [[are]] the means of abstraction in the [[query]] language.
In each case, we unwind the abstraction by creating appropriate
bindings [[and]] evaluating the [[rule]] or procedure body relative to these.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p52 -->

## 4.4.2 · We saw earlier

> [!summary] Takeaway
> We saw earlier in this section how to evaluate simple queries in the absence of rules.

**Key:** We saw earlier in this section how to evaluate simple queries in the absence of rules. Now that we have seen how to apply rules, we can describe how to evaluate simple queries by using both rules and assertions.

<details><summary>Brief (verbatim)</summary>

- We saw earlier in this section how to evaluate simple queries in the absence of rules.
- Now that we have seen how to apply rules, we can describe how to evaluate simple queries by using both rules and assertions.

</details>

<details><summary>Full source</summary>

We saw [[earlier]] in this [[section]] [[how]] to [[evaluate]] simple queries in the
absence of [[rules]].  Now that we have seen [[how]] to [[apply]] [[rules]], we can
[[describe]] [[how]] to [[evaluate]] simple queries by [[using]] [[both]] [[rules]] [[and]]
assertions.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p53 -->

## 4.4.2 · Given the query

> [!summary] Takeaway
> Given the query pattern and a stream of frames, we produce, for each frame in the input stream, two streams:

**Key:** Given the query pattern and a stream of frames, we produce, for each frame in the input stream, two streams: The source illustrates given the query.

<details><summary>Brief (verbatim)</summary>

- Given the query pattern and a stream of frames, we produce, for each frame in the input stream, two streams:

</details>

<details><summary>Full source</summary>

[[Given]] the [[query]] pattern [[and]] a [[stream]] of [[frames]], we [[produce]], for each
frame in the input [[stream]], [[two]] [[streams]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p54 -->

## 4.4.2 · a stream of

> [!summary] Takeaway
> a stream of extended frames obtained by matching the pattern against all assertions in the data base (using the pattern matcher), and

**Key:** a stream of extended frames obtained by matching the pattern against all assertions in the data base (using the pattern matcher), and The source illustrates a stream of.

<details><summary>Brief (verbatim)</summary>

- a stream of extended frames obtained by matching the pattern against all assertions in the data base (using the pattern matcher), and

</details>

<details><summary>Full source</summary>

a [[stream]] of extended [[frames]] obtained by matching the pattern
against all assertions in the [[data]] base ([[using]] the pattern matcher),
[[and]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p55 -->

## 4.4.2 · a stream of

> [!summary] Takeaway
> a stream of extended frames obtained by applying all possible rules (using the unifier).

**Key:** a stream of extended frames obtained by applying all possible rules (using the unifier). 73

<details><summary>Brief (verbatim)</summary>

- a stream of extended frames obtained by applying all possible rules (using the unifier).
- 73

</details>

<details><summary>Full source</summary>

a [[stream]] of extended [[frames]] obtained by [[applying]] all
possible [[rules]] ([[using]] the unifier). 73

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p56 -->

## 4.4.2 · Appending these two

> [!summary] Takeaway
> Appending these two streams produces a stream that consists of all the ways that the given pattern can be satisfied consistent with the original frame.

**Key:** Appending these two streams produces a stream that consists of all the ways that the given pattern can be satisfied consistent with the original frame. These streams (one for each frame in the input stream) are now all combined to form one large stream, which therefore consists of all the ways that any of the frames in the original input stream can be extended to produce a match with the given pattern.

<details><summary>Brief (verbatim)</summary>

- Appending these two streams produces a stream that consists of all the ways that the given pattern can be satisfied consistent with the original frame.
- These streams (one for each frame in the input stream) are now all combined to form one large stream, which therefore consists of all the ways that any of the frames in the original input stream can be extended to produce a match with the given pattern.

</details>

<details><summary>Full source</summary>

Appending these [[two]] [[streams]] produces a [[stream]] that consists of all the
ways that the [[given]] pattern can be satisfied consistent with the
original frame.  These [[streams]] ([[one]] for each frame in the input
[[stream]]) [[are]] now all combined to form [[one]] large [[stream]], which [[therefore]]
consists of all the ways that [[any]] of the [[frames]] in the original input
[[stream]] can be extended to [[produce]] a match with the [[given]] pattern.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p57 -->

## 4.4.2 · Despite the complexity

> [!summary] Takeaway
> Despite the complexity of the underlying matching operations, the system is organized much like an evaluator for any language.

**Key:** Despite the complexity of the underlying matching operations, the system is organized much like an evaluator for any language. The procedure that coordinates the matching operations is called qeval , and it plays a role analogous to that of the eval procedure for Lisp.

<details><summary>Brief (verbatim)</summary>

- Despite the complexity of the underlying matching operations, the system is organized much like an evaluator for any language.
- The procedure that coordinates the matching operations is called qeval , and it plays a role analogous to that of the eval procedure for Lisp.

</details>

<details><summary>Full source</summary>

[[Despite]] the complexity of the underlying matching operations, the
system is organized much [[like]] an evaluator for [[any]] language.  The
procedure that coordinates the matching operations is called qeval , [[and]] it plays a role analogous to that of the [[eval]] procedure for [[Lisp]]. Qeval takes as inputs a [[query]] [[and]] a [[stream]]
of [[frames]].  [[Its]] output is a [[stream]] of [[frames]], corresponding to
[[successful]] matches to the [[query]] pattern, that [[extend]] some frame in the
input [[stream]], as indicated in [[figure]] 4.4 .  [[Like]] [[eval]] , qeval classifies the different types of expressions
(queries) [[and]] dispatches to an appropriate procedure for each.  There
is a procedure for each special form ( [[and]] , or , not ,
[[and]] [[lisp-value]] ) [[and]] [[one]] for simple queries.

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p58 -->

## 4.4.2 · The driver loop

> [!summary] Takeaway
> The driver loop, which is analogous to the driver-loop procedure for the other evaluators in this chapter, reads queries from the terminal.

**Key:** The driver loop, which is analogous to the driver-loop procedure for the other evaluators in this chapter, reads queries from the terminal. For each query, it calls qeval with the query and a stream that consists of a single empty frame.

<details><summary>Brief (verbatim)</summary>

- The driver loop, which is analogous to the driver-loop procedure for the other evaluators in this chapter, reads queries from the terminal.
- For each query, it calls qeval with the query and a stream that consists of a single empty frame.

</details>

<details><summary>Full source</summary>

The driver loop, which is analogous to the [[driver-loop]] procedure
for the other evaluators in this chapter, reads queries from the
terminal.  For each [[query]], it [[calls]] qeval with the [[query]] [[and]] a
[[stream]] that consists of a single [[empty]] frame.  This will [[produce]] the
[[stream]] of all possible matches (all possible extensions to the [[empty]]
frame).  For each frame in the resulting [[stream]], it instantiates the
original [[query]] [[using]] the values of the variables found in the frame.
This [[stream]] of instantiated queries is then printed. 74

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p59 -->

## 4.4.2 · The driver also

> [!summary] Takeaway
> The driver also checks for the special command assert! , which signals that the input is not a query but rather an assertion or rule to be added to the data base.

**Key:** The driver also checks for the special command assert! , which signals that the input is not a query but rather an assertion or rule to be added to the data base. For instance,

<details><summary>Brief (verbatim)</summary>

- The driver also checks for the special command assert! , which signals that the input is not a query but rather an assertion or rule to be added to the data base.
- For instance,

</details>

<details><summary>Full source</summary>

The driver also checks for the special command assert! , which
signals that the input is not a [[query]] [[but]] [[rather]] an assertion or [[rule]]
to be added to the [[data]] base.  For instance,

</details>

<!-- uri: book://sicp/ch4/sec4.4.2/p60 -->

## 4.4.2 · assert! (job (Bitdiddle

> [!summary] Takeaway
> (assert! (job (Bitdiddle Ben) (computer wizard))) (assert! (rule (wheel ?person) (and (supervisor ?middle-manager ?person) (supervisor ?x ?middle-manager))))

**Key:** (assert! (job (Bitdiddle Ben) (computer wizard))) (assert! (rule (wheel ?person) (and (supervisor ?middle-manager ?person) (supervisor ?x ?middle-manager)))) The source illustrates assert! (job (bitdiddle.

<details><summary>Brief (verbatim)</summary>

- (assert! (job (Bitdiddle Ben) (computer wizard))) (assert! (rule (wheel ?person) (and (supervisor ?middle-manager ?person) (supervisor ?x ?middle-manager))))

</details>

<details><summary>Full source</summary>

(assert! (job ([[Bitdiddle Ben]]) ([[computer]] wizard)))

(assert! ([[rule]] (wheel ?person)

               ([[and]] (supervisor ?[[middle-manager]] ?person)

                    (supervisor ?x ?[[middle-manager]]))))

</details>

```scheme
(assert! (job (Bitdiddle Ben) (computer wizard)))

(assert! (rule (wheel ?person)

               (and (supervisor ?middle-manager ?person)

                    (supervisor ?x ?middle-manager))))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p1 -->

## 4.4.3 · The means of

> [!summary] Takeaway
> The means of combination used in the query language may at first seem identical to the operations and , or , and not of mathematical logic, and the application of query-language rules is in fact accomplished through a legitimate method of inference.

**Key:** The means of combination used in the query language may at first seem identical to the operations and , or , and not of mathematical logic, and the application of query-language rules is in fact accomplished through a legitimate method of inference. 75 This identification of the query language with mathematical logic is not really valid, though, because the query language provides a control structure that interprets the logical statements procedurally.

<details><summary>Brief (verbatim)</summary>

- The means of combination used in the query language may at first seem identical to the operations and , or , and not of mathematical logic, and the application of query-language rules is in fact accomplished through a legitimate method of inference.
- 75 This identification of the query language with mathematical logic is not really valid, though, because the query language provides a control structure that interprets the logical statements procedurally.

</details>

<details><summary>Full source</summary>

The means of combination used in the [[query]] language may at first seem
identical to the operations [[and]] , or , [[and]] not of
mathematical [[logic]], [[and]] the [[application]] of [[query]]-language [[rules]] is in
fact accomplished through a legitimate method of inference. 75 This identification of the [[query]] language with mathematical
[[logic]] is not really valid, though, because the [[query]] language provides
a control structure that interprets the logical statements
procedurally.  We can [[often]] take advantage of this control structure.
For example, to [[find]] all of the supervisors of programmers we could
[[formulate]] a [[query]] in [[either]] of [[two]] logically equivalent forms:

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p2 -->

## 4.4.3 · and (job ?x

> [!summary] Takeaway
> (and (job ?x (computer programmer)) (supervisor ?x ?y))

**Key:** (and (job ?x (computer programmer)) (supervisor ?x ?y)) The source illustrates and (job ?x.

<details><summary>Brief (verbatim)</summary>

- (and (job ?x (computer programmer)) (supervisor ?x ?y))

</details>

<details><summary>Full source</summary>

([[and]] (job ?x ([[computer]] programmer))

     (supervisor ?x ?y))

</details>

```scheme
(and (job ?x (computer programmer))

     (supervisor ?x ?y))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p3 -->

## 4.4.3 · or

> [!summary] Takeaway
> or

**Key:** or The source illustrates or.

<details><summary>Brief (verbatim)</summary>

- or

</details>

<details><summary>Full source</summary>

or

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p4 -->

## 4.4.3 · and (supervisor ?x

> [!summary] Takeaway
> (and (supervisor ?x ?y) (job ?x (computer programmer)))

**Key:** (and (supervisor ?x ?y) (job ?x (computer programmer))) The source illustrates and (supervisor ?x.

<details><summary>Brief (verbatim)</summary>

- (and (supervisor ?x ?y) (job ?x (computer programmer)))

</details>

<details><summary>Full source</summary>

([[and]] (supervisor ?x ?y)

     (job ?x ([[computer]] programmer)))

</details>

```scheme
(and (supervisor ?x ?y)

     (job ?x (computer programmer)))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p5 -->

## 4.4.3 · If a company

> [!summary] Takeaway
> If a company has many more supervisors than programmers (the usual case), it is better to use the first form rather than the second because the data base must be scanned for each intermediate result (frame) produced by the first clause of the and .

**Key:** If a company has many more supervisors than programmers (the usual case), it is better to use the first form rather than the second because the data base must be scanned for each intermediate result (frame) produced by the first clause of the and . The source illustrates if a company.

<details><summary>Brief (verbatim)</summary>

- If a company has many more supervisors than programmers (the usual case), it is better to use the first form rather than the second because the data base must be scanned for each intermediate result (frame) produced by the first clause of the and .

</details>

<details><summary>Full source</summary>

If a company has many more supervisors than programmers (the usual
case), it is [[better]] to [[use]] the first form [[rather]] than the second
because the [[data]] base must be scanned for each intermediate result
(frame) produced by the first clause of the [[and]] .

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p6 -->

## 4.4.3 · The aim of

> [!summary] Takeaway
> The aim of logic programming is to provide the programmer with techniques for decomposing a computational problem into two separate problems: “what” is to be computed, and “how” this should be computed.

**Key:** The aim of logic programming is to provide the programmer with techniques for decomposing a computational problem into two separate problems: “what” is to be computed, and “how” this should be computed. This is accomplished by selecting a subset of the statements of mathematical logic that is powerful enough to be able to describe anything one might want to compute, yet weak enough to have a controllable procedural interpretation.

<details><summary>Brief (verbatim)</summary>

- The aim of logic programming is to provide the programmer with techniques for decomposing a computational problem into two separate problems: “what” is to be computed, and “how” this should be computed.
- This is accomplished by selecting a subset of the statements of mathematical logic that is powerful enough to be able to describe anything one might want to compute, yet weak enough to have a controllable procedural interpretation.

</details>

<details><summary>Full source</summary>

The aim of [[logic]] programming is to provide the programmer with
techniques for decomposing a [[computational]] problem into [[two]] separate
problems: “what” is to be computed, [[and]] “[[how]]” this should be
computed.  This is accomplished by selecting a subset of the
statements of mathematical [[logic]] that is powerful enough to be able to
[[describe]] anything [[one]] might want to [[compute]], [[yet]] weak enough to have a
controllable procedural interpretation.  The intention [[here]] is that,
on the [[one]] hand, a program specified in a [[logic]] programming language
should be an [[effective]] program that can be carried out by a [[computer]].
Control (“[[how]]” to [[compute]]) is effected by [[using]] the order of
[[evaluation]] of the language.  We should be able to arrange the order of
clauses [[and]] the order of subgoals [[within]] each clause so that the
[[computation]] is done in an order deemed to be [[effective]] [[and]] efficient.
At the same time, we should be able to view the result of the
[[computation]] (“what” to [[compute]]) as a simple consequence of the laws
of [[logic]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p7 -->

## 4.4.3 · Our query language

> [!summary] Takeaway
> Our query language can be regarded as just such a procedurally interpretable subset of mathematical logic.

**Key:** Our query language can be regarded as just such a procedurally interpretable subset of mathematical logic. An assertion represents a simple fact (an atomic proposition).

<details><summary>Brief (verbatim)</summary>

- Our query language can be regarded as just such a procedurally interpretable subset of mathematical logic.
- An assertion represents a simple fact (an atomic proposition).

</details>

<details><summary>Full source</summary>

[[Our]] [[query]] language can be regarded as [[just]] such a procedurally
interpretable subset of mathematical [[logic]].  An assertion represents a
simple fact (an atomic proposition).  A [[rule]] represents the
implication that the [[rule]] conclusion holds for those cases where the
[[rule]] body holds.  A [[rule]] has a natural procedural interpretation: To
establish the conclusion of the [[rule]], establish the body of the [[rule]].
[[Rules]], [[therefore]], specify computations.  However, because [[rules]] can
also be regarded as statements of mathematical [[logic]], we can justify
[[any]] “inference” accomplished by a [[logic]] program by asserting that
the same result could be obtained by working entirely [[within]]
mathematical [[logic]]. 76

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p8 -->

## 4.4.3 · A consequence of

> [!summary] Takeaway
> A consequence of the procedural interpretation of logic programs is that it is possible to construct hopelessly inefficient programs for solving certain problems.

**Key:** A consequence of the procedural interpretation of logic programs is that it is possible to construct hopelessly inefficient programs for solving certain problems. An extreme case of inefficiency occurs when the system falls into infinite loops in making deductions.

<details><summary>Brief (verbatim)</summary>

- A consequence of the procedural interpretation of logic programs is that it is possible to construct hopelessly inefficient programs for solving certain problems.
- An extreme case of inefficiency occurs when the system falls into infinite loops in making deductions.

</details>

<details><summary>Full source</summary>

A consequence of the procedural interpretation of [[logic]] [[programs]] is
that it is possible to construct hopelessly inefficient [[programs]] for
solving certain problems.  An extreme case of inefficiency occurs when
the system falls into infinite loops in making deductions.  As a
simple example, [[suppose]] we [[are]] setting up a [[data]] base of famous
marriages, including

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p9 -->

## 4.4.3 · assert! (married Minnie

> [!summary] Takeaway
> (assert! (married Minnie Mickey))

**Key:** (assert! (married Minnie Mickey)) The source illustrates assert! (married minnie.

<details><summary>Brief (verbatim)</summary>

- (assert! (married Minnie Mickey))

</details>

<details><summary>Full source</summary>

(assert! (married Minnie Mickey))

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p10 -->

## 4.4.3 · If we now

> [!summary] Takeaway
> If we now ask

**Key:** If we now ask The source illustrates if we now.

<details><summary>Brief (verbatim)</summary>

- If we now ask

</details>

<details><summary>Full source</summary>

If we now ask

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p11 -->

## 4.4.3 · married Mickey ?who

> [!summary] Takeaway
> (married Mickey ?who)

**Key:** (married Mickey ?who) The source illustrates married mickey ?who.

<details><summary>Brief (verbatim)</summary>

- (married Mickey ?who)

</details>

<details><summary>Full source</summary>

(married Mickey ?who)

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p12 -->

## 4.4.3 · we will get

> [!summary] Takeaway
> we will get no response, because the system doesn't know that if A is married to B , then B is married to A .

**Key:** we will get no response, because the system doesn't know that if A is married to B , then B is married to A . So we assert the rule

<details><summary>Brief (verbatim)</summary>

- we will get no response, because the system doesn't know that if A is married to B , then B is married to A .
- So we assert the rule

</details>

<details><summary>Full source</summary>

we will [[get]] no response, because the system doesn't know that if A is married to B , then B is married to A .  So we assert the [[rule]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p13 -->

## 4.4.3 · assert! (rule (married

> [!summary] Takeaway
> (assert! (rule (married ?x ?y) (married ?y ?x)))

**Key:** (assert! (rule (married ?x ?y) (married ?y ?x))) The source illustrates assert! (rule (married.

<details><summary>Brief (verbatim)</summary>

- (assert! (rule (married ?x ?y) (married ?y ?x)))

</details>

<details><summary>Full source</summary>

(assert! ([[rule]] (married ?x ?y)

               (married ?y ?x)))

</details>

```scheme
(assert! (rule (married ?x ?y)

               (married ?y ?x)))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p14 -->

## 4.4.3 · and again query

> [!summary] Takeaway
> and again query

**Key:** and again query The source illustrates and again query.

<details><summary>Brief (verbatim)</summary>

- and again query

</details>

<details><summary>Full source</summary>

[[and]] [[again]] [[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p15 -->

## 4.4.3 · married Mickey ?who

> [!summary] Takeaway
> (married Mickey ?who)

**Key:** (married Mickey ?who) The source illustrates married mickey ?who.

<details><summary>Brief (verbatim)</summary>

- (married Mickey ?who)

</details>

<details><summary>Full source</summary>

(married Mickey ?who)

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p16 -->

## 4.4.3 · Unfortunately, this will

> [!summary] Takeaway
> Unfortunately, this will drive the system into an infinite loop, as follows:

**Key:** Unfortunately, this will drive the system into an infinite loop, as follows: The source illustrates unfortunately, this will.

<details><summary>Brief (verbatim)</summary>

- Unfortunately, this will drive the system into an infinite loop, as follows:

</details>

<details><summary>Full source</summary>

[[Unfortunately]], this will drive the system into an infinite loop, as
follows:

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p17 -->

## 4.4.3 · The system finds

> [!summary] Takeaway
> The system finds that the married rule is applicable; that is, the rule conclusion (married ?x ?y) successfully unifies with the query pattern (married Mickey ?who) to produce a frame in which ?x is bound to Mickey and ?y is bound to ?who .

**Key:** The system finds that the married rule is applicable; that is, the rule conclusion (married ?x ?y) successfully unifies with the query pattern (married Mickey ?who) to produce a frame in which ?x is bound to Mickey and ?y is bound to ?who . So the interpreter proceeds to evaluate the rule body (married ?y ?x) in this frame – in effect, to process the query (married ?who Mickey) .

<details><summary>Brief (verbatim)</summary>

- The system finds that the married rule is applicable; that is, the rule conclusion (married ?x ?y) successfully unifies with the query pattern (married Mickey ?who) to produce a frame in which ?x is bound to Mickey and ?y is bound to ?who .
- So the interpreter proceeds to evaluate the rule body (married ?y ?x) in this frame – in effect, to process the query (married ?who Mickey) .

</details>

<details><summary>Full source</summary>

The system finds that the married [[rule]] is applicable;
that is, the [[rule]] conclusion (married ?x ?y) successfully
unifies with the [[query]] pattern (married Mickey ?who) to [[produce]]
a frame in which ?x is bound to Mickey [[and]] ?y is
bound to ?who .  So the interpreter proceeds to [[evaluate]] the [[rule]]
body (married ?y ?x) in this frame – in effect, to process the
[[query]] (married ?who Mickey) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p18 -->

## 4.4.3 · One answer appears

> [!summary] Takeaway
> One answer appears directly as an assertion in the data base: (married Minnie Mickey) .

**Key:** One answer appears directly as an assertion in the data base: (married Minnie Mickey) . The source illustrates one answer appears.

<details><summary>Brief (verbatim)</summary>

- One answer appears directly as an assertion in the data base: (married Minnie Mickey) .

</details>

<details><summary>Full source</summary>

[[One]] answer appears directly as an assertion in the [[data]]
base: (married [[Minnie Mickey]]) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p19 -->

## 4.4.3 · The married rule

> [!summary] Takeaway
> The married rule is also applicable, so the interpreter again evaluates the rule body, which this time is equivalent to (married Mickey ?who) .

**Key:** The married rule is also applicable, so the interpreter again evaluates the rule body, which this time is equivalent to (married Mickey ?who) . The source illustrates the married rule.

<details><summary>Brief (verbatim)</summary>

- The married rule is also applicable, so the interpreter again evaluates the rule body, which this time is equivalent to (married Mickey ?who) .

</details>

<details><summary>Full source</summary>

The married [[rule]] is also applicable, so the
interpreter [[again]] evaluates the [[rule]] body, which this time is
equivalent to (married Mickey ?who) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p20 -->

## 4.4.3 · The system is

> [!summary] Takeaway
> The system is now in an infinite loop.

**Key:** The system is now in an infinite loop. Indeed, whether the system will find the simple answer (married Minnie Mickey) before it goes into the loop depends on implementation details concerning the order in which the system checks the items in the data base.

<details><summary>Brief (verbatim)</summary>

- The system is now in an infinite loop.
- Indeed, whether the system will find the simple answer (married Minnie Mickey) before it goes into the loop depends on implementation details concerning the order in which the system checks the items in the data base.

</details>

<details><summary>Full source</summary>

The system is now in an infinite loop.  [[Indeed]], whether the system
will [[find]] the simple answer (married [[Minnie Mickey]]) [[before]] it
goes into the loop depends on implementation details concerning the
order in which the system checks the items in the [[data]] base.  This is
a very simple example of the kinds of loops that can occur.
[[Collections]] of interrelated [[rules]] can lead to loops that [[are]] much
harder to anticipate, [[and]] the appearance of a loop can depend on the order
of clauses in an [[and]] ([[see]] exercise 4.64 )
or on [[low-level]] details concerning the order in which the system
[[processes]] queries. 77

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p21 -->

## 4.4.3 · Another quirk in

> [!summary] Takeaway
> Another quirk in the query system concerns not .

**Key:** Another quirk in the query system concerns not . Given the data base of section 4.4.1 , consider the following two queries:

<details><summary>Brief (verbatim)</summary>

- Another quirk in the query system concerns not .
- Given the data base of section 4.4.1 , consider the following two queries:

</details>

<details><summary>Full source</summary>

[[Another]] quirk in the [[query]] system concerns not .  [[Given]] the [[data]]
base of [[section]] 4.4.1 , consider the
following [[two]] queries:

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p22 -->

## 4.4.3 · and (supervisor ?x

> [!summary] Takeaway
> (and (supervisor ?x ?y) (not (job ?x (computer programmer)))) (and (not (job ?x (computer programmer))) (supervisor ?x ?y))

**Key:** (and (supervisor ?x ?y) (not (job ?x (computer programmer)))) (and (not (job ?x (computer programmer))) (supervisor ?x ?y)) The source illustrates and (supervisor ?x.

<details><summary>Brief (verbatim)</summary>

- (and (supervisor ?x ?y) (not (job ?x (computer programmer)))) (and (not (job ?x (computer programmer))) (supervisor ?x ?y))

</details>

<details><summary>Full source</summary>

([[and]] (supervisor ?x ?y)

     (not (job ?x ([[computer]] programmer))))

([[and]] (not (job ?x ([[computer]] programmer)))

     (supervisor ?x ?y))

</details>

```scheme
(and (supervisor ?x ?y)

     (not (job ?x (computer programmer))))

(and (not (job ?x (computer programmer)))

     (supervisor ?x ?y))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p23 -->

## 4.4.3 · These two queries

> [!summary] Takeaway
> These two queries do not produce the same result.

**Key:** These two queries do not produce the same result. The first query begins by finding all entries in the data base that match (supervisor ?x ?y) , and then filters the resulting frames by removing the ones in which the value of ?x satisfies (job ?x (computer programmer)) .

<details><summary>Brief (verbatim)</summary>

- These two queries do not produce the same result.
- The first query begins by finding all entries in the data base that match (supervisor ?x ?y) , and then filters the resulting frames by removing the ones in which the value of ?x satisfies (job ?x (computer programmer)) .

</details>

<details><summary>Full source</summary>

These [[two]] queries do not [[produce]] the same result.  The first [[query]]
begins by finding all entries in the [[data]] base that match (supervisor ?x ?y) , [[and]] then filters the resulting [[frames]] by removing
the ones in which the value of ?x satisfies (job ?x
([[computer]] programmer)) .  The second [[query]] begins by filtering the
incoming [[frames]] to remove those that can satisfy (job ?x
([[computer]] programmer)) .  [[Since]] the only incoming frame is [[empty]], it
checks the [[data]] base to [[see]] if there [[are]] [[any]] patterns that satisfy (job ?x ([[computer]] programmer)) .  [[Since]] there [[generally]] [[are]]
entries of this form, the not clause filters out the [[empty]] frame
[[and]] returns an [[empty]] [[stream]] of [[frames]].  [[Consequently]], the entire
[[compound]] [[query]] returns an [[empty]] [[stream]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p24 -->

## 4.4.3 · The trouble is

> [!summary] Takeaway
> The trouble is that our implementation of not really is meant to serve as a filter on values for the variables.

**Key:** The trouble is that our implementation of not really is meant to serve as a filter on values for the variables. If a not clause is processed with a frame in which some of the variables remain unbound (as does ?x in the example above), the system will produce unexpected results.

<details><summary>Brief (verbatim)</summary>

- The trouble is that our implementation of not really is meant to serve as a filter on values for the variables.
- If a not clause is processed with a frame in which some of the variables remain unbound (as does ?x in the example above), the system will produce unexpected results.

</details>

<details><summary>Full source</summary>

The trouble is that [[our]] implementation of not really is meant to
serve as a filter on values for the variables.  If a not clause
is processed with a frame in which some of the variables remain
unbound (as [[does]] ?x in the example above), the system will
[[produce]] unexpected results. Similar problems occur with the [[use]] of [[lisp-value]] – the [[Lisp]] predicate can't work if some of [[its]]
arguments [[are]] unbound.  [[See]] exercise 4.77 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p25 -->

## 4.4.3 · There is also

> [!summary] Takeaway
> There is also a much more serious way in which the not of the query language differs from the not of mathematical logic.

**Key:** There is also a much more serious way in which the not of the query language differs from the not of mathematical logic. In logic, we interpret the statement “not P ” to mean that P is not true.

<details><summary>Brief (verbatim)</summary>

- There is also a much more serious way in which the not of the query language differs from the not of mathematical logic.
- In logic, we interpret the statement “not P ” to mean that P is not true.

</details>

<details><summary>Full source</summary>

There is also a much more serious way in which the not of the
[[query]] language differs from the not of mathematical [[logic]].  In
[[logic]], we interpret the statement “not P ” to mean that P is not
true.  In the [[query]] system, however, “not P ” means that P is not
deducible from the knowledge in the [[data]] base.  For example, [[given]] the
personnel [[data]] base of [[section]] 4.4.1 , the
system would happily deduce all sorts of not statements, such as
that [[Ben Bitdiddle]] is not a baseball fan, that it is not raining
outside, [[and]] that 2 + 2 is not 4. 78 In other words, the not of [[logic]] programming languages reflects the [[so-called]] closed
world assumption that all relevant information has been included in
the [[data]] base. 79

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p26 -->

## 4.4.3 · Exercise 4.64

> [!summary] Takeaway
> Exercise 4.64.

**Key:** Exercise 4.64. Louis Reasoner mistakenly deletes the outranked-by rule (section 4.4.1 ) from the data base.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.64.
- Louis Reasoner mistakenly deletes the outranked-by rule (section 4.4.1 ) from the data base.

</details>

<details><summary>Full source</summary>

Exercise 4.64. [[Louis Reasoner]] mistakenly deletes the [[outranked-by]] [[rule]]
([[section]] 4.4.1 ) from the [[data]] base.  When
he realizes this, he quickly reinstalls it.  [[Unfortunately]], he makes a
slight [[change]] in the [[rule]], [[and]] types it in as

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p27 -->

## 4.4.3 · rule (outranked-by ?staff-person

> [!summary] Takeaway
> (rule (outranked-by ?staff-person ?boss) (or (supervisor ?staff-person ?boss) (and (outranked-by ?middle-manager ?boss) (supervisor ?staff-person ?middle-manager))))

**Key:** (rule (outranked-by ?staff-person ?boss) (or (supervisor ?staff-person ?boss) (and (outranked-by ?middle-manager ?boss) (supervisor ?staff-person ?middle-manager)))) The source illustrates rule (outranked-by ?staff-person.

<details><summary>Brief (verbatim)</summary>

- (rule (outranked-by ?staff-person ?boss) (or (supervisor ?staff-person ?boss) (and (outranked-by ?middle-manager ?boss) (supervisor ?staff-person ?middle-manager))))

</details>

<details><summary>Full source</summary>

([[rule]] ([[outranked-by]] ?staff-person ?boss)

      (or (supervisor ?staff-person ?boss)

          ([[and]] ([[outranked-by]] ?[[middle-manager]] ?boss)

               (supervisor ?staff-person ?[[middle-manager]]))))

</details>

```scheme
(rule (outranked-by ?staff-person ?boss)

      (or (supervisor ?staff-person ?boss)

          (and (outranked-by ?middle-manager ?boss)

               (supervisor ?staff-person ?middle-manager))))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p28 -->

## 4.4.3 · Just after Louis

> [!summary] Takeaway
> Just after Louis types this information into the system, DeWitt Aull comes by to find out who outranks Ben Bitdiddle.

**Key:** Just after Louis types this information into the system, DeWitt Aull comes by to find out who outranks Ben Bitdiddle. He issues the query

<details><summary>Brief (verbatim)</summary>

- Just after Louis types this information into the system, DeWitt Aull comes by to find out who outranks Ben Bitdiddle.
- He issues the query

</details>

<details><summary>Full source</summary>

[[Just]] after [[Louis]] types this information into the system, DeWitt
Aull comes by to [[find]] out who outranks [[Ben Bitdiddle]]. He issues
the [[query]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p29 -->

## 4.4.3 · outranked-by (Bitdiddle Ben

> [!summary] Takeaway
> (outranked-by (Bitdiddle Ben) ?who)

**Key:** (outranked-by (Bitdiddle Ben) ?who) The source illustrates outranked-by (bitdiddle ben.

<details><summary>Brief (verbatim)</summary>

- (outranked-by (Bitdiddle Ben) ?who)

</details>

<details><summary>Full source</summary>

([[outranked-by]] (Bitdiddle [[Ben]]) ?who)

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p30 -->

## 4.4.3 · After answering, the

> [!summary] Takeaway
> After answering, the system goes into an infinite loop.

**Key:** After answering, the system goes into an infinite loop. Explain why.

<details><summary>Brief (verbatim)</summary>

- After answering, the system goes into an infinite loop.
- Explain why.

</details>

<details><summary>Full source</summary>

After answering, the system goes into an infinite loop.  [[Explain]] [[why]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p31 -->

## 4.4.3 · Exercise 4.65

> [!summary] Takeaway
> Exercise 4.65.

**Key:** Exercise 4.65. Cy D.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.65.
- Cy D.

</details>

<details><summary>Full source</summary>

Exercise 4.65. Cy D. Fect, looking forward to the day when he will rise in the
organization, gives a [[query]] to [[find]] all the wheels
([[using]] the wheel [[rule]] of [[section]] 4.4.1 ):

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p32 -->

## 4.4.3 · wheel ?who

> [!summary] Takeaway
> (wheel ?who)

**Key:** (wheel ?who) The source illustrates wheel ?who.

<details><summary>Brief (verbatim)</summary>

- (wheel ?who)

</details>

<details><summary>Full source</summary>

(wheel ?who)

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p33 -->

## 4.4.3 · To his surprise

> [!summary] Takeaway
> To his surprise, the system responds

**Key:** To his surprise, the system responds The source illustrates to his surprise.

<details><summary>Brief (verbatim)</summary>

- To his surprise, the system responds

</details>

<details><summary>Full source</summary>

To [[his]] surprise, the system responds

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p34 -->

## 4.4.3 · Query results: (wheel

> [!summary] Takeaway
> ;;; Query results: (wheel (Warbucks Oliver)) (wheel (Bitdiddle Ben)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver))

**Key:** ;;; Query results: (wheel (Warbucks Oliver)) (wheel (Bitdiddle Ben)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver)) The source illustrates query results: (wheel.

<details><summary>Brief (verbatim)</summary>

- ;;; Query results: (wheel (Warbucks Oliver)) (wheel (Bitdiddle Ben)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver))

</details>

<details><summary>Full source</summary>

;;; [[Query]] results: (wheel (Warbucks Oliver)) (wheel (Bitdiddle [[Ben]])) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver)) (wheel (Warbucks Oliver))

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p35 -->

## 4.4.3 · Why is Oliver

> [!summary] Takeaway
> Why is Oliver Warbucks listed four times?

**Key:** Why is Oliver Warbucks listed four times? The source illustrates why is oliver.

<details><summary>Brief (verbatim)</summary>

- Why is Oliver Warbucks listed four times?

</details>

<details><summary>Full source</summary>

[[Why]] is [[Oliver Warbucks]] listed four times?

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p36 -->

## 4.4.3 · Exercise 4.66

> [!summary] Takeaway
> Exercise 4.66.

**Key:** Exercise 4.66. Ben has been generalizing the query system to provide statistics about the company.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.66.
- Ben has been generalizing the query system to provide statistics about the company.

</details>

<details><summary>Full source</summary>

Exercise 4.66. [[Ben]] has been [[generalizing]] the [[query]] system to provide statistics
about the company.  For example, to [[find]] the total salaries of all the
[[computer]] programmers [[one]] will be able to say

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p37 -->

## 4.4.3 · sum ?amount (and

> [!summary] Takeaway
> (sum ?amount (and (job ?x (computer programmer)) (salary ?x ?amount)))

**Key:** (sum ?amount (and (job ?x (computer programmer)) (salary ?x ?amount))) The source illustrates sum ?amount (and.

<details><summary>Brief (verbatim)</summary>

- (sum ?amount (and (job ?x (computer programmer)) (salary ?x ?amount)))

</details>

<details><summary>Full source</summary>

(sum ?[[amount]]

     ([[and]] (job ?x ([[computer]] programmer))

          (salary ?x ?[[amount]])))

</details>

```scheme
(sum ?amount

     (and (job ?x (computer programmer))

          (salary ?x ?amount)))
```

<!-- uri: book://sicp/ch4/sec4.4.3/p38 -->

## 4.4.3 · In general, Ben

> [!summary] Takeaway
> In general, Ben's new system allows expressions of the form

**Key:** In general, Ben's new system allows expressions of the form The source illustrates in general, ben.

<details><summary>Brief (verbatim)</summary>

- In general, Ben's new system allows expressions of the form

</details>

<details><summary>Full source</summary>

In general, [[Ben]]'s new system allows expressions of the form

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p39 -->

## 4.4.3 · accumulation-function <variable> <query

> [!summary] Takeaway
> (accumulation-function <variable> <query pattern>)

**Key:** (accumulation-function <variable> <query pattern>) The source illustrates accumulation-function <variable> <query.

<details><summary>Brief (verbatim)</summary>

- (accumulation-function <variable> <query pattern>)

</details>

<details><summary>Full source</summary>

([[accumulation-function]] <variable>

                       <[[query]] pattern>)

</details>

```scheme
(accumulation-function <variable>

                       <query pattern>)
```

<!-- uri: book://sicp/ch4/sec4.4.3/p40 -->

## 4.4.3 · where accumulation-function can

> [!summary] Takeaway
> where accumulation-function can be things like sum , average , or maximum .

**Key:** where accumulation-function can be things like sum , average , or maximum . Ben reasons that it should be a cinch to implement this.

<details><summary>Brief (verbatim)</summary>

- where accumulation-function can be things like sum , average , or maximum .
- Ben reasons that it should be a cinch to implement this.

</details>

<details><summary>Full source</summary>

where [[accumulation-function]] can be things [[like]] sum , [[average]] , or maximum .  [[Ben]] reasons that it should be a
cinch to [[implement]] this.  He will simply feed the [[query]] pattern to qeval .  This will [[produce]] a [[stream]] of [[frames]].  He will then pass
this [[stream]] through a mapping function that extracts the value of the
designated variable from each frame in the [[stream]] [[and]] feed the
resulting [[stream]] of values to the accumulation function.  [[Just]] as [[Ben]]
completes the implementation [[and]] is about to [[try]] it out, Cy walks by,
still puzzling over the wheel [[query]] result in
exercise 4.65 .  When Cy shows [[Ben]] the system's
response, [[Ben]] groans, “Oh, no, my simple accumulation [[scheme]] won't
work!”

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p41 -->

## 4.4.3 · What has Ben

> [!summary] Takeaway
> What has Ben just realized?

**Key:** What has Ben just realized? Outline a method he can use to salvage the situation.

<details><summary>Brief (verbatim)</summary>

- What has Ben just realized?
- Outline a method he can use to salvage the situation.

</details>

<details><summary>Full source</summary>

What has [[Ben]] [[just]] realized?  [[Outline]] a method he can [[use]] to
salvage the situation.

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p42 -->

## 4.4.3 · Exercise 4.67

> [!summary] Takeaway
> Exercise 4.67.

**Key:** Exercise 4.67. Devise a way to install a loop detector in the query system so as to avoid the kinds of simple loops illustrated in the text and in exercise 4.64 .

<details><summary>Brief (verbatim)</summary>

- Exercise 4.67.
- Devise a way to install a loop detector in the query system so as to avoid the kinds of simple loops illustrated in the text and in exercise 4.64 .

</details>

<details><summary>Full source</summary>

Exercise 4.67. [[Devise]] a way to [[install]] a loop detector in the [[query]] system so as to
avoid the kinds of simple loops illustrated in the text [[and]] in
exercise 4.64 .  The general idea is that the
system should maintain some sort of [[history]] of [[its]] current chain of
deductions [[and]] should not [[begin]] processing a [[query]] that it is [[already]]
working on.  [[Describe]] what kind of information (patterns [[and]] [[frames]])
is included in this [[history]], [[and]] [[how]] the [[check]] should be made.  (After
[[you]] study the details of the [[query]]-system implementation in
[[section]] 4.4.4 , [[you]] may want to
[[modify]] the system to include [[your]] loop detector.)

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p43 -->

## 4.4.3 · Exercise 4.68

> [!summary] Takeaway
> Exercise 4.68.

**Key:** Exercise 4.68. Define rules to implement the reverse operation of exercise 2.18 , which returns a list containing the same elements as a given list in reverse order.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.68.
- Define rules to implement the reverse operation of exercise 2.18 , which returns a list containing the same elements as a given list in reverse order.

</details>

<details><summary>Full source</summary>

Exercise 4.68. Define [[rules]] to [[implement]] the reverse operation of
exercise 2.18 , which returns a [[list]] containing the same
[[elements]] as a [[given]] [[list]] in reverse order.  ([[Hint]]: [[Use]] [[append-to-form]] .)
Can [[your]] [[rules]] answer [[both]] (reverse (1 2 3) ?x) [[and]] (reverse ?x (1 2 3)) ?

</details>

<!-- uri: book://sicp/ch4/sec4.4.3/p44 -->

## 4.4.3 · Exercise 4.69

> [!summary] Takeaway
> Exercise 4.69.

**Key:** Exercise 4.69. Beginning with the data base and the rules you formulated in exercise 4.63 , devise a rule for adding “greats” to a grandson relationship.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.69.
- Beginning with the data base and the rules you formulated in exercise 4.63 , devise a rule for adding “greats” to a grandson relationship.

</details>

<details><summary>Full source</summary>

Exercise 4.69. Beginning with the [[data]] base [[and]] the [[rules]] [[you]] formulated in
exercise 4.63 , [[devise]] a [[rule]] for adding “greats” to
a grandson relationship. This should enable the system to deduce that
Irad is the great-grandson of [[Adam]], or that Jabal [[and]] Jubal [[are]]
the great-great-great-great-great-grandsons of [[Adam]].  ([[Hint]]: Represent
the fact about Irad, for example, as ((great grandson) [[Adam]]
Irad) .  [[Write]] [[rules]] that [[determine]] if a [[list]] ends in the word grandson .  [[Use]] this to express a [[rule]] that allows [[one]] to derive
the relationship ((great .  ?rel) ?x ?y) , where ?rel is a
[[list]] ending in grandson .)
[[Check]] [[your]] [[rules]] on queries such as ((great grandson) ?g ?ggs) [[and]] (?relationship [[Adam Irad]]) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4/p1 -->

## 4.4.4 · Section 4.4

> [!summary] Takeaway
> Section 4.4.2 described how the query system works.

**Key:** Section 4.4.2 described how the query system works. Now we fill in the details by presenting a complete implementation of the system.

<details><summary>Brief (verbatim)</summary>

- Section 4.4.2 described how the query system works.
- Now we fill in the details by presenting a complete implementation of the system.

</details>

<details><summary>Full source</summary>

[[Section]] 4.4.2 described [[how]] the [[query]] system
works. Now we [[fill]] in the details by presenting a [[complete]]
implementation of the system.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.1/p1 -->

## 4.4.4.1 · The driver loop

> [!summary] Takeaway
> The driver loop for the query system repeatedly reads input expressions.

**Key:** The driver loop for the query system repeatedly reads input expressions. If the expression is a rule or assertion to be added to the data base, then the information is added.

<details><summary>Brief (verbatim)</summary>

- The driver loop for the query system repeatedly reads input expressions.
- If the expression is a rule or assertion to be added to the data base, then the information is added.

</details>

<details><summary>Full source</summary>

The driver loop for the [[query]] system repeatedly reads input
expressions.  If the expression is a [[rule]] or assertion to be added to
the [[data]] base, then the information is added.  [[Otherwise]] the
expression is assumed to be a [[query]].  The driver passes this [[query]] to
the evaluator qeval together with an initial frame [[stream]]
consisting of a single [[empty]] frame.  The result of the [[evaluation]] is a
[[stream]] of [[frames]] generated by satisfying the [[query]] with variable
values found in the [[data]] base.  These [[frames]] [[are]] used to form a new
[[stream]] consisting of copies of the original [[query]] in which the
variables [[are]] instantiated with values supplied by the [[stream]] of
[[frames]], [[and]] this final [[stream]] is printed at the terminal:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.1/p2 -->

## 4.4.4.1 · define input-prompt ";;; Query

> [!summary] Takeaway
> (define input-prompt ";;; Query input:") (define output-prompt ";;; Query results:") (define (query-driver-loop) (prompt-for-input input-prompt) (let ((q (query-syntax-process (read)))) (cond ((assertion-to-be-added? q) (add-rule-or-assertion! (add-assertion-body q)) (newline) (display "Assertion added to data base.") (query-driver-loop)) (else (newline) (display output-prompt) (display-stream (stream-map (lambda (frame) (instantiate q frame (lambda (v f) (contract-question-mark v)))) (qeval q (singleton-stream '())))) (query-driver-loop)))))

**Key:** (define input-prompt ";;; Query input:") (define output-prompt ";;; Query results:") (define (query-driver-loop) (prompt-for-input input-prompt) (let ((q (query-syntax-process (read)))) (cond ((assertion-to-be-added? q) (add-rule-or-assertion! (add-assertion-body q)) (newline) (display "Assertion added to data base.") (query-driver-loop)) (else (newline) (display output-prompt) (display-stream (stream-map (lambda (frame) (instantiate q frame (lambda (v f) (contract-question-mark v)))) (qeval q (singleton-stream '())))) (query-driver-loop))))) The source illustrates define input-prompt ";;; query.

<details><summary>Brief (verbatim)</summary>

- (define input-prompt ";;; Query input:") (define output-prompt ";;; Query results:") (define (query-driver-loop) (prompt-for-input input-prompt) (let ((q (query-syntax-process (read)))) (cond ((assertion-to-be-added? q) (add-rule-or-assertion! (add-assertion-body q)) (newline) (display "Assertion added to data base.") (query-driver-loop)) (else (newline) (display output-prompt) (display-stream (stream-map (lambda (frame) (instantiate q frame (lambda (v f) (contract-question-mark v)))) (qeval q (singleton-stream '())))) (query-driver-loop)))))

</details>

<details><summary>Full source</summary>

(define input-prompt ";;; [[Query]] input:")

(define output-prompt ";;; [[Query]] results:")
(define ([[query-driver-loop]])

  (prompt-for-input input-prompt)

  ([[let]] ((q ([[query]]-syntax-process ([[read]]))))

    (cond (([[assertion-to-be-added]]? q)

           ([[add-rule-or-assertion]]! ([[add-assertion-body]] q))

           (newline)

           (display "Assertion added to [[data]] base.")

           ([[query-driver-loop]]))

          ([[else]]

           (newline)

           (display output-prompt)

           ([[display-stream]]

            ([[stream-map]]

             (lambda (frame)

               (instantiate q

                            frame

                            (lambda (v f)

                              ([[contract-question-mark]] v))))

             (qeval q ([[singleton-stream]] '()))))

           ([[query-driver-loop]])))))

</details>

```scheme
(define input-prompt ";;; Query input:")

(define output-prompt ";;; Query results:")
(define (query-driver-loop)

  (prompt-for-input input-prompt)

  (let ((q (query-syntax-process (read))))

    (cond ((assertion-to-be-added? q)

           (add-rule-or-assertion! (add-assertion-body q))

           (newline)

           (display "Assertion added to data base.")

           (query-driver-loop))

          (else

           (newline)

           (display output-prompt)

           (display-stream

            (stream-map

             (lambda (frame)

               (instantiate q

                            frame

                            (lambda (v f)

                              (contract-question-mark v))))

             (qeval q (singleton-stream '()))))

           (query-driver-loop)))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.1/p3 -->

## 4.4.4.1 · Here, as in

> [!summary] Takeaway
> Here, as in the other evaluators in this chapter, we use an abstract syntax for the expressions of the query language.

**Key:** Here, as in the other evaluators in this chapter, we use an abstract syntax for the expressions of the query language. The implementation of the expression syntax, including the predicate assertion-to-be-added? and the selector add-assertion-body , is given in section 4.4.4.7 .

<details><summary>Brief (verbatim)</summary>

- Here, as in the other evaluators in this chapter, we use an abstract syntax for the expressions of the query language.
- The implementation of the expression syntax, including the predicate assertion-to-be-added? and the selector add-assertion-body , is given in section 4.4.4.7 .

</details>

<details><summary>Full source</summary>

[[Here]], as in the other evaluators in this chapter, we [[use]] an [[abstract]]
syntax for the expressions of the [[query]] language.
The implementation of the expression syntax, including the predicate [[assertion-to-be-added]]? [[and]] the selector [[add-assertion-body]] ,
is [[given]] in [[section]] 4.4.4.7 . [[Add-rule-or-assertion]]! is defined in [[section]] 4.4.4.5 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.1/p4 -->

## 4.4.4.1 · Before doing any

> [!summary] Takeaway
> Before doing any processing on an input expression, the driver loop transforms it syntactically into a form that makes the processing more efficient.

**Key:** Before doing any processing on an input expression, the driver loop transforms it syntactically into a form that makes the processing more efficient. This involves changing the representation of pattern variables.

<details><summary>Brief (verbatim)</summary>

- Before doing any processing on an input expression, the driver loop transforms it syntactically into a form that makes the processing more efficient.
- This involves changing the representation of pattern variables.

</details>

<details><summary>Full source</summary>

[[Before]] doing [[any]] processing on an input expression, the driver loop
transforms it syntactically into a form that makes the processing more
efficient.  This involves changing the representation of pattern
variables.  When the [[query]] is instantiated, [[any]] variables that remain
unbound [[are]] transformed back to the input representation [[before]] being
printed.  These transformations [[are]] performed by the [[two]] [[procedures]] [[query]]-syntax-process [[and]] [[contract-question-mark]] ([[section]] 4.4.4.7 ).

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.1/p5 -->

## 4.4.4.1 · To instantiate an

> [!summary] Takeaway
> To instantiate an expression, we copy it, replacing any variables in the expression by their values in a given frame.

**Key:** To instantiate an expression, we copy it, replacing any variables in the expression by their values in a given frame. The values are themselves instantiated, since they could contain variables (for example, if ?x in exp is bound to ?y as the result of unification and ?y is in turn bound to 5).

<details><summary>Brief (verbatim)</summary>

- To instantiate an expression, we copy it, replacing any variables in the expression by their values in a given frame.
- The values are themselves instantiated, since they could contain variables (for example, if ?x in exp is bound to ?y as the result of unification and ?y is in turn bound to 5).

</details>

<details><summary>Full source</summary>

To instantiate an expression, we copy it, replacing [[any]] variables in
the expression by [[their]] values in a [[given]] frame.  The values [[are]]
themselves instantiated, [[since]] [[they]] could contain variables (for
example, if ?x in [[exp]] is bound to ?y as the result
of unification [[and]] ?y is in turn bound to 5).  The action to
take if a variable cannot be instantiated is [[given]] by a procedural
[[argument]] to instantiate .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.1/p6 -->

## 4.4.4.1 · define (instantiate exp

> [!summary] Takeaway
> (define (instantiate exp frame unbound-var-handler) (define (copy exp) (cond ((var? exp) (let ((binding (binding-in-frame exp frame))) (if binding (copy (binding-value binding)) (unbound-var-handler exp frame)))) ((pair? exp) (cons (copy (car exp)) (copy (cdr exp)))) (else exp))) (copy exp))

**Key:** (define (instantiate exp frame unbound-var-handler) (define (copy exp) (cond ((var? exp) (let ((binding (binding-in-frame exp frame))) (if binding (copy (binding-value binding)) (unbound-var-handler exp frame)))) ((pair? exp) (cons (copy (car exp)) (copy (cdr exp)))) (else exp))) (copy exp)) The source illustrates define (instantiate exp.

<details><summary>Brief (verbatim)</summary>

- (define (instantiate exp frame unbound-var-handler) (define (copy exp) (cond ((var? exp) (let ((binding (binding-in-frame exp frame))) (if binding (copy (binding-value binding)) (unbound-var-handler exp frame)))) ((pair? exp) (cons (copy (car exp)) (copy (cdr exp)))) (else exp))) (copy exp))

</details>

<details><summary>Full source</summary>

(define (instantiate [[exp]] frame unbound-var-handler)

  (define (copy [[exp]])

    (cond ((var? [[exp]])

           ([[let]] ((binding ([[binding-in-frame]] [[exp]] frame)))

             (if binding

                 (copy ([[binding-value]] binding))

                 (unbound-var-handler [[exp]] frame))))

          ((pair? [[exp]])

           ([[cons]] (copy (car [[exp]])) (copy (cdr [[exp]]))))

          ([[else]] [[exp]])))

  (copy [[exp]]))

</details>

```scheme
(define (instantiate exp frame unbound-var-handler)

  (define (copy exp)

    (cond ((var? exp)

           (let ((binding (binding-in-frame exp frame)))

             (if binding

                 (copy (binding-value binding))

                 (unbound-var-handler exp frame))))

          ((pair? exp)

           (cons (copy (car exp)) (copy (cdr exp))))

          (else exp)))

  (copy exp))
```

<!-- uri: book://sicp/ch4/sec4.4.4.1/p7 -->

## 4.4.4.1 · The procedures that

> [!summary] Takeaway
> The procedures that manipulate bindings are defined in section 4.4.4.8 .

**Key:** The procedures that manipulate bindings are defined in section 4.4.4.8 . The source illustrates the procedures that.

<details><summary>Brief (verbatim)</summary>

- The procedures that manipulate bindings are defined in section 4.4.4.8 .

</details>

<details><summary>Full source</summary>

The [[procedures]] that manipulate bindings [[are]] defined in
[[section]] 4.4.4.8 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p1 -->

## 4.4.4.2 · The qeval procedure

> [!summary] Takeaway
> The qeval procedure, called by the query-driver-loop , is the basic evaluator of the query system.

**Key:** The qeval procedure, called by the query-driver-loop , is the basic evaluator of the query system. It takes as inputs a query and a stream of frames, and it returns a stream of extended frames.

<details><summary>Brief (verbatim)</summary>

- The qeval procedure, called by the query-driver-loop , is the basic evaluator of the query system.
- It takes as inputs a query and a stream of frames, and it returns a stream of extended frames.

</details>

<details><summary>Full source</summary>

The qeval procedure, called by the [[query-driver-loop]] , is
the basic evaluator of the [[query]] system.  It takes as inputs a [[query]]
[[and]] a [[stream]] of [[frames]], [[and]] it returns a [[stream]] of extended [[frames]].
It identifies special forms by a [[data-directed]] dispatch [[using]] [[get]] [[and]] put , [[just]] as we did in [[implementing]] generic operations
in chapter 2.  [[Any]] [[query]] that is not identified as a special form is
assumed to be a simple [[query]], to be processed by [[simple-query]] .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p2 -->

## 4.4.4.2 · define (qeval query

> [!summary] Takeaway
> (define (qeval query frame-stream) (let ((qproc (get (type query) 'qeval))) (if qproc (qproc (contents query) frame-stream) (simple-query query frame-stream))))

**Key:** (define (qeval query frame-stream) (let ((qproc (get (type query) 'qeval))) (if qproc (qproc (contents query) frame-stream) (simple-query query frame-stream)))) The source illustrates define (qeval query.

<details><summary>Brief (verbatim)</summary>

- (define (qeval query frame-stream) (let ((qproc (get (type query) 'qeval))) (if qproc (qproc (contents query) frame-stream) (simple-query query frame-stream))))

</details>

<details><summary>Full source</summary>

(define (qeval [[query]] [[frame-stream]])

  ([[let]] ((qproc ([[get]] ([[type]] [[query]]) 'qeval)))

    (if qproc

        (qproc ([[contents]] [[query]]) [[frame-stream]])

        ([[simple-query]] [[query]] [[frame-stream]]))))

</details>

```scheme
(define (qeval query frame-stream)

  (let ((qproc (get (type query) 'qeval)))

    (if qproc

        (qproc (contents query) frame-stream)

        (simple-query query frame-stream))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p3 -->

## 4.4.4.2 · Type and contents

> [!summary] Takeaway
> Type and contents , defined in section 4.4.4.7 , implement the abstract syntax of the special forms.

**Key:** Type and contents , defined in section 4.4.4.7 , implement the abstract syntax of the special forms. The source illustrates type and contents.

<details><summary>Brief (verbatim)</summary>

- Type and contents , defined in section 4.4.4.7 , implement the abstract syntax of the special forms.

</details>

<details><summary>Full source</summary>

[[Type]] [[and]] [[contents]] , defined in [[section]] 4.4.4.7 ,
[[implement]] the [[abstract]] syntax of the special forms.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p4 -->

## 4.4.4.2 · The simple-query procedure

> [!summary] Takeaway
> The simple-query procedure handles simple queries.

**Key:** The simple-query procedure handles simple queries. It takes as arguments a simple query (a pattern) together with a stream of frames, and it returns the stream formed by extending each frame by all data-base matches of the query.

<details><summary>Brief (verbatim)</summary>

- The simple-query procedure handles simple queries.
- It takes as arguments a simple query (a pattern) together with a stream of frames, and it returns the stream formed by extending each frame by all data-base matches of the query.

</details>

<details><summary>Full source</summary>

The [[simple-query]] procedure handles simple queries.  It takes as
arguments a simple [[query]] (a pattern) together with a [[stream]] of [[frames]],
[[and]] it returns the [[stream]] formed by extending each frame by all
[[data-base]] matches of the [[query]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p5 -->

## 4.4.4.2 · define (simple-query query-pattern

> [!summary] Takeaway
> (define (simple-query query-pattern frame-stream) (stream-flatmap (lambda (frame) (stream-append-delayed (find-assertions query-pattern frame) (delay (apply-rules query-pattern frame)))) frame-stream))

**Key:** (define (simple-query query-pattern frame-stream) (stream-flatmap (lambda (frame) (stream-append-delayed (find-assertions query-pattern frame) (delay (apply-rules query-pattern frame)))) frame-stream)) The source illustrates define (simple-query query-pattern.

<details><summary>Brief (verbatim)</summary>

- (define (simple-query query-pattern frame-stream) (stream-flatmap (lambda (frame) (stream-append-delayed (find-assertions query-pattern frame) (delay (apply-rules query-pattern frame)))) frame-stream))

</details>

<details><summary>Full source</summary>

(define ([[simple-query]] [[query]]-pattern [[frame-stream]])

  ([[stream-flatmap]]

   (lambda (frame)

     ([[stream-append]]-delayed

      ([[find-assertions]] [[query]]-pattern frame)

      ([[delay]] ([[apply-rules]] [[query]]-pattern frame))))

   [[frame-stream]]))

</details>

```scheme
(define (simple-query query-pattern frame-stream)

  (stream-flatmap

   (lambda (frame)

     (stream-append-delayed

      (find-assertions query-pattern frame)

      (delay (apply-rules query-pattern frame))))

   frame-stream))
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p6 -->

## 4.4.4.2 · For each frame

> [!summary] Takeaway
> For each frame in the input stream, we use find-assertions (section 4.4.4.3 ) to match the pattern against all assertions in the data base, producing a stream of extended frames, and we use apply-rules (section 4.4.4.4 ) to apply all possible rules, producing another stream of extended frames.

**Key:** For each frame in the input stream, we use find-assertions (section 4.4.4.3 ) to match the pattern against all assertions in the data base, producing a stream of extended frames, and we use apply-rules (section 4.4.4.4 ) to apply all possible rules, producing another stream of extended frames. These two streams are combined (using stream-append-delayed , section 4.4.4.6 ) to make a stream of all the ways that the given pattern can be satisfied consistent with the original frame (see exercise 4.71 ).

<details><summary>Brief (verbatim)</summary>

- For each frame in the input stream, we use find-assertions (section 4.4.4.3 ) to match the pattern against all assertions in the data base, producing a stream of extended frames, and we use apply-rules (section 4.4.4.4 ) to apply all possible rules, producing another stream of extended frames.
- These two streams are combined (using stream-append-delayed , section 4.4.4.6 ) to make a stream of all the ways that the given pattern can be satisfied consistent with the original frame (see exercise 4.71 ).

</details>

<details><summary>Full source</summary>

For each frame in the input [[stream]], we [[use]] [[find-assertions]] ([[section]] 4.4.4.3 ) to match the pattern against all
assertions in the [[data]] base, producing a [[stream]] of extended [[frames]],
[[and]] we [[use]] [[apply-rules]] ([[section]] 4.4.4.4 ) to [[apply]]
all possible [[rules]], producing [[another]] [[stream]] of extended [[frames]].
These [[two]] [[streams]] [[are]] combined ([[using]] [[stream-append]]-delayed ,
[[section]] 4.4.4.6 ) to [[make]] a [[stream]] of all the ways that
the [[given]] pattern can be satisfied consistent with the original frame
([[see]] exercise 4.71 ).  The [[streams]] for the
individual input [[frames]] [[are]] combined [[using]] [[stream-flatmap]] ([[section]] 4.4.4.6 ) to form [[one]] large [[stream]] of all the
ways that [[any]] of the [[frames]] in the original input [[stream]] can be
extended to [[produce]] a match with the [[given]] pattern.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p7 -->

## 4.4.4.2 · And queries are

> [!summary] Takeaway
> And queries are handled as illustrated in figure 4.5 by the conjoin procedure.

**Key:** And queries are handled as illustrated in figure 4.5 by the conjoin procedure. Conjoin takes as inputs the conjuncts and the frame stream and returns the stream of extended frames.

<details><summary>Brief (verbatim)</summary>

- And queries are handled as illustrated in figure 4.5 by the conjoin procedure.
- Conjoin takes as inputs the conjuncts and the frame stream and returns the stream of extended frames.

</details>

<details><summary>Full source</summary>

[[And]] queries [[are]] handled as illustrated in
[[figure]] 4.5 by the [[conjoin]] procedure. [[Conjoin]] takes as inputs the conjuncts [[and]] the frame [[stream]] [[and]]
returns the [[stream]] of extended [[frames]].  First, [[conjoin]] [[processes]]
the [[stream]] of [[frames]] to [[find]] the [[stream]] of all possible frame extensions
that satisfy the first [[query]] in the conjunction.  Then, [[using]] this as the new
frame [[stream]], it recursively applies [[conjoin]] to the rest of the
queries.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p8 -->

## 4.4.4.2 · define (conjoin conjuncts

> [!summary] Takeaway
> (define (conjoin conjuncts frame-stream) (if (empty-conjunction? conjuncts) frame-stream (conjoin (rest-conjuncts conjuncts) (qeval (first-conjunct conjuncts) frame-stream))))

**Key:** (define (conjoin conjuncts frame-stream) (if (empty-conjunction? conjuncts) frame-stream (conjoin (rest-conjuncts conjuncts) (qeval (first-conjunct conjuncts) frame-stream)))) The source illustrates define (conjoin conjuncts.

<details><summary>Brief (verbatim)</summary>

- (define (conjoin conjuncts frame-stream) (if (empty-conjunction? conjuncts) frame-stream (conjoin (rest-conjuncts conjuncts) (qeval (first-conjunct conjuncts) frame-stream))))

</details>

<details><summary>Full source</summary>

(define ([[conjoin]] conjuncts [[frame-stream]])

  (if ([[empty-conjunction]]? conjuncts)

      [[frame-stream]]

      ([[conjoin]] (rest-conjuncts conjuncts)

               (qeval ([[first-conjunct]] conjuncts)

                      [[frame-stream]]))))

</details>

```scheme
(define (conjoin conjuncts frame-stream)

  (if (empty-conjunction? conjuncts)

      frame-stream

      (conjoin (rest-conjuncts conjuncts)

               (qeval (first-conjunct conjuncts)

                      frame-stream))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p9 -->

## 4.4.4.2 · The expression

> [!summary] Takeaway
> The expression

**Key:** The expression The source illustrates the expression.

<details><summary>Brief (verbatim)</summary>

- The expression

</details>

<details><summary>Full source</summary>

The expression

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p10 -->

## 4.4.4.2 · put 'and 'qeval

> [!summary] Takeaway
> (put 'and 'qeval conjoin)

**Key:** (put 'and 'qeval conjoin) The source illustrates put 'and 'qeval.

<details><summary>Brief (verbatim)</summary>

- (put 'and 'qeval conjoin)

</details>

<details><summary>Full source</summary>

(put '[[and]] 'qeval [[conjoin]])

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p11 -->

## 4.4.4.2 · sets up qeval

> [!summary] Takeaway
> sets up qeval to dispatch to conjoin when an and form is encountered.

**Key:** sets up qeval to dispatch to conjoin when an and form is encountered. The source illustrates sets up qeval.

<details><summary>Brief (verbatim)</summary>

- sets up qeval to dispatch to conjoin when an and form is encountered.

</details>

<details><summary>Full source</summary>

sets up qeval to dispatch to [[conjoin]] when an [[and]] form is encountered.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p12 -->

## 4.4.4.2 · Or queries are

> [!summary] Takeaway
> Or queries are handled similarly, as shown in figure 4.6 .

**Key:** Or queries are handled similarly, as shown in figure 4.6 . The output streams for the various disjuncts of the or are computed separately and merged using the interleave-delayed procedure from section 4.4.4.6 .

<details><summary>Brief (verbatim)</summary>

- Or queries are handled similarly, as shown in figure 4.6 .
- The output streams for the various disjuncts of the or are computed separately and merged using the interleave-delayed procedure from section 4.4.4.6 .

</details>

<details><summary>Full source</summary>

Or queries [[are]] handled [[similarly]], as shown in
[[figure]] 4.6 .  The output [[streams]] for the various
disjuncts of the or [[are]] computed separately [[and]] merged [[using]] the [[interleave-delayed]] procedure from [[section]] 4.4.4.6 .
([[See]] [[exercises]] 4.71 [[and]] 4.72 .)

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p13 -->

## 4.4.4.2 · define (disjoin disjuncts

> [!summary] Takeaway
> (define (disjoin disjuncts frame-stream) (if (empty-disjunction? disjuncts) the-empty-stream (interleave-delayed (qeval (first-disjunct disjuncts) frame-stream) (delay (disjoin (rest-disjuncts disjuncts) frame-stream))))) (put 'or 'qeval disjoin)

**Key:** (define (disjoin disjuncts frame-stream) (if (empty-disjunction? disjuncts) the-empty-stream (interleave-delayed (qeval (first-disjunct disjuncts) frame-stream) (delay (disjoin (rest-disjuncts disjuncts) frame-stream))))) (put 'or 'qeval disjoin) The source illustrates define (disjoin disjuncts.

<details><summary>Brief (verbatim)</summary>

- (define (disjoin disjuncts frame-stream) (if (empty-disjunction? disjuncts) the-empty-stream (interleave-delayed (qeval (first-disjunct disjuncts) frame-stream) (delay (disjoin (rest-disjuncts disjuncts) frame-stream))))) (put 'or 'qeval disjoin)

</details>

<details><summary>Full source</summary>

(define (disjoin disjuncts [[frame-stream]])

  (if ([[empty-disjunction]]? disjuncts)

      [[the-empty-stream]]

      ([[interleave-delayed]]

       (qeval ([[first-disjunct]] disjuncts) [[frame-stream]])

       ([[delay]] (disjoin (rest-disjuncts disjuncts)

                       [[frame-stream]])))))

(put 'or 'qeval disjoin)

</details>

```scheme
(define (disjoin disjuncts frame-stream)

  (if (empty-disjunction? disjuncts)

      the-empty-stream

      (interleave-delayed

       (qeval (first-disjunct disjuncts) frame-stream)

       (delay (disjoin (rest-disjuncts disjuncts)

                       frame-stream)))))

(put 'or 'qeval disjoin)
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p14 -->

## 4.4.4.2 · The predicates and

> [!summary] Takeaway
> The predicates and selectors for the syntax of conjuncts and disjuncts are given in section 4.4.4.7 .

**Key:** The predicates and selectors for the syntax of conjuncts and disjuncts are given in section 4.4.4.7 . The source illustrates the predicates and.

<details><summary>Brief (verbatim)</summary>

- The predicates and selectors for the syntax of conjuncts and disjuncts are given in section 4.4.4.7 .

</details>

<details><summary>Full source</summary>

The predicates [[and]] selectors for the syntax of conjuncts [[and]] disjuncts
[[are]] [[given]] in [[section]] 4.4.4.7 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p15 -->

## 4.4.4.2 · Not is handled

> [!summary] Takeaway
> Not is handled by the method outlined in section 4.4.2 .

**Key:** Not is handled by the method outlined in section 4.4.2 . We attempt to extend each frame in the input stream to satisfy the query being negated, and we include a given frame in the output stream only if it cannot be extended.

<details><summary>Brief (verbatim)</summary>

- Not is handled by the method outlined in section 4.4.2 .
- We attempt to extend each frame in the input stream to satisfy the query being negated, and we include a given frame in the output stream only if it cannot be extended.

</details>

<details><summary>Full source</summary>

Not is handled by the method outlined in
[[section]] 4.4.2 .  We attempt to [[extend]] each frame in
the input [[stream]] to satisfy the [[query]] being negated, [[and]] we include a
[[given]] frame in the output [[stream]] only if it cannot be extended.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p16 -->

## 4.4.4.2 · define (negate operands

> [!summary] Takeaway
> (define (negate operands frame-stream) (stream-flatmap (lambda (frame) (if (stream-null? (qeval (negated-query operands) (singleton-stream frame))) (singleton-stream frame) the-empty-stream)) frame-stream)) (put 'not 'qeval negate)

**Key:** (define (negate operands frame-stream) (stream-flatmap (lambda (frame) (if (stream-null? (qeval (negated-query operands) (singleton-stream frame))) (singleton-stream frame) the-empty-stream)) frame-stream)) (put 'not 'qeval negate) The source illustrates define (negate operands.

<details><summary>Brief (verbatim)</summary>

- (define (negate operands frame-stream) (stream-flatmap (lambda (frame) (if (stream-null? (qeval (negated-query operands) (singleton-stream frame))) (singleton-stream frame) the-empty-stream)) frame-stream)) (put 'not 'qeval negate)

</details>

<details><summary>Full source</summary>

(define (negate operands [[frame-stream]])

  ([[stream-flatmap]]

   (lambda (frame)

     (if ([[stream]]-null? (qeval ([[negated-query]] operands)

                              ([[singleton-stream]] frame)))

         ([[singleton-stream]] frame)

         [[the-empty-stream]]))

   [[frame-stream]]))

(put 'not 'qeval negate)

</details>

```scheme
(define (negate operands frame-stream)

  (stream-flatmap

   (lambda (frame)

     (if (stream-null? (qeval (negated-query operands)

                              (singleton-stream frame)))

         (singleton-stream frame)

         the-empty-stream))

   frame-stream))

(put 'not 'qeval negate)
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p17 -->

## 4.4.4.2 · Lisp-value is a

> [!summary] Takeaway
> Lisp-value is a filter similar to not .

**Key:** Lisp-value is a filter similar to not . Each frame in the stream is used to instantiate the variables in the pattern, the indicated predicate is applied, and the frames for which the predicate returns false are filtered out of the input stream.

<details><summary>Brief (verbatim)</summary>

- Lisp-value is a filter similar to not .
- Each frame in the stream is used to instantiate the variables in the pattern, the indicated predicate is applied, and the frames for which the predicate returns false are filtered out of the input stream.

</details>

<details><summary>Full source</summary>

[[Lisp-value]] is a filter similar to not .  Each frame in the
[[stream]] is used to instantiate the variables in the pattern, the
indicated predicate is applied, [[and]] the [[frames]] for which the predicate
returns false [[are]] filtered out of the input [[stream]].  An [[error]] results
if there [[are]] unbound pattern variables.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p18 -->

## 4.4.4.2 · define (lisp-value call

> [!summary] Takeaway
> (define (lisp-value call frame-stream) (stream-flatmap (lambda (frame) (if (execute (instantiate call frame (lambda (v f) (error "Unknown pat var -- LISP-VALUE" v)))) (singleton-stream frame) the-empty-stream)) frame-stream)) (put 'lisp-value 'qeval lisp-value)

**Key:** (define (lisp-value call frame-stream) (stream-flatmap (lambda (frame) (if (execute (instantiate call frame (lambda (v f) (error "Unknown pat var -- LISP-VALUE" v)))) (singleton-stream frame) the-empty-stream)) frame-stream)) (put 'lisp-value 'qeval lisp-value) The source illustrates define (lisp-value call.

<details><summary>Brief (verbatim)</summary>

- (define (lisp-value call frame-stream) (stream-flatmap (lambda (frame) (if (execute (instantiate call frame (lambda (v f) (error "Unknown pat var -- LISP-VALUE" v)))) (singleton-stream frame) the-empty-stream)) frame-stream)) (put 'lisp-value 'qeval lisp-value)

</details>

<details><summary>Full source</summary>

(define ([[lisp-value]] [[call]] [[frame-stream]])

  ([[stream-flatmap]]

   (lambda (frame)

     (if ([[execute]]

          (instantiate

           [[call]]

           frame

           (lambda (v f)

             ([[error]] "Unknown pat var -- [[LISP-VALUE]]" v))))

         ([[singleton-stream]] frame)

         [[the-empty-stream]]))

   [[frame-stream]]))

(put '[[lisp-value]] 'qeval [[lisp-value]])

</details>

```scheme
(define (lisp-value call frame-stream)

  (stream-flatmap

   (lambda (frame)

     (if (execute

          (instantiate

           call

           frame

           (lambda (v f)

             (error "Unknown pat var -- LISP-VALUE" v))))

         (singleton-stream frame)

         the-empty-stream))

   frame-stream))

(put 'lisp-value 'qeval lisp-value)
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p19 -->

## 4.4.4.2 · Execute , which applies

> [!summary] Takeaway
> Execute , which applies the predicate to the arguments, must eval the predicate expression to get the procedure to apply.

**Key:** Execute , which applies the predicate to the arguments, must eval the predicate expression to get the procedure to apply. However, it must not evaluate the arguments, since they are already the actual arguments, not expressions whose evaluation (in Lisp) will produce the arguments.

<details><summary>Brief (verbatim)</summary>

- Execute , which applies the predicate to the arguments, must eval the predicate expression to get the procedure to apply.
- However, it must not evaluate the arguments, since they are already the actual arguments, not expressions whose evaluation (in Lisp) will produce the arguments.

</details>

<details><summary>Full source</summary>

[[Execute]] , which applies the predicate to the arguments, must [[eval]] the predicate expression to [[get]] the procedure to [[apply]].
However, it must not [[evaluate]] the arguments, [[since]] [[they]] [[are]] [[already]]
the actual arguments, not expressions whose [[evaluation]] (in [[Lisp]]) will
[[produce]] the arguments.  [[Note]] that [[execute]] is implemented [[using]] [[eval]] [[and]] [[apply]] from the underlying [[Lisp]] system.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p20 -->

## 4.4.4.2 · define (execute exp

> [!summary] Takeaway
> (define (execute exp) (apply (eval (predicate exp) user-initial-environment) (args exp)))

**Key:** (define (execute exp) (apply (eval (predicate exp) user-initial-environment) (args exp))) The source illustrates define (execute exp.

<details><summary>Brief (verbatim)</summary>

- (define (execute exp) (apply (eval (predicate exp) user-initial-environment) (args exp)))

</details>

<details><summary>Full source</summary>

(define ([[execute]] [[exp]])

  ([[apply]] ([[eval]] (predicate [[exp]]) user-initial-environment)

         (args [[exp]])))

</details>

```scheme
(define (execute exp)

  (apply (eval (predicate exp) user-initial-environment)

         (args exp)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p21 -->

## 4.4.4.2 · The always-true special

> [!summary] Takeaway
> The always-true special form provides for a query that is always satisfied.

**Key:** The always-true special form provides for a query that is always satisfied. It ignores its contents (normally empty) and simply passes through all the frames in the input stream.

<details><summary>Brief (verbatim)</summary>

- The always-true special form provides for a query that is always satisfied.
- It ignores its contents (normally empty) and simply passes through all the frames in the input stream.

</details>

<details><summary>Full source</summary>

The [[always-true]] special form provides for a [[query]] that is always
satisfied.  It ignores [[its]] [[contents]] (normally [[empty]]) [[and]] simply passes
through all the [[frames]] in the input [[stream]]. [[Always-true]] is used
by the [[rule-body]] selector ([[section]] 4.4.4.7 ) to provide bodies for [[rules]] that were
defined without bodies (that is, [[rules]] whose conclusions [[are]] always
satisfied).

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.2/p22 -->

## 4.4.4.2 · define (always-true ignore

> [!summary] Takeaway
> (define (always-true ignore frame-stream) frame-stream) (put 'always-true 'qeval always-true)

**Key:** (define (always-true ignore frame-stream) frame-stream) (put 'always-true 'qeval always-true) The source illustrates define (always-true ignore.

<details><summary>Brief (verbatim)</summary>

- (define (always-true ignore frame-stream) frame-stream) (put 'always-true 'qeval always-true)

</details>

<details><summary>Full source</summary>

(define ([[always-true]] ignore [[frame-stream]]) [[frame-stream]])

(put '[[always-true]] 'qeval [[always-true]])

</details>

```scheme
(define (always-true ignore frame-stream) frame-stream)

(put 'always-true 'qeval always-true)
```

<!-- uri: book://sicp/ch4/sec4.4.4.2/p23 -->

## 4.4.4.2 · The selectors that

> [!summary] Takeaway
> The selectors that define the syntax of not and lisp-value are given in section 4.4.4.7 .

**Key:** The selectors that define the syntax of not and lisp-value are given in section 4.4.4.7 . The source illustrates the selectors that.

<details><summary>Brief (verbatim)</summary>

- The selectors that define the syntax of not and lisp-value are given in section 4.4.4.7 .

</details>

<details><summary>Full source</summary>

The selectors that define the syntax of not [[and]] [[lisp-value]] [[are]] [[given]] in [[section]] 4.4.4.7 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p1 -->

## 4.4.4.3 · Find-assertions , called by

> [!summary] Takeaway
> Find-assertions , called by simple-query (section 4.4.4.2 ), takes as input a pattern and a frame.

**Key:** Find-assertions , called by simple-query (section 4.4.4.2 ), takes as input a pattern and a frame. It returns a stream of frames, each extending the given one by a data-base match of the given pattern.

<details><summary>Brief (verbatim)</summary>

- Find-assertions , called by simple-query (section 4.4.4.2 ), takes as input a pattern and a frame.
- It returns a stream of frames, each extending the given one by a data-base match of the given pattern.

</details>

<details><summary>Full source</summary>

[[Find-assertions]] , called by [[simple-query]] ([[section]] 4.4.4.2 ), takes as input a pattern [[and]] a frame.
It returns a [[stream]] of [[frames]], each extending the [[given]] [[one]] by a
[[data-base]] match of the [[given]] pattern.  It uses [[fetch-assertions]] ([[section]] 4.4.4.5 ) to [[get]] a [[stream]] of all the assertions in
the [[data]] base that should be checked for a match against the pattern
[[and]] the frame.  The reason for [[fetch-assertions]] [[here]] is that we
can [[often]] [[apply]] simple tests that will eliminate many of the entries
in the [[data]] base from the pool of candidates for a [[successful]] match.
The system would still work if we eliminated [[fetch-assertions]] [[and]] simply checked a [[stream]] of all assertions in the [[data]] base, [[but]]
the [[computation]] would be less efficient because we would need to [[make]]
many more [[calls]] to the matcher.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p2 -->

## 4.4.4.3 · define (find-assertions pattern

> [!summary] Takeaway
> (define (find-assertions pattern frame) (stream-flatmap (lambda (datum) (check-an-assertion datum pattern frame)) (fetch-assertions pattern frame)))

**Key:** (define (find-assertions pattern frame) (stream-flatmap (lambda (datum) (check-an-assertion datum pattern frame)) (fetch-assertions pattern frame))) The source illustrates define (find-assertions pattern.

<details><summary>Brief (verbatim)</summary>

- (define (find-assertions pattern frame) (stream-flatmap (lambda (datum) (check-an-assertion datum pattern frame)) (fetch-assertions pattern frame)))

</details>

<details><summary>Full source</summary>

(define ([[find-assertions]] pattern frame)

  ([[stream-flatmap]] (lambda (datum)

                    ([[check-an-assertion]] datum pattern frame))

                  ([[fetch-assertions]] pattern frame)))

</details>

```scheme
(define (find-assertions pattern frame)

  (stream-flatmap (lambda (datum)

                    (check-an-assertion datum pattern frame))

                  (fetch-assertions pattern frame)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.3/p3 -->

## 4.4.4.3 · Check-an-assertion takes as

> [!summary] Takeaway
> Check-an-assertion takes as arguments a pattern, a data object (assertion), and a frame and returns either a one-element stream containing the extended frame or the-empty-stream if the match fails.

**Key:** Check-an-assertion takes as arguments a pattern, a data object (assertion), and a frame and returns either a one-element stream containing the extended frame or the-empty-stream if the match fails. The source illustrates check-an-assertion takes as.

<details><summary>Brief (verbatim)</summary>

- Check-an-assertion takes as arguments a pattern, a data object (assertion), and a frame and returns either a one-element stream containing the extended frame or the-empty-stream if the match fails.

</details>

<details><summary>Full source</summary>

[[Check-an-assertion]] takes as arguments a pattern, a [[data]] object
(assertion), [[and]] a frame [[and]] returns [[either]] a [[one]]-element [[stream]]
containing the extended frame or [[the-empty-stream]] if the match
fails.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p4 -->

## 4.4.4.3 · define (check-an-assertion assertion

> [!summary] Takeaway
> (define (check-an-assertion assertion query-pat query-frame) (let ((match-result (pattern-match query-pat assertion query-frame))) (if (eq? match-result 'failed) the-empty-stream (singleton-stream match-result))))

**Key:** (define (check-an-assertion assertion query-pat query-frame) (let ((match-result (pattern-match query-pat assertion query-frame))) (if (eq? match-result 'failed) the-empty-stream (singleton-stream match-result)))) The source illustrates define (check-an-assertion assertion.

<details><summary>Brief (verbatim)</summary>

- (define (check-an-assertion assertion query-pat query-frame) (let ((match-result (pattern-match query-pat assertion query-frame))) (if (eq? match-result 'failed) the-empty-stream (singleton-stream match-result))))

</details>

<details><summary>Full source</summary>

(define ([[check-an-assertion]] assertion [[query]]-pat [[query]]-frame)

  ([[let]] (([[match-result]]

         ([[pattern-match]] [[query]]-pat assertion [[query]]-frame)))

    (if (eq? [[match-result]] 'failed)

        [[the-empty-stream]]

        ([[singleton-stream]] [[match-result]]))))

</details>

```scheme
(define (check-an-assertion assertion query-pat query-frame)

  (let ((match-result

         (pattern-match query-pat assertion query-frame)))

    (if (eq? match-result 'failed)

        the-empty-stream

        (singleton-stream match-result))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.3/p5 -->

## 4.4.4.3 · The basic pattern

> [!summary] Takeaway
> The basic pattern matcher returns either the symbol failed or an extension of the given frame.

**Key:** The basic pattern matcher returns either the symbol failed or an extension of the given frame. The basic idea of the matcher is to check the pattern against the data, element by element, accumulating bindings for the pattern variables.

<details><summary>Brief (verbatim)</summary>

- The basic pattern matcher returns either the symbol failed or an extension of the given frame.
- The basic idea of the matcher is to check the pattern against the data, element by element, accumulating bindings for the pattern variables.

</details>

<details><summary>Full source</summary>

The basic pattern matcher returns [[either]] the symbol failed or an
extension of the [[given]] frame.  The basic idea of the matcher is to
[[check]] the pattern against the [[data]], element by element, accumulating
bindings for the pattern variables.  If the pattern [[and]] the [[data]]
object [[are]] the same, the match succeeds [[and]] we return the frame of
bindings accumulated so far.  [[Otherwise]], if the pattern is a variable
we [[extend]] the current frame by binding the variable to the [[data]], so
long as this is consistent with the bindings [[already]] in the frame.  If
the pattern [[and]] the [[data]] [[are]] [[both]] [[pairs]], we (recursively) match the car of the pattern against the car of the [[data]] to [[produce]]
a frame; in this frame we then match the cdr of the pattern
against the cdr of the [[data]].  If none of these cases [[are]]
applicable, the match fails [[and]] we return the symbol failed .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p6 -->

## 4.4.4.3 · define (pattern-match pat

> [!summary] Takeaway
> (define (pattern-match pat dat frame) (cond ((eq? frame 'failed) 'failed) ((equal? pat dat) frame) ((var? pat) (extend-if-consistent pat dat frame)) ((and (pair? pat) (pair? dat)) (pattern-match (cdr pat) (cdr dat) (pattern-match (car pat) (car dat) frame))) (else 'failed)))

**Key:** (define (pattern-match pat dat frame) (cond ((eq? frame 'failed) 'failed) ((equal? pat dat) frame) ((var? pat) (extend-if-consistent pat dat frame)) ((and (pair? pat) (pair? dat)) (pattern-match (cdr pat) (cdr dat) (pattern-match (car pat) (car dat) frame))) (else 'failed))) The source illustrates define (pattern-match pat.

<details><summary>Brief (verbatim)</summary>

- (define (pattern-match pat dat frame) (cond ((eq? frame 'failed) 'failed) ((equal? pat dat) frame) ((var? pat) (extend-if-consistent pat dat frame)) ((and (pair? pat) (pair? dat)) (pattern-match (cdr pat) (cdr dat) (pattern-match (car pat) (car dat) frame))) (else 'failed)))

</details>

<details><summary>Full source</summary>

(define ([[pattern-match]] pat dat frame)

  (cond ((eq? frame 'failed) 'failed)

        ((equal? pat dat) frame)

        ((var? pat) ([[extend-if-consistent]] pat dat frame))

        (([[and]] (pair? pat) (pair? dat))

         ([[pattern-match]] (cdr pat)

                        (cdr dat)

                        ([[pattern-match]] (car pat)

                                       (car dat)

                                       frame)))

        ([[else]] 'failed)))

</details>

```scheme
(define (pattern-match pat dat frame)

  (cond ((eq? frame 'failed) 'failed)

        ((equal? pat dat) frame)

        ((var? pat) (extend-if-consistent pat dat frame))

        ((and (pair? pat) (pair? dat))

         (pattern-match (cdr pat)

                        (cdr dat)

                        (pattern-match (car pat)

                                       (car dat)

                                       frame)))

        (else 'failed)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.3/p7 -->

## 4.4.4.3 · Here is the

> [!summary] Takeaway
> Here is the procedure that extends a frame by adding a new binding, if this is consistent with the bindings already in the frame:

**Key:** Here is the procedure that extends a frame by adding a new binding, if this is consistent with the bindings already in the frame: The source illustrates here is the.

<details><summary>Brief (verbatim)</summary>

- Here is the procedure that extends a frame by adding a new binding, if this is consistent with the bindings already in the frame:

</details>

<details><summary>Full source</summary>

[[Here]] is the procedure that extends a frame by adding a new binding, if
this is consistent with the bindings [[already]] in the frame:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p8 -->

## 4.4.4.3 · define (extend-if-consistent var

> [!summary] Takeaway
> (define (extend-if-consistent var dat frame) (let ((binding (binding-in-frame var frame))) (if binding (pattern-match (binding-value binding) dat frame) (extend var dat frame))))

**Key:** (define (extend-if-consistent var dat frame) (let ((binding (binding-in-frame var frame))) (if binding (pattern-match (binding-value binding) dat frame) (extend var dat frame)))) The source illustrates define (extend-if-consistent var.

<details><summary>Brief (verbatim)</summary>

- (define (extend-if-consistent var dat frame) (let ((binding (binding-in-frame var frame))) (if binding (pattern-match (binding-value binding) dat frame) (extend var dat frame))))

</details>

<details><summary>Full source</summary>

(define ([[extend-if-consistent]] var dat frame)

  ([[let]] ((binding ([[binding-in-frame]] var frame)))

    (if binding

        ([[pattern-match]] ([[binding-value]] binding) dat frame)

        ([[extend]] var dat frame))))

</details>

```scheme
(define (extend-if-consistent var dat frame)

  (let ((binding (binding-in-frame var frame)))

    (if binding

        (pattern-match (binding-value binding) dat frame)

        (extend var dat frame))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.3/p9 -->

## 4.4.4.3 · If there is

> [!summary] Takeaway
> If there is no binding for the variable in the frame, we simply add the binding of the variable to the data.

**Key:** If there is no binding for the variable in the frame, we simply add the binding of the variable to the data. Otherwise we match, in the frame, the data against the value of the variable in the frame.

<details><summary>Brief (verbatim)</summary>

- If there is no binding for the variable in the frame, we simply add the binding of the variable to the data.
- Otherwise we match, in the frame, the data against the value of the variable in the frame.

</details>

<details><summary>Full source</summary>

If there is no binding for the variable in the frame, we simply [[add]]
the binding of the variable to the [[data]].  [[Otherwise]] we match, in the
frame, the [[data]] against the value of the variable in the frame.  If
the stored value contains only constants, as it must if it was stored
during pattern matching by [[extend-if-consistent]] , then the match
simply tests whether the stored [[and]] new values [[are]] the same.  If so,
it returns the unmodified frame; if not, it returns a [[failure]]
indication.  The stored value may, however, contain pattern variables
if it was stored during unification ([[see]] [[section]] 4.4.4.4 ).
The [[recursive]] match of the stored pattern against the new [[data]] will [[add]] or
[[check]] bindings for the variables in this pattern.  For example,
[[suppose]] we have a frame in which ?x is bound to (f ?y) [[and]] ?y is unbound, [[and]] we wish to [[augment]] this frame by a binding of ?x to (f b) .  We look up ?x [[and]] [[find]] that it is
bound to (f ?y) .  This leads us to match (f ?y) against
the proposed new value (f b) in the same frame.  [[Eventually]]
this match extends the frame by adding a binding of ?y to b . ?X remains bound to (f ?y) .  We never [[modify]] a stored
binding [[and]] we never store more than [[one]] binding for a [[given]] variable.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p10 -->

## 4.4.4.3 · The procedures used

> [!summary] Takeaway
> The procedures used by extend-if-consistent to manipulate bindings are defined in section 4.4.4.8 .

**Key:** The procedures used by extend-if-consistent to manipulate bindings are defined in section 4.4.4.8 . The source illustrates the procedures used.

<details><summary>Brief (verbatim)</summary>

- The procedures used by extend-if-consistent to manipulate bindings are defined in section 4.4.4.8 .

</details>

<details><summary>Full source</summary>

The [[procedures]] used by [[extend-if-consistent]] to manipulate
bindings [[are]] defined in [[section]] 4.4.4.8 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p11 -->

## 4.4.4.3 · If a pattern

> [!summary] Takeaway
> If a pattern contains a dot followed by a pattern variable, the pattern variable matches the rest of the data list (rather than the next element of the data list), just as one would expect with the dotted-tail notation described in exercise 2.20 .

**Key:** If a pattern contains a dot followed by a pattern variable, the pattern variable matches the rest of the data list (rather than the next element of the data list), just as one would expect with the dotted-tail notation described in exercise 2.20 . Although the pattern matcher we have just implemented doesn't look for dots, it does behave as we want.

<details><summary>Brief (verbatim)</summary>

- If a pattern contains a dot followed by a pattern variable, the pattern variable matches the rest of the data list (rather than the next element of the data list), just as one would expect with the dotted-tail notation described in exercise 2.20 .
- Although the pattern matcher we have just implemented doesn't look for dots, it does behave as we want.

</details>

<details><summary>Full source</summary>

If a pattern contains a dot followed by a pattern variable, the
pattern variable matches the rest of the [[data]] [[list]] ([[rather]] than the
[[next]] element of the [[data]] [[list]]), [[just]] as [[one]] would expect with the
[[dotted-tail]] notation described in exercise 2.20 .
[[Although]] the pattern matcher we have [[just]] implemented doesn't look for
dots, it [[does]] behave as we want.  This is because the [[Lisp]] [[read]] primitive, which is used by [[query-driver-loop]] to [[read]] the [[query]]
[[and]] represent it as a [[list]] structure, treats dots in a special way.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p12 -->

## 4.4.4.3 · When read sees

> [!summary] Takeaway
> When read sees a dot, instead of making the next item be the next element of a list (the car of a cons whose cdr will be the rest of the list) it makes the next item be the cdr of the list structure.

**Key:** When read sees a dot, instead of making the next item be the next element of a list (the car of a cons whose cdr will be the rest of the list) it makes the next item be the cdr of the list structure. For example, the list structure produced by read for the pattern (computer ?type) could be constructed by evaluating the expression (cons 'computer (cons '?type '())) , and that for (computer . ?type) could be constructed by evaluating the expression (cons 'computer '?type) .

<details><summary>Brief (verbatim)</summary>

- When read sees a dot, instead of making the next item be the next element of a list (the car of a cons whose cdr will be the rest of the list) it makes the next item be the cdr of the list structure.
- For example, the list structure produced by read for the pattern (computer ?type) could be constructed by evaluating the expression (cons 'computer (cons '?type '())) , and that for (computer . ?type) could be constructed by evaluating the expression (cons 'computer '?type) .

</details>

<details><summary>Full source</summary>

When [[read]] sees a dot, [[instead]] of making the [[next]] item be the
[[next]] element of a [[list]] (the car of a [[cons]] whose cdr will be the rest of the [[list]]) it makes the [[next]] item be the cdr of the [[list]] structure.  For example, the [[list]] structure produced by [[read]] for the pattern ([[computer]] ?[[type]]) could be constructed
by evaluating the expression ([[cons]] '[[computer]] ([[cons]] '?[[type]] '())) ,
[[and]] that for ([[computer]] . ?[[type]]) could be constructed by
evaluating the expression ([[cons]] '[[computer]] '?[[type]]) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.3/p13 -->

## 4.4.4.3 · Thus, as pattern-match

> [!summary] Takeaway
> Thus, as pattern-match recursively compares car s and cdr s of a data list and a pattern that had a dot, it eventually matches the variable after the dot (which is a cdr of the pattern) against a sublist of the data list, binding the variable to that list.

**Key:** Thus, as pattern-match recursively compares car s and cdr s of a data list and a pattern that had a dot, it eventually matches the variable after the dot (which is a cdr of the pattern) against a sublist of the data list, binding the variable to that list. For example, matching the pattern (computer . ?type) against (computer programmer trainee) will match ?type against the list (programmer trainee) .

<details><summary>Brief (verbatim)</summary>

- Thus, as pattern-match recursively compares car s and cdr s of a data list and a pattern that had a dot, it eventually matches the variable after the dot (which is a cdr of the pattern) against a sublist of the data list, binding the variable to that list.
- For example, matching the pattern (computer . ?type) against (computer programmer trainee) will match ?type against the list (programmer trainee) .

</details>

<details><summary>Full source</summary>

Thus, as [[pattern-match]] recursively compares car s [[and]] cdr s of a [[data]] [[list]] [[and]] a pattern that had a dot, it [[eventually]]
matches the variable after the dot (which is a cdr of the
pattern) against a sublist of the [[data]] [[list]], binding the variable to
that [[list]].  For example, matching the pattern ([[computer]] . ?[[type]]) against ([[computer]] programmer trainee) will match ?[[type]] against the
[[list]] (programmer trainee) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p1 -->

## 4.4.4.4 · Apply-rules is the

> [!summary] Takeaway
> Apply-rules is the rule analog of find-assertions (section 4.4.4.3 ).

**Key:** Apply-rules is the rule analog of find-assertions (section 4.4.4.3 ). It takes as input a pattern and a frame, and it forms a stream of extension frames by applying rules from the data base.

<details><summary>Brief (verbatim)</summary>

- Apply-rules is the rule analog of find-assertions (section 4.4.4.3 ).
- It takes as input a pattern and a frame, and it forms a stream of extension frames by applying rules from the data base.

</details>

<details><summary>Full source</summary>

[[Apply-rules]] is the [[rule]] analog of [[find-assertions]] ([[section]] 4.4.4.3 ).  It
takes as input a pattern [[and]] a frame, [[and]] it forms a [[stream]] of
extension [[frames]] by [[applying]] [[rules]] from the [[data]] base. [[Stream-flatmap]] maps [[apply-a-rule]] down the [[stream]] of possibly
applicable [[rules]] (selected by [[fetch-rules]] , [[section]] 4.4.4.5 )
[[and]] combines the resulting [[streams]] of [[frames]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p2 -->

## 4.4.4.4 · define (apply-rules pattern

> [!summary] Takeaway
> (define (apply-rules pattern frame) (stream-flatmap (lambda (rule) (apply-a-rule rule pattern frame)) (fetch-rules pattern frame)))

**Key:** (define (apply-rules pattern frame) (stream-flatmap (lambda (rule) (apply-a-rule rule pattern frame)) (fetch-rules pattern frame))) The source illustrates define (apply-rules pattern.

<details><summary>Brief (verbatim)</summary>

- (define (apply-rules pattern frame) (stream-flatmap (lambda (rule) (apply-a-rule rule pattern frame)) (fetch-rules pattern frame)))

</details>

<details><summary>Full source</summary>

(define ([[apply-rules]] pattern frame)

  ([[stream-flatmap]] (lambda ([[rule]])

                    ([[apply-a-rule]] [[rule]] pattern frame))

                  ([[fetch-rules]] pattern frame)))

</details>

```scheme
(define (apply-rules pattern frame)

  (stream-flatmap (lambda (rule)

                    (apply-a-rule rule pattern frame))

                  (fetch-rules pattern frame)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.4/p3 -->

## 4.4.4.4 · Apply-a-rule applies rules

> [!summary] Takeaway
> Apply-a-rule applies rules using the method outlined in section 4.4.2 .

**Key:** Apply-a-rule applies rules using the method outlined in section 4.4.2 . It first augments its argument frame by unifying the rule conclusion with the pattern in the given frame.

<details><summary>Brief (verbatim)</summary>

- Apply-a-rule applies rules using the method outlined in section 4.4.2 .
- It first augments its argument frame by unifying the rule conclusion with the pattern in the given frame.

</details>

<details><summary>Full source</summary>

[[Apply-a-rule]] applies [[rules]] [[using]] the method outlined in
[[section]] 4.4.2 .  It first augments [[its]] [[argument]]
frame by unifying the [[rule]] conclusion with the pattern in the [[given]]
frame.  If this succeeds, it evaluates the [[rule]] body in this new
frame.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p4 -->

## 4.4.4.4 · Before any of

> [!summary] Takeaway
> Before any of this happens, however, the program renames all the variables in the rule with unique new names.

**Key:** Before any of this happens, however, the program renames all the variables in the rule with unique new names. The reason for this is to prevent the variables for different rule applications from becoming confused with each other.

<details><summary>Brief (verbatim)</summary>

- Before any of this happens, however, the program renames all the variables in the rule with unique new names.
- The reason for this is to prevent the variables for different rule applications from becoming confused with each other.

</details>

<details><summary>Full source</summary>

[[Before]] [[any]] of this happens, however, the program renames all the
variables in the [[rule]] with [[unique]] new names.  The reason for this is
to prevent the variables for different [[rule]] applications from becoming
confused with each other.  For instance, if [[two]] [[rules]] [[both]] [[use]] a
variable named ?x , then each [[one]] may [[add]] a binding for ?x to the frame when it is applied.  These [[two]] ?x 's have nothing to
do with each other, [[and]] we should not be fooled into thinking that the
[[two]] bindings must be consistent.  [[Rather]] than rename variables, we
could [[devise]] a more clever environment structure; however, the
renaming approach we have chosen [[here]] is the most straightforward,
[[even]] if not the most efficient.  ([[See]]
exercise 4.79 .)  [[Here]] is the [[apply-a-rule]] procedure:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p5 -->

## 4.4.4.4 · define (apply-a-rule rule

> [!summary] Takeaway
> (define (apply-a-rule rule query-pattern query-frame) (let ((clean-rule (rename-variables-in rule))) (let ((unify-result (unify-match query-pattern (conclusion clean-rule) query-frame))) (if (eq? unify-result 'failed) the-empty-stream (qeval (rule-body clean-rule) (singleton-stream unify-result))))))

**Key:** (define (apply-a-rule rule query-pattern query-frame) (let ((clean-rule (rename-variables-in rule))) (let ((unify-result (unify-match query-pattern (conclusion clean-rule) query-frame))) (if (eq? unify-result 'failed) the-empty-stream (qeval (rule-body clean-rule) (singleton-stream unify-result)))))) The source illustrates define (apply-a-rule rule.

<details><summary>Brief (verbatim)</summary>

- (define (apply-a-rule rule query-pattern query-frame) (let ((clean-rule (rename-variables-in rule))) (let ((unify-result (unify-match query-pattern (conclusion clean-rule) query-frame))) (if (eq? unify-result 'failed) the-empty-stream (qeval (rule-body clean-rule) (singleton-stream unify-result))))))

</details>

<details><summary>Full source</summary>

(define ([[apply-a-rule]] [[rule]] [[query]]-pattern [[query]]-frame)

  ([[let]] (([[clean-rule]] (rename-variables-in [[rule]])))

    ([[let]] ((unify-result

           ([[unify-match]] [[query]]-pattern

                        (conclusion [[clean-rule]])

                        [[query]]-frame)))

      (if (eq? unify-result 'failed)

          [[the-empty-stream]]

          (qeval ([[rule-body]] [[clean-rule]])

                 ([[singleton-stream]] unify-result))))))

</details>

```scheme
(define (apply-a-rule rule query-pattern query-frame)

  (let ((clean-rule (rename-variables-in rule)))

    (let ((unify-result

           (unify-match query-pattern

                        (conclusion clean-rule)

                        query-frame)))

      (if (eq? unify-result 'failed)

          the-empty-stream

          (qeval (rule-body clean-rule)

                 (singleton-stream unify-result))))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.4/p6 -->

## 4.4.4.4 · The selectors rule-body

> [!summary] Takeaway
> The selectors rule-body and conclusion that extract parts of a rule are defined in section 4.4.4.7 .

**Key:** The selectors rule-body and conclusion that extract parts of a rule are defined in section 4.4.4.7 . The source illustrates the selectors rule-body.

<details><summary>Brief (verbatim)</summary>

- The selectors rule-body and conclusion that extract parts of a rule are defined in section 4.4.4.7 .

</details>

<details><summary>Full source</summary>

The selectors [[rule-body]] [[and]] conclusion that extract parts
of a [[rule]] [[are]] defined in [[section]] 4.4.4.7 .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p7 -->

## 4.4.4.4 · We generate unique

> [!summary] Takeaway
> We generate unique variable names by associating a unique identifier (such as a number) with each rule application and combining this identifier with the original variable names.

**Key:** We generate unique variable names by associating a unique identifier (such as a number) with each rule application and combining this identifier with the original variable names. For example, if the rule-application identifier is 7, we might change each ?x in the rule to ?x-7 and each ?y in the rule to ?y-7 . ( Make-new-variable and new-rule-application-id are included with the syntax procedures in section 4.4.4.7 .)

<details><summary>Brief (verbatim)</summary>

- We generate unique variable names by associating a unique identifier (such as a number) with each rule application and combining this identifier with the original variable names.
- For example, if the rule-application identifier is 7, we might change each ?x in the rule to ?x-7 and each ?y in the rule to ?y-7 . ( Make-new-variable and new-rule-application-id are included with the syntax procedures in section 4.4.4.7 .)

</details>

<details><summary>Full source</summary>

We generate [[unique]] variable names by associating a [[unique]] identifier
(such as a number) with each [[rule]] [[application]] [[and]] [[combining]] this
identifier with the original variable names.  For example, if the
[[rule]]-[[application]] identifier is 7, we might [[change]] each ?x in
the [[rule]] to ?x-7 [[and]] each ?y in the [[rule]] to ?y-7 .
( [[Make-new-variable]] [[and]] [[new-rule-application-id]] [[are]]
included with the syntax [[procedures]] in [[section]] 4.4.4.7 .)

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p8 -->

## 4.4.4.4 · define (rename-variables-in rule

> [!summary] Takeaway
> (define (rename-variables-in rule) (let ((rule-application-id (new-rule-application-id))) (define (tree-walk exp) (cond ((var? exp) (make-new-variable exp rule-application-id)) ((pair? exp) (cons (tree-walk (car exp)) (tree-walk (cdr exp)))) (else exp))) (tree-walk rule)))

**Key:** (define (rename-variables-in rule) (let ((rule-application-id (new-rule-application-id))) (define (tree-walk exp) (cond ((var? exp) (make-new-variable exp rule-application-id)) ((pair? exp) (cons (tree-walk (car exp)) (tree-walk (cdr exp)))) (else exp))) (tree-walk rule))) The source illustrates define (rename-variables-in rule.

<details><summary>Brief (verbatim)</summary>

- (define (rename-variables-in rule) (let ((rule-application-id (new-rule-application-id))) (define (tree-walk exp) (cond ((var? exp) (make-new-variable exp rule-application-id)) ((pair? exp) (cons (tree-walk (car exp)) (tree-walk (cdr exp)))) (else exp))) (tree-walk rule)))

</details>

<details><summary>Full source</summary>

(define (rename-variables-in [[rule]])

  ([[let]] (([[rule]]-[[application]]-id ([[new-rule-application-id]])))

    (define (tree-walk [[exp]])

      (cond ((var? [[exp]])

             ([[make-new-variable]] [[exp]] [[rule]]-[[application]]-id))

            ((pair? [[exp]])

             ([[cons]] (tree-walk (car [[exp]]))

                   (tree-walk (cdr [[exp]]))))

            ([[else]] [[exp]])))

    (tree-walk [[rule]])))

</details>

```scheme
(define (rename-variables-in rule)

  (let ((rule-application-id (new-rule-application-id)))

    (define (tree-walk exp)

      (cond ((var? exp)

             (make-new-variable exp rule-application-id))

            ((pair? exp)

             (cons (tree-walk (car exp))

                   (tree-walk (cdr exp))))

            (else exp)))

    (tree-walk rule)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.4/p9 -->

## 4.4.4.4 · The unification algorithm

> [!summary] Takeaway
> The unification algorithm is implemented as a procedure that takes as inputs two patterns and a frame and returns either the extended frame or the symbol failed .

**Key:** The unification algorithm is implemented as a procedure that takes as inputs two patterns and a frame and returns either the extended frame or the symbol failed . The unifier is like the pattern matcher except that it is symmetrical – variables are allowed on both sides of the match.

<details><summary>Brief (verbatim)</summary>

- The unification algorithm is implemented as a procedure that takes as inputs two patterns and a frame and returns either the extended frame or the symbol failed .
- The unifier is like the pattern matcher except that it is symmetrical – variables are allowed on both sides of the match.

</details>

<details><summary>Full source</summary>

The unification [[algorithm]] is implemented as a procedure that takes as
inputs [[two]] patterns [[and]] a frame [[and]] returns [[either]] the extended frame
or the symbol failed .
The unifier is [[like]] the pattern matcher except that it is
symmetrical – variables [[are]] allowed on [[both]] sides of the match. [[Unify-match]] is basically the same as [[pattern-match]] ,
except that there is extra code (marked “ *** ” below) to handle
the case where the object on the right side of the match is a variable.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p10 -->

## 4.4.4.4 · define (unify-match p1

> [!summary] Takeaway
> (define (unify-match p1 p2 frame) (cond ((eq? frame 'failed) 'failed) ((equal? p1 p2) frame) ((var? p1) (extend-if-possible p1 p2 frame)) ((var? p2) (extend-if-possible p2 p1 frame)) ; *** ((and (pair? p1) (pair? p2)) (unify-match (cdr p1) (cdr p2) (unify-match (car p1) (car p2) frame))) (else 'failed)))

**Key:** (define (unify-match p1 p2 frame) (cond ((eq? frame 'failed) 'failed) ((equal? p1 p2) frame) ((var? p1) (extend-if-possible p1 p2 frame)) ((var? p2) (extend-if-possible p2 p1 frame)) ; *** ((and (pair? p1) (pair? p2)) (unify-match (cdr p1) (cdr p2) (unify-match (car p1) (car p2) frame))) (else 'failed))) The source illustrates define (unify-match p1.

<details><summary>Brief (verbatim)</summary>

- (define (unify-match p1 p2 frame) (cond ((eq? frame 'failed) 'failed) ((equal? p1 p2) frame) ((var? p1) (extend-if-possible p1 p2 frame)) ((var? p2) (extend-if-possible p2 p1 frame)) ; *** ((and (pair? p1) (pair? p2)) (unify-match (cdr p1) (cdr p2) (unify-match (car p1) (car p2) frame))) (else 'failed)))

</details>

<details><summary>Full source</summary>

(define ([[unify-match]] p1 p2 frame)

  (cond ((eq? frame 'failed) 'failed)

        ((equal? p1 p2) frame)

        ((var? p1) ([[extend-if-possible]] p1 p2 frame))

        ((var? p2) ([[extend-if-possible]] p2 p1 frame))  ; ***

        (([[and]] (pair? p1) (pair? p2))

         ([[unify-match]] (cdr p1)

                      (cdr p2)

                      ([[unify-match]] (car p1)

                                   (car p2)

                                   frame)))

        ([[else]] 'failed)))

</details>

```scheme
(define (unify-match p1 p2 frame)

  (cond ((eq? frame 'failed) 'failed)

        ((equal? p1 p2) frame)

        ((var? p1) (extend-if-possible p1 p2 frame))

        ((var? p2) (extend-if-possible p2 p1 frame))  ; ***

        ((and (pair? p1) (pair? p2))

         (unify-match (cdr p1)

                      (cdr p2)

                      (unify-match (car p1)

                                   (car p2)

                                   frame)))

        (else 'failed)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.4/p11 -->

## 4.4.4.4 · In unification, as

> [!summary] Takeaway
> In unification, as in one-sided pattern matching, we want to accept a proposed extension of the frame only if it is consistent with existing bindings.

**Key:** In unification, as in one-sided pattern matching, we want to accept a proposed extension of the frame only if it is consistent with existing bindings. The procedure extend-if-possible used in unification is the same as the extend-if-consistent used in pattern matching except for two special checks, marked “ *** ” in the program below.

<details><summary>Brief (verbatim)</summary>

- In unification, as in one-sided pattern matching, we want to accept a proposed extension of the frame only if it is consistent with existing bindings.
- The procedure extend-if-possible used in unification is the same as the extend-if-consistent used in pattern matching except for two special checks, marked “ *** ” in the program below.

</details>

<details><summary>Full source</summary>

In unification, as in [[one]]-sided pattern matching, we want to accept a
proposed extension of the frame only if it is consistent with existing
bindings.  The procedure [[extend-if-possible]] used in unification
is the same as the [[extend-if-consistent]] used in pattern matching
except for [[two]] special checks, marked “ *** ” in the program
below.  In the first case, if the variable we [[are]] trying to match is
not bound, [[but]] the value we [[are]] trying to match it with
is itself a (different) variable, it is
necessary to [[check]] to [[see]] if the value is bound, [[and]] if so, to match
[[its]] value.  If [[both]] parties to the match [[are]] unbound, we may bind
[[either]] to the other.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p12 -->

## 4.4.4.4 · The second check

> [!summary] Takeaway
> The second check deals with attempts to bind a variable to a pattern that includes that variable.

**Key:** The second check deals with attempts to bind a variable to a pattern that includes that variable. Such a situation can occur whenever a variable is repeated in both patterns.

<details><summary>Brief (verbatim)</summary>

- The second check deals with attempts to bind a variable to a pattern that includes that variable.
- Such a situation can occur whenever a variable is repeated in both patterns.

</details>

<details><summary>Full source</summary>

The second [[check]] deals with attempts to bind a variable to a pattern
that includes that variable.  Such a situation can occur whenever a
variable is repeated in [[both]] patterns.  Consider, for example,
unifying the [[two]] patterns (?x ?x) [[and]] (?y
< expression involving ?y >) in a frame where [[both]] ?x [[and]] ?y [[are]] unbound.  First ?x is matched
against ?y , making a binding of ?x to ?y .  [[Next]], the same ?x is matched against the [[given]] expression
involving ?y .
[[Since]] ?x is [[already]] bound to ?y , this
results in matching ?y against the expression.
If we [[think]] of the
unifier as finding a set of values for the pattern variables that [[make]]
the patterns the same, then these patterns imply instructions to [[find]]
a ?y such that ?y is equal to the expression involving ?y .
There is no general method for solving such
equations, so we reject such bindings; these cases [[are]] recognized by
the predicate [[depends-on]]? . 80 On the other hand, we do not want to reject attempts
to bind a variable to itself.  For example, consider unifying (?x ?x) [[and]] (?y ?y) .  The second attempt to bind ?x to ?y matches ?y (the stored value of ?x ) against ?y (the new value of ?x ).  This is taken care of by the equal? clause
of [[unify-match]] .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p13 -->

## 4.4.4.4 · define (extend-if-possible var

> [!summary] Takeaway
> (define (extend-if-possible var val frame) (let ((binding (binding-in-frame var frame))) (cond (binding (unify-match (binding-value binding) val frame)) ((var? val) ; *** (let ((binding (binding-in-frame val frame))) (if binding (unify-match var (binding-value binding) frame) (extend var val frame)))) ((depends-on? val var frame) ; *** 'failed) (else (extend var val frame)))))

**Key:** (define (extend-if-possible var val frame) (let ((binding (binding-in-frame var frame))) (cond (binding (unify-match (binding-value binding) val frame)) ((var? val) ; *** (let ((binding (binding-in-frame val frame))) (if binding (unify-match var (binding-value binding) frame) (extend var val frame)))) ((depends-on? val var frame) ; *** 'failed) (else (extend var val frame))))) The source illustrates define (extend-if-possible var.

<details><summary>Brief (verbatim)</summary>

- (define (extend-if-possible var val frame) (let ((binding (binding-in-frame var frame))) (cond (binding (unify-match (binding-value binding) val frame)) ((var? val) ; *** (let ((binding (binding-in-frame val frame))) (if binding (unify-match var (binding-value binding) frame) (extend var val frame)))) ((depends-on? val var frame) ; *** 'failed) (else (extend var val frame)))))

</details>

<details><summary>Full source</summary>

(define ([[extend-if-possible]] var val frame)

  ([[let]] ((binding ([[binding-in-frame]] var frame)))

    (cond (binding

           ([[unify-match]]

            ([[binding-value]] binding) val frame))

          ((var? val)                      ; ***

           ([[let]] ((binding ([[binding-in-frame]] val frame)))

             (if binding

                 ([[unify-match]]

                  var ([[binding-value]] binding) frame)

                 ([[extend]] var val frame))))

          (([[depends-on]]? val var frame)     ; ***

           'failed)

          ([[else]] ([[extend]] var val frame)))))

</details>

```scheme
(define (extend-if-possible var val frame)

  (let ((binding (binding-in-frame var frame)))

    (cond (binding

           (unify-match

            (binding-value binding) val frame))

          ((var? val)                      ; ***

           (let ((binding (binding-in-frame val frame)))

             (if binding

                 (unify-match

                  var (binding-value binding) frame)

                 (extend var val frame))))

          ((depends-on? val var frame)     ; ***

           'failed)

          (else (extend var val frame)))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.4/p14 -->

## 4.4.4.4 · Depends-on? is a

> [!summary] Takeaway
> Depends-on? is a predicate that tests whether an expression proposed to be the value of a pattern variable depends on the variable.

**Key:** Depends-on? is a predicate that tests whether an expression proposed to be the value of a pattern variable depends on the variable. This must be done relative to the current frame because the expression may contain occurrences of a variable that already has a value that depends on our test variable.

<details><summary>Brief (verbatim)</summary>

- Depends-on? is a predicate that tests whether an expression proposed to be the value of a pattern variable depends on the variable.
- This must be done relative to the current frame because the expression may contain occurrences of a variable that already has a value that depends on our test variable.

</details>

<details><summary>Full source</summary>

[[Depends-on]]? is a predicate that tests whether an expression
proposed to be the value of a pattern variable depends on the variable.
This must be done relative to the current frame because the expression
may contain occurrences of a variable that [[already]] has a value that
depends on [[our]] [[test]] variable.  The structure of [[depends-on]]? is a
simple [[recursive]] tree walk in which we substitute for the values of
variables whenever necessary.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.4/p15 -->

## 4.4.4.4 · define (depends-on? exp

> [!summary] Takeaway
> (define (depends-on? exp var frame) (define (tree-walk e) (cond ((var? e) (if (equal? var e) true (let ((b (binding-in-frame e frame))) (if b (tree-walk (binding-value b)) false)))) ((pair? e) (or (tree-walk (car e)) (tree-walk (cdr e)))) (else false))) (tree-walk exp))

**Key:** (define (depends-on? exp var frame) (define (tree-walk e) (cond ((var? e) (if (equal? var e) true (let ((b (binding-in-frame e frame))) (if b (tree-walk (binding-value b)) false)))) ((pair? e) (or (tree-walk (car e)) (tree-walk (cdr e)))) (else false))) (tree-walk exp)) The source illustrates define (depends-on? exp.

<details><summary>Brief (verbatim)</summary>

- (define (depends-on? exp var frame) (define (tree-walk e) (cond ((var? e) (if (equal? var e) true (let ((b (binding-in-frame e frame))) (if b (tree-walk (binding-value b)) false)))) ((pair? e) (or (tree-walk (car e)) (tree-walk (cdr e)))) (else false))) (tree-walk exp))

</details>

<details><summary>Full source</summary>

(define ([[depends-on]]? [[exp]] var frame)

  (define (tree-walk e)

    (cond ((var? e)

           (if (equal? var e)

               true

               ([[let]] ((b ([[binding-in-frame]] e frame)))

                 (if b

                     (tree-walk ([[binding-value]] b))

                     false))))

          ((pair? e)

           (or (tree-walk (car e))

               (tree-walk (cdr e))))

          ([[else]] false)))

  (tree-walk [[exp]]))

</details>

```scheme
(define (depends-on? exp var frame)

  (define (tree-walk e)

    (cond ((var? e)

           (if (equal? var e)

               true

               (let ((b (binding-in-frame e frame)))

                 (if b

                     (tree-walk (binding-value b))

                     false))))

          ((pair? e)

           (or (tree-walk (car e))

               (tree-walk (cdr e))))

          (else false)))

  (tree-walk exp))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p1 -->

## 4.4.4.5 · One important problem

> [!summary] Takeaway
> One important problem in designing logic programming languages is that of arranging things so that as few irrelevant data-base entries as possible will be examined in checking a given pattern.

**Key:** One important problem in designing logic programming languages is that of arranging things so that as few irrelevant data-base entries as possible will be examined in checking a given pattern. In our system, in addition to storing all assertions in one big stream, we store all assertions whose car s are constant symbols in separate streams, in a table indexed by the symbol.

<details><summary>Brief (verbatim)</summary>

- One important problem in designing logic programming languages is that of arranging things so that as few irrelevant data-base entries as possible will be examined in checking a given pattern.
- In our system, in addition to storing all assertions in one big stream, we store all assertions whose car s are constant symbols in separate streams, in a table indexed by the symbol.

</details>

<details><summary>Full source</summary>

[[One]] important problem in designing [[logic]] programming languages is that
of arranging things so that as few irrelevant [[data-base]] entries as
possible will be examined in checking a [[given]] pattern.  In [[our]]
system, in [[addition]] to storing all assertions in [[one]] big [[stream]],
we store all assertions whose car s [[are]] [[constant]] symbols
in separate [[streams]], in a table indexed by the symbol.  To fetch an
assertion that may match a pattern, we first [[check]] to [[see]] if the car of the pattern is a [[constant]] symbol.  If so, we return (to be
tested [[using]] the matcher) all the stored assertions that have the same car .  If the pattern's car is not a [[constant]] symbol, we
return all the stored assertions.  [[Cleverer]] methods could also take
advantage of information in the frame, or [[try]] also to optimize the
case where the car of the pattern is not a [[constant]] symbol.  We
avoid [[building]] [[our]] criteria for indexing ([[using]] the car ,
handling only the case of [[constant]] symbols) into the program; [[instead]]
we [[call]] on predicates [[and]] selectors that embody [[our]] criteria.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p2 -->

## 4.4.4.5 · define THE-ASSERTIONS the-empty-stream

> [!summary] Takeaway
> (define THE-ASSERTIONS the-empty-stream) (define (fetch-assertions pattern frame) (if (use-index? pattern) (get-indexed-assertions pattern) (get-all-assertions))) (define (get-all-assertions) THE-ASSERTIONS) (define (get-indexed-assertions pattern) (get-stream (index-key-of pattern) 'assertion-stream))

**Key:** (define THE-ASSERTIONS the-empty-stream) (define (fetch-assertions pattern frame) (if (use-index? pattern) (get-indexed-assertions pattern) (get-all-assertions))) (define (get-all-assertions) THE-ASSERTIONS) (define (get-indexed-assertions pattern) (get-stream (index-key-of pattern) 'assertion-stream)) The source illustrates define the-assertions the-empty-stream.

<details><summary>Brief (verbatim)</summary>

- (define THE-ASSERTIONS the-empty-stream) (define (fetch-assertions pattern frame) (if (use-index? pattern) (get-indexed-assertions pattern) (get-all-assertions))) (define (get-all-assertions) THE-ASSERTIONS) (define (get-indexed-assertions pattern) (get-stream (index-key-of pattern) 'assertion-stream))

</details>

<details><summary>Full source</summary>

(define THE-ASSERTIONS [[the-empty-stream]])
(define ([[fetch-assertions]] pattern frame)

  (if ([[use-index]]? pattern)

      ([[get]]-indexed-assertions pattern)

      ([[get]]-all-assertions)))

(define ([[get]]-all-assertions) THE-ASSERTIONS)

(define ([[get]]-indexed-assertions pattern)

  ([[get-stream]] (index-key-of pattern) '[[assertion-stream]]))

</details>

```scheme
(define THE-ASSERTIONS the-empty-stream)
(define (fetch-assertions pattern frame)

  (if (use-index? pattern)

      (get-indexed-assertions pattern)

      (get-all-assertions)))

(define (get-all-assertions) THE-ASSERTIONS)

(define (get-indexed-assertions pattern)

  (get-stream (index-key-of pattern) 'assertion-stream))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p3 -->

## 4.4.4.5 · Get-stream looks up

> [!summary] Takeaway
> Get-stream looks up a stream in the table and returns an empty stream if nothing is stored there.

**Key:** Get-stream looks up a stream in the table and returns an empty stream if nothing is stored there. The source illustrates get-stream looks up.

<details><summary>Brief (verbatim)</summary>

- Get-stream looks up a stream in the table and returns an empty stream if nothing is stored there.

</details>

<details><summary>Full source</summary>

[[Get-stream]] looks up a [[stream]] in the table [[and]] returns an [[empty]]
[[stream]] if nothing is stored there.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p4 -->

## 4.4.4.5 · define (get-stream key1

> [!summary] Takeaway
> (define (get-stream key1 key2) (let ((s (get key1 key2))) (if s s the-empty-stream)))

**Key:** (define (get-stream key1 key2) (let ((s (get key1 key2))) (if s s the-empty-stream))) The source illustrates define (get-stream key1.

<details><summary>Brief (verbatim)</summary>

- (define (get-stream key1 key2) (let ((s (get key1 key2))) (if s s the-empty-stream)))

</details>

<details><summary>Full source</summary>

(define ([[get-stream]] key1 key2)

  ([[let]] ((s ([[get]] key1 key2)))

    (if s s [[the-empty-stream]])))

</details>

```scheme
(define (get-stream key1 key2)

  (let ((s (get key1 key2)))

    (if s s the-empty-stream)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p5 -->

## 4.4.4.5 · Rules are stored

> [!summary] Takeaway
> Rules are stored similarly, using the car of the rule conclusion.

**Key:** Rules are stored similarly, using the car of the rule conclusion. Rule conclusions are arbitrary patterns, however, so they differ from assertions in that they can contain variables.

<details><summary>Brief (verbatim)</summary>

- Rules are stored similarly, using the car of the rule conclusion.
- Rule conclusions are arbitrary patterns, however, so they differ from assertions in that they can contain variables.

</details>

<details><summary>Full source</summary>

[[Rules]] [[are]] stored [[similarly]], [[using]] the car of the [[rule]]
conclusion.  [[Rule]] conclusions [[are]] arbitrary patterns, however, so [[they]]
differ from assertions in that [[they]] can contain variables.  A pattern
whose car is a [[constant]] symbol can match [[rules]] whose conclusions
[[start]] with a variable as well as [[rules]] whose conclusions have the same car .  Thus, when fetching [[rules]] that might match a pattern whose car is a [[constant]] symbol we fetch all [[rules]] whose conclusions
[[start]] with a variable as well as those whose conclusions have the same car as the pattern.  For this purpose we store all [[rules]] whose
conclusions [[start]] with a variable in a separate [[stream]] in [[our]] table,
indexed by the symbol ? .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p6 -->

## 4.4.4.5 · define THE-RULES the-empty-stream

> [!summary] Takeaway
> (define THE-RULES the-empty-stream) (define (fetch-rules pattern frame) (if (use-index? pattern) (get-indexed-rules pattern) (get-all-rules))) (define (get-all-rules) THE-RULES) (define (get-indexed-rules pattern) (stream-append (get-stream (index-key-of pattern) 'rule-stream) (get-stream '? 'rule-stream)))

**Key:** (define THE-RULES the-empty-stream) (define (fetch-rules pattern frame) (if (use-index? pattern) (get-indexed-rules pattern) (get-all-rules))) (define (get-all-rules) THE-RULES) (define (get-indexed-rules pattern) (stream-append (get-stream (index-key-of pattern) 'rule-stream) (get-stream '? 'rule-stream))) The source illustrates define the-rules the-empty-stream.

<details><summary>Brief (verbatim)</summary>

- (define THE-RULES the-empty-stream) (define (fetch-rules pattern frame) (if (use-index? pattern) (get-indexed-rules pattern) (get-all-rules))) (define (get-all-rules) THE-RULES) (define (get-indexed-rules pattern) (stream-append (get-stream (index-key-of pattern) 'rule-stream) (get-stream '? 'rule-stream)))

</details>

<details><summary>Full source</summary>

(define THE-[[RULES]] [[the-empty-stream]])
(define ([[fetch-rules]] pattern frame)

  (if ([[use-index]]? pattern)

      ([[get]]-indexed-[[rules]] pattern)

      ([[get-all-rules]])))

(define ([[get-all-rules]]) THE-[[RULES]])

(define ([[get]]-indexed-[[rules]] pattern)

  ([[stream-append]]

   ([[get-stream]] (index-key-of pattern) '[[rule]]-[[stream]])

   ([[get-stream]] '? '[[rule]]-[[stream]])))

</details>

```scheme
(define THE-RULES the-empty-stream)
(define (fetch-rules pattern frame)

  (if (use-index? pattern)

      (get-indexed-rules pattern)

      (get-all-rules)))

(define (get-all-rules) THE-RULES)

(define (get-indexed-rules pattern)

  (stream-append

   (get-stream (index-key-of pattern) 'rule-stream)

   (get-stream '? 'rule-stream)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p7 -->

## 4.4.4.5 · Add-rule-or-assertion! is used

> [!summary] Takeaway
> Add-rule-or-assertion! is used by query-driver-loop to add assertions and rules to the data base.

**Key:** Add-rule-or-assertion! is used by query-driver-loop to add assertions and rules to the data base. Each item is stored in the index, if appropriate, and in a stream of all assertions or rules in the data base.

<details><summary>Brief (verbatim)</summary>

- Add-rule-or-assertion! is used by query-driver-loop to add assertions and rules to the data base.
- Each item is stored in the index, if appropriate, and in a stream of all assertions or rules in the data base.

</details>

<details><summary>Full source</summary>

[[Add-rule-or-assertion]]! is used by [[query-driver-loop]] to
[[add]] assertions [[and]] [[rules]] to the [[data]] base.  Each item is stored in the
index, if appropriate, [[and]] in a [[stream]] of all assertions or [[rules]] in
the [[data]] base.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p8 -->

## 4.4.4.5 · define (add-rule-or-assertion! assertion

> [!summary] Takeaway
> (define (add-rule-or-assertion! assertion) (if (rule? assertion) (add-rule! assertion) (add-assertion! assertion))) (define (add-assertion! assertion) (store-assertion-in-index assertion) (let ((old-assertions THE-ASSERTIONS)) (set! THE-ASSERTIONS (cons-stream assertion old-assertions)) 'ok)) (define (add-rule! rule) (store-rule-in-index rule) (let ((old-rules THE-RULES)) (set! THE-RULES (cons-stream rule old-rules)) 'ok))

**Key:** (define (add-rule-or-assertion! assertion) (if (rule? assertion) (add-rule! assertion) (add-assertion! assertion))) (define (add-assertion! assertion) (store-assertion-in-index assertion) (let ((old-assertions THE-ASSERTIONS)) (set! THE-ASSERTIONS (cons-stream assertion old-assertions)) 'ok)) (define (add-rule! rule) (store-rule-in-index rule) (let ((old-rules THE-RULES)) (set! THE-RULES (cons-stream rule old-rules)) 'ok)) The source illustrates define (add-rule-or-assertion! assertion.

<details><summary>Brief (verbatim)</summary>

- (define (add-rule-or-assertion! assertion) (if (rule? assertion) (add-rule! assertion) (add-assertion! assertion))) (define (add-assertion! assertion) (store-assertion-in-index assertion) (let ((old-assertions THE-ASSERTIONS)) (set! THE-ASSERTIONS (cons-stream assertion old-assertions)) 'ok)) (define (add-rule! rule) (store-rule-in-index rule) (let ((old-rules THE-RULES)) (set! THE-RULES (cons-stream rule old-rules)) 'ok))

</details>

<details><summary>Full source</summary>

(define ([[add-rule-or-assertion]]! assertion)

  (if ([[rule]]? assertion)

      ([[add-rule]]! assertion)

      ([[add-assertion]]! assertion)))

(define ([[add-assertion]]! assertion)

  (store-assertion-in-index assertion)

  ([[let]] ((old-assertions THE-ASSERTIONS))

    (set! THE-ASSERTIONS

          ([[cons-stream]] assertion old-assertions))

    'ok))

(define ([[add-rule]]! [[rule]])

  (store-[[rule]]-in-index [[rule]])

  ([[let]] ((old-[[rules]] THE-[[RULES]]))

    (set! THE-[[RULES]] ([[cons-stream]] [[rule]] old-[[rules]]))

    'ok))

</details>

```scheme
(define (add-rule-or-assertion! assertion)

  (if (rule? assertion)

      (add-rule! assertion)

      (add-assertion! assertion)))

(define (add-assertion! assertion)

  (store-assertion-in-index assertion)

  (let ((old-assertions THE-ASSERTIONS))

    (set! THE-ASSERTIONS

          (cons-stream assertion old-assertions))

    'ok))

(define (add-rule! rule)

  (store-rule-in-index rule)

  (let ((old-rules THE-RULES))

    (set! THE-RULES (cons-stream rule old-rules))

    'ok))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p9 -->

## 4.4.4.5 · To actually store

> [!summary] Takeaway
> To actually store an assertion or a rule, we check to see if it can be indexed.

**Key:** To actually store an assertion or a rule, we check to see if it can be indexed. If so, we store it in the appropriate stream.

<details><summary>Brief (verbatim)</summary>

- To actually store an assertion or a rule, we check to see if it can be indexed.
- If so, we store it in the appropriate stream.

</details>

<details><summary>Full source</summary>

To [[actually]] store an assertion or a [[rule]], we [[check]] to [[see]] if it can be
indexed.  If so, we store it in the appropriate [[stream]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p10 -->

## 4.4.4.5 · define (store-assertion-in-index assertion

> [!summary] Takeaway
> (define (store-assertion-in-index assertion) (if (indexable? assertion) (let ((key (index-key-of assertion))) (let ((current-assertion-stream (get-stream key 'assertion-stream))) (put key 'assertion-stream (cons-stream assertion current-assertion-stream)))))) (define (store-rule-in-index rule) (let ((pattern (conclusion rule))) (if (indexable? pattern) (let ((key (index-key-of pattern))) (let ((current-rule-stream (get-stream key 'rule-stream))) (put key 'rule-stream (cons-stream rule current-rule-stream)))))))

**Key:** (define (store-assertion-in-index assertion) (if (indexable? assertion) (let ((key (index-key-of assertion))) (let ((current-assertion-stream (get-stream key 'assertion-stream))) (put key 'assertion-stream (cons-stream assertion current-assertion-stream)))))) (define (store-rule-in-index rule) (let ((pattern (conclusion rule))) (if (indexable? pattern) (let ((key (index-key-of pattern))) (let ((current-rule-stream (get-stream key 'rule-stream))) (put key 'rule-stream (cons-stream rule current-rule-stream))))))) The source illustrates define (store-assertion-in-index assertion.

<details><summary>Brief (verbatim)</summary>

- (define (store-assertion-in-index assertion) (if (indexable? assertion) (let ((key (index-key-of assertion))) (let ((current-assertion-stream (get-stream key 'assertion-stream))) (put key 'assertion-stream (cons-stream assertion current-assertion-stream)))))) (define (store-rule-in-index rule) (let ((pattern (conclusion rule))) (if (indexable? pattern) (let ((key (index-key-of pattern))) (let ((current-rule-stream (get-stream key 'rule-stream))) (put key 'rule-stream (cons-stream rule current-rule-stream)))))))

</details>

<details><summary>Full source</summary>

(define (store-assertion-in-index assertion)

  (if (indexable? assertion)

      ([[let]] ((key (index-key-of assertion)))

        ([[let]] ((current-[[assertion-stream]]

               ([[get-stream]] key '[[assertion-stream]])))

          (put key

               '[[assertion-stream]]

               ([[cons-stream]] assertion

                            current-[[assertion-stream]]))))))

(define (store-[[rule]]-in-index [[rule]])

  ([[let]] ((pattern (conclusion [[rule]])))

    (if (indexable? pattern)

        ([[let]] ((key (index-key-of pattern)))

          ([[let]] ((current-[[rule]]-[[stream]]

                 ([[get-stream]] key '[[rule]]-[[stream]])))

            (put key

                 '[[rule]]-[[stream]]

                 ([[cons-stream]] [[rule]]

                              current-[[rule]]-[[stream]])))))))

</details>

```scheme
(define (store-assertion-in-index assertion)

  (if (indexable? assertion)

      (let ((key (index-key-of assertion)))

        (let ((current-assertion-stream

               (get-stream key 'assertion-stream)))

          (put key

               'assertion-stream

               (cons-stream assertion

                            current-assertion-stream))))))

(define (store-rule-in-index rule)

  (let ((pattern (conclusion rule)))

    (if (indexable? pattern)

        (let ((key (index-key-of pattern)))

          (let ((current-rule-stream

                 (get-stream key 'rule-stream)))

            (put key

                 'rule-stream

                 (cons-stream rule

                              current-rule-stream)))))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p11 -->

## 4.4.4.5 · The following procedures

> [!summary] Takeaway
> The following procedures define how the data-base index is used.

**Key:** The following procedures define how the data-base index is used. A pattern (an assertion or a rule conclusion) will be stored in the table if it starts with a variable or a constant symbol.

<details><summary>Brief (verbatim)</summary>

- The following procedures define how the data-base index is used.
- A pattern (an assertion or a rule conclusion) will be stored in the table if it starts with a variable or a constant symbol.

</details>

<details><summary>Full source</summary>

The following [[procedures]] define [[how]] the [[data-base]] index is used.  A
pattern (an assertion or a [[rule]] conclusion) will be stored in the
table if it starts with a variable or a [[constant]] symbol.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p12 -->

## 4.4.4.5 · define (indexable? pat

> [!summary] Takeaway
> (define (indexable? pat) (or (constant-symbol? (car pat)) (var? (car pat))))

**Key:** (define (indexable? pat) (or (constant-symbol? (car pat)) (var? (car pat)))) The source illustrates define (indexable? pat.

<details><summary>Brief (verbatim)</summary>

- (define (indexable? pat) (or (constant-symbol? (car pat)) (var? (car pat))))

</details>

<details><summary>Full source</summary>

(define (indexable? pat)

  (or ([[constant-symbol]]? (car pat))

      (var? (car pat))))

</details>

```scheme
(define (indexable? pat)

  (or (constant-symbol? (car pat))

      (var? (car pat))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p13 -->

## 4.4.4.5 · The key under

> [!summary] Takeaway
> The key under which a pattern is stored in the table is either ? (if it starts with a variable) or the constant symbol with which it starts.

**Key:** The key under which a pattern is stored in the table is either ? (if it starts with a variable) or the constant symbol with which it starts. The source illustrates the key under.

<details><summary>Brief (verbatim)</summary>

- The key under which a pattern is stored in the table is either ? (if it starts with a variable) or the constant symbol with which it starts.

</details>

<details><summary>Full source</summary>

The key under which a pattern is stored in the table is [[either]] ? (if it starts with a variable) or the [[constant]] symbol with which
it starts.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p14 -->

## 4.4.4.5 · define (index-key-of pat

> [!summary] Takeaway
> (define (index-key-of pat) (let ((key (car pat))) (if (var? key) '? key)))

**Key:** (define (index-key-of pat) (let ((key (car pat))) (if (var? key) '? key))) The source illustrates define (index-key-of pat.

<details><summary>Brief (verbatim)</summary>

- (define (index-key-of pat) (let ((key (car pat))) (if (var? key) '? key)))

</details>

<details><summary>Full source</summary>

(define (index-key-of pat)

  ([[let]] ((key (car pat)))

    (if (var? key) '? key)))

</details>

```scheme
(define (index-key-of pat)

  (let ((key (car pat)))

    (if (var? key) '? key)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p15 -->

## 4.4.4.5 · The index will

> [!summary] Takeaway
> The index will be used to retrieve items that might match a pattern if the pattern starts with a constant symbol.

**Key:** The index will be used to retrieve items that might match a pattern if the pattern starts with a constant symbol. The source illustrates the index will.

<details><summary>Brief (verbatim)</summary>

- The index will be used to retrieve items that might match a pattern if the pattern starts with a constant symbol.

</details>

<details><summary>Full source</summary>

The index will be used to retrieve items that might match a pattern if
the pattern starts with a [[constant]] symbol.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p16 -->

## 4.4.4.5 · define (use-index? pat

> [!summary] Takeaway
> (define (use-index? pat) (constant-symbol? (car pat)))

**Key:** (define (use-index? pat) (constant-symbol? (car pat))) The source illustrates define (use-index? pat.

<details><summary>Brief (verbatim)</summary>

- (define (use-index? pat) (constant-symbol? (car pat)))

</details>

<details><summary>Full source</summary>

(define ([[use-index]]? pat)

  ([[constant-symbol]]? (car pat)))

</details>

```scheme
(define (use-index? pat)

  (constant-symbol? (car pat)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.5/p17 -->

## 4.4.4.5 · Exercise 4.70

> [!summary] Takeaway
> Exercise 4.70.

**Key:** Exercise 4.70. What is the purpose of the let bindings in the procedures add-assertion! and add-rule! ?

<details><summary>Brief (verbatim)</summary>

- Exercise 4.70.
- What is the purpose of the let bindings in the procedures add-assertion! and add-rule! ?

</details>

<details><summary>Full source</summary>

Exercise 4.70. What is the purpose of the [[let]] bindings in the [[procedures]] [[add-assertion]]! [[and]] [[add-rule]]! ?  What would be wrong with the
following implementation of [[add-assertion]]! ?
[[Hint]]: [[Recall]] the definition of the infinite [[stream]] of ones in
[[section]] 3.5.2 : (define ones ([[cons-stream]] 1 ones)) .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.5/p18 -->

## 4.4.4.5 · define (add-assertion! assertion

> [!summary] Takeaway
> (define (add-assertion! assertion) (store-assertion-in-index assertion) (set! THE-ASSERTIONS (cons-stream assertion THE-ASSERTIONS)) 'ok)

**Key:** (define (add-assertion! assertion) (store-assertion-in-index assertion) (set! THE-ASSERTIONS (cons-stream assertion THE-ASSERTIONS)) 'ok) The source illustrates define (add-assertion! assertion.

<details><summary>Brief (verbatim)</summary>

- (define (add-assertion! assertion) (store-assertion-in-index assertion) (set! THE-ASSERTIONS (cons-stream assertion THE-ASSERTIONS)) 'ok)

</details>

<details><summary>Full source</summary>

(define ([[add-assertion]]! assertion)

  (store-assertion-in-index assertion)

  (set! THE-ASSERTIONS

        ([[cons-stream]] assertion THE-ASSERTIONS))

  'ok)

</details>

```scheme
(define (add-assertion! assertion)

  (store-assertion-in-index assertion)

  (set! THE-ASSERTIONS

        (cons-stream assertion THE-ASSERTIONS))

  'ok)
```

<!-- uri: book://sicp/ch4/sec4.4.4.6/p1 -->

## 4.4.4.6 · The query system

> [!summary] Takeaway
> The query system uses a few stream operations that were not presented in chapter 3.

**Key:** The query system uses a few stream operations that were not presented in chapter 3. The source illustrates the query system.

<details><summary>Brief (verbatim)</summary>

- The query system uses a few stream operations that were not presented in chapter 3.

</details>

<details><summary>Full source</summary>

The [[query]] system uses a few [[stream]] operations that were not presented
in chapter 3.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.6/p2 -->

## 4.4.4.6 · Stream-append-delayed and interleave-delayed

> [!summary] Takeaway
> Stream-append-delayed and interleave-delayed are just like stream-append and interleave (section 3.5.3 ), except that they take a delayed argument (like the integral procedure in section 3.5.4 ).

**Key:** Stream-append-delayed and interleave-delayed are just like stream-append and interleave (section 3.5.3 ), except that they take a delayed argument (like the integral procedure in section 3.5.4 ). This postpones looping in some cases (see exercise 4.71 ).

<details><summary>Brief (verbatim)</summary>

- Stream-append-delayed and interleave-delayed are just like stream-append and interleave (section 3.5.3 ), except that they take a delayed argument (like the integral procedure in section 3.5.4 ).
- This postpones looping in some cases (see exercise 4.71 ).

</details>

<details><summary>Full source</summary>

[[Stream-append]]-delayed [[and]] [[interleave-delayed]] [[are]] [[just]] [[like]] [[stream-append]] [[and]] interleave ([[section]] 3.5.3 ),
except that [[they]] take a delayed [[argument]] ([[like]] the integral procedure in [[section]] 3.5.4 ).
This postpones looping in some cases ([[see]] exercise 4.71 ).

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.6/p3 -->

## 4.4.4.6 · define (stream-append-delayed s1

> [!summary] Takeaway
> (define (stream-append-delayed s1 delayed-s2) (if (stream-null? s1) (force delayed-s2) (cons-stream (stream-car s1) (stream-append-delayed (stream-cdr s1) delayed-s2)))) (define (interleave-delayed s1 delayed-s2) (if (stream-null? s1) (force delayed-s2) (cons-stream (stream-car s1) (interleave-delayed (force delayed-s2) (delay (stream-cdr s1))))))

**Key:** (define (stream-append-delayed s1 delayed-s2) (if (stream-null? s1) (force delayed-s2) (cons-stream (stream-car s1) (stream-append-delayed (stream-cdr s1) delayed-s2)))) (define (interleave-delayed s1 delayed-s2) (if (stream-null? s1) (force delayed-s2) (cons-stream (stream-car s1) (interleave-delayed (force delayed-s2) (delay (stream-cdr s1)))))) The source illustrates define (stream-append-delayed s1.

<details><summary>Brief (verbatim)</summary>

- (define (stream-append-delayed s1 delayed-s2) (if (stream-null? s1) (force delayed-s2) (cons-stream (stream-car s1) (stream-append-delayed (stream-cdr s1) delayed-s2)))) (define (interleave-delayed s1 delayed-s2) (if (stream-null? s1) (force delayed-s2) (cons-stream (stream-car s1) (interleave-delayed (force delayed-s2) (delay (stream-cdr s1))))))

</details>

<details><summary>Full source</summary>

(define ([[stream-append]]-delayed s1 delayed-s2)

  (if ([[stream]]-null? s1)

      (force delayed-s2)

      ([[cons-stream]]

       ([[stream-car]] s1)

       ([[stream-append]]-delayed ([[stream-cdr]] s1) delayed-s2))))
(define ([[interleave-delayed]] s1 delayed-s2)

  (if ([[stream]]-null? s1)

      (force delayed-s2)

      ([[cons-stream]]

       ([[stream-car]] s1)

       ([[interleave-delayed]] (force delayed-s2)

                           ([[delay]] ([[stream-cdr]] s1))))))

</details>

```scheme
(define (stream-append-delayed s1 delayed-s2)

  (if (stream-null? s1)

      (force delayed-s2)

      (cons-stream

       (stream-car s1)

       (stream-append-delayed (stream-cdr s1) delayed-s2))))
(define (interleave-delayed s1 delayed-s2)

  (if (stream-null? s1)

      (force delayed-s2)

      (cons-stream

       (stream-car s1)

       (interleave-delayed (force delayed-s2)

                           (delay (stream-cdr s1))))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.6/p4 -->

## 4.4.4.6 · Stream-flatmap , which is

> [!summary] Takeaway
> Stream-flatmap , which is used throughout the query evaluator to map a procedure over a stream of frames and combine the resulting streams of frames, is the stream analog of the flatmap procedure introduced for ordinary lists in section 2.2.3 .

**Key:** Stream-flatmap , which is used throughout the query evaluator to map a procedure over a stream of frames and combine the resulting streams of frames, is the stream analog of the flatmap procedure introduced for ordinary lists in section 2.2.3 . Unlike ordinary flatmap , however, we accumulate the streams with an interleaving process, rather than simply appending them (see exercises 4.72 and 4.73 ).

<details><summary>Brief (verbatim)</summary>

- Stream-flatmap , which is used throughout the query evaluator to map a procedure over a stream of frames and combine the resulting streams of frames, is the stream analog of the flatmap procedure introduced for ordinary lists in section 2.2.3 .
- Unlike ordinary flatmap , however, we accumulate the streams with an interleaving process, rather than simply appending them (see exercises 4.72 and 4.73 ).

</details>

<details><summary>Full source</summary>

[[Stream-flatmap]] , which is used throughout the [[query]] evaluator to
[[map]] a procedure over a [[stream]] of [[frames]] [[and]] combine the resulting
[[streams]] of [[frames]], is the [[stream]] analog of the flatmap procedure
introduced for ordinary lists in [[section]] 2.2.3 .
[[Unlike]] ordinary flatmap , however, we [[accumulate]] the [[streams]] with
an interleaving process, [[rather]] than simply appending them ([[see]]
[[exercises]] 4.72 [[and]] 4.73 ).

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.6/p5 -->

## 4.4.4.6 · define (stream-flatmap proc

> [!summary] Takeaway
> (define (stream-flatmap proc s) (flatten-stream (stream-map proc s))) (define (flatten-stream stream) (if (stream-null? stream) the-empty-stream (interleave-delayed (stream-car stream) (delay (flatten-stream (stream-cdr stream))))))

**Key:** (define (stream-flatmap proc s) (flatten-stream (stream-map proc s))) (define (flatten-stream stream) (if (stream-null? stream) the-empty-stream (interleave-delayed (stream-car stream) (delay (flatten-stream (stream-cdr stream)))))) The source illustrates define (stream-flatmap proc.

<details><summary>Brief (verbatim)</summary>

- (define (stream-flatmap proc s) (flatten-stream (stream-map proc s))) (define (flatten-stream stream) (if (stream-null? stream) the-empty-stream (interleave-delayed (stream-car stream) (delay (flatten-stream (stream-cdr stream))))))

</details>

<details><summary>Full source</summary>

(define ([[stream-flatmap]] proc s)

  ([[flatten-stream]] ([[stream-map]] proc s)))
(define ([[flatten-stream]] [[stream]])

  (if ([[stream]]-null? [[stream]])

      [[the-empty-stream]]

      ([[interleave-delayed]]

       ([[stream-car]] [[stream]])

       ([[delay]] ([[flatten-stream]] ([[stream-cdr]] [[stream]]))))))

</details>

```scheme
(define (stream-flatmap proc s)

  (flatten-stream (stream-map proc s)))
(define (flatten-stream stream)

  (if (stream-null? stream)

      the-empty-stream

      (interleave-delayed

       (stream-car stream)

       (delay (flatten-stream (stream-cdr stream))))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.6/p6 -->

## 4.4.4.6 · The evaluator also

> [!summary] Takeaway
> The evaluator also uses the following simple procedure to generate a stream consisting of a single element:

**Key:** The evaluator also uses the following simple procedure to generate a stream consisting of a single element: The source illustrates the evaluator also.

<details><summary>Brief (verbatim)</summary>

- The evaluator also uses the following simple procedure to generate a stream consisting of a single element:

</details>

<details><summary>Full source</summary>

The evaluator also uses the following simple procedure
to generate a [[stream]] consisting of a single element:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.6/p7 -->

## 4.4.4.6 · define (singleton-stream x

> [!summary] Takeaway
> (define (singleton-stream x) (cons-stream x the-empty-stream))

**Key:** (define (singleton-stream x) (cons-stream x the-empty-stream)) The source illustrates define (singleton-stream x.

<details><summary>Brief (verbatim)</summary>

- (define (singleton-stream x) (cons-stream x the-empty-stream))

</details>

<details><summary>Full source</summary>

(define ([[singleton-stream]] x)

  ([[cons-stream]] x [[the-empty-stream]]))

</details>

```scheme
(define (singleton-stream x)

  (cons-stream x the-empty-stream))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p1 -->

## 4.4.4.7 · Type and contents

> [!summary] Takeaway
> Type and contents , used by qeval (section 4.4.4.2 ), specify that a special form is identified by the symbol in its car .

**Key:** Type and contents , used by qeval (section 4.4.4.2 ), specify that a special form is identified by the symbol in its car . They are the same as the type-tag and contents procedures in section 2.4.2 , except for the error message.

<details><summary>Brief (verbatim)</summary>

- Type and contents , used by qeval (section 4.4.4.2 ), specify that a special form is identified by the symbol in its car .
- They are the same as the type-tag and contents procedures in section 2.4.2 , except for the error message.

</details>

<details><summary>Full source</summary>

[[Type]] [[and]] [[contents]] , used by qeval ([[section]] 4.4.4.2 ), specify that a
special form is identified by the symbol in [[its]] car .
[[They]] [[are]] the same as the [[type-tag]] [[and]] [[contents]] [[procedures]] in
[[section]] 2.4.2 , except for the [[error]] message.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p2 -->

## 4.4.4.7 · define (type exp

> [!summary] Takeaway
> (define (type exp) (if (pair? exp) (car exp) (error "Unknown expression TYPE" exp))) (define (contents exp) (if (pair? exp) (cdr exp) (error "Unknown expression CONTENTS" exp)))

**Key:** (define (type exp) (if (pair? exp) (car exp) (error "Unknown expression TYPE" exp))) (define (contents exp) (if (pair? exp) (cdr exp) (error "Unknown expression CONTENTS" exp))) The source illustrates define (type exp.

<details><summary>Brief (verbatim)</summary>

- (define (type exp) (if (pair? exp) (car exp) (error "Unknown expression TYPE" exp))) (define (contents exp) (if (pair? exp) (cdr exp) (error "Unknown expression CONTENTS" exp)))

</details>

<details><summary>Full source</summary>

(define ([[type]] [[exp]])

  (if (pair? [[exp]])

      (car [[exp]])

      ([[error]] "Unknown expression [[TYPE]]" [[exp]])))

(define ([[contents]] [[exp]])

  (if (pair? [[exp]])

      (cdr [[exp]])

      ([[error]] "Unknown expression [[CONTENTS]]" [[exp]])))

</details>

```scheme
(define (type exp)

  (if (pair? exp)

      (car exp)

      (error "Unknown expression TYPE" exp)))

(define (contents exp)

  (if (pair? exp)

      (cdr exp)

      (error "Unknown expression CONTENTS" exp)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p3 -->

## 4.4.4.7 · The following procedures

> [!summary] Takeaway
> The following procedures, used by query-driver-loop (in section 4.4.4.1 ), specify that rules and assertions are added to the data base by expressions of the form (assert! < rule-or-assertion >):

**Key:** The following procedures, used by query-driver-loop (in section 4.4.4.1 ), specify that rules and assertions are added to the data base by expressions of the form (assert! < rule-or-assertion >): The source illustrates the following procedures.

<details><summary>Brief (verbatim)</summary>

- The following procedures, used by query-driver-loop (in section 4.4.4.1 ), specify that rules and assertions are added to the data base by expressions of the form (assert! < rule-or-assertion >):

</details>

<details><summary>Full source</summary>

The following [[procedures]], used by [[query-driver-loop]] (in [[section]] 4.4.4.1 ), specify
that [[rules]] [[and]] assertions [[are]] added to the [[data]] base by expressions of
the form (assert! < [[rule-or-assertion]] >):

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p4 -->

## 4.4.4.7 · define (assertion-to-be-added? exp

> [!summary] Takeaway
> (define (assertion-to-be-added? exp) (eq? (type exp) 'assert!)) (define (add-assertion-body exp) (car (contents exp)))

**Key:** (define (assertion-to-be-added? exp) (eq? (type exp) 'assert!)) (define (add-assertion-body exp) (car (contents exp))) The source illustrates define (assertion-to-be-added? exp.

<details><summary>Brief (verbatim)</summary>

- (define (assertion-to-be-added? exp) (eq? (type exp) 'assert!)) (define (add-assertion-body exp) (car (contents exp)))

</details>

<details><summary>Full source</summary>

(define ([[assertion-to-be-added]]? [[exp]])

  (eq? ([[type]] [[exp]]) 'assert!))

(define ([[add-assertion-body]] [[exp]])

  (car ([[contents]] [[exp]])))

</details>

```scheme
(define (assertion-to-be-added? exp)

  (eq? (type exp) 'assert!))

(define (add-assertion-body exp)

  (car (contents exp)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p5 -->

## 4.4.4.7 · Here are the

> [!summary] Takeaway
> Here are the syntax definitions for the and , or , not , and lisp-value special forms (section 4.4.4.2 ):

**Key:** Here are the syntax definitions for the and , or , not , and lisp-value special forms (section 4.4.4.2 ): The source illustrates here are the.

<details><summary>Brief (verbatim)</summary>

- Here are the syntax definitions for the and , or , not , and lisp-value special forms (section 4.4.4.2 ):

</details>

<details><summary>Full source</summary>

[[Here]] [[are]] the syntax [[definitions]] for the [[and]] , or , not , [[and]] [[lisp-value]] special forms
([[section]] 4.4.4.2 ):

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p6 -->

## 4.4.4.7 · define (empty-conjunction? exps

> [!summary] Takeaway
> (define (empty-conjunction? exps) (null? exps)) (define (first-conjunct exps) (car exps)) (define (rest-conjuncts exps) (cdr exps)) (define (empty-disjunction? exps) (null? exps)) (define (first-disjunct exps) (car exps)) (define (rest-disjuncts exps) (cdr exps)) (define (negated-query exps) (car exps)) (define (predicate exps) (car exps)) (define (args exps) (cdr exps))

**Key:** (define (empty-conjunction? exps) (null? exps)) (define (first-conjunct exps) (car exps)) (define (rest-conjuncts exps) (cdr exps)) (define (empty-disjunction? exps) (null? exps)) (define (first-disjunct exps) (car exps)) (define (rest-disjuncts exps) (cdr exps)) (define (negated-query exps) (car exps)) (define (predicate exps) (car exps)) (define (args exps) (cdr exps)) The source illustrates define (empty-conjunction? exps.

<details><summary>Brief (verbatim)</summary>

- (define (empty-conjunction? exps) (null? exps)) (define (first-conjunct exps) (car exps)) (define (rest-conjuncts exps) (cdr exps)) (define (empty-disjunction? exps) (null? exps)) (define (first-disjunct exps) (car exps)) (define (rest-disjuncts exps) (cdr exps)) (define (negated-query exps) (car exps)) (define (predicate exps) (car exps)) (define (args exps) (cdr exps))

</details>

<details><summary>Full source</summary>

(define ([[empty-conjunction]]? exps) (null? exps))

(define ([[first-conjunct]] exps) (car exps))

(define (rest-conjuncts exps) (cdr exps))

(define ([[empty-disjunction]]? exps) (null? exps))

(define ([[first-disjunct]] exps) (car exps))

(define (rest-disjuncts exps) (cdr exps))

(define ([[negated-query]] exps) (car exps))

(define (predicate exps) (car exps))

(define (args exps) (cdr exps))

</details>

```scheme
(define (empty-conjunction? exps) (null? exps))

(define (first-conjunct exps) (car exps))

(define (rest-conjuncts exps) (cdr exps))

(define (empty-disjunction? exps) (null? exps))

(define (first-disjunct exps) (car exps))

(define (rest-disjuncts exps) (cdr exps))

(define (negated-query exps) (car exps))

(define (predicate exps) (car exps))

(define (args exps) (cdr exps))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p7 -->

## 4.4.4.7 · The following three

> [!summary] Takeaway
> The following three procedures define the syntax of rules:

**Key:** The following three procedures define the syntax of rules: The source illustrates the following three.

<details><summary>Brief (verbatim)</summary>

- The following three procedures define the syntax of rules:

</details>

<details><summary>Full source</summary>

The following three [[procedures]] define the syntax of [[rules]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p8 -->

## 4.4.4.7 · define (rule? statement

> [!summary] Takeaway
> (define (rule? statement) (tagged-list? statement 'rule)) (define (conclusion rule) (cadr rule)) (define (rule-body rule) (if (null? (cddr rule)) '(always-true) (caddr rule)))

**Key:** (define (rule? statement) (tagged-list? statement 'rule)) (define (conclusion rule) (cadr rule)) (define (rule-body rule) (if (null? (cddr rule)) '(always-true) (caddr rule))) The source illustrates define (rule? statement.

<details><summary>Brief (verbatim)</summary>

- (define (rule? statement) (tagged-list? statement 'rule)) (define (conclusion rule) (cadr rule)) (define (rule-body rule) (if (null? (cddr rule)) '(always-true) (caddr rule)))

</details>

<details><summary>Full source</summary>

(define ([[rule]]? statement)

  ([[tagged-list]]? statement '[[rule]]))

(define (conclusion [[rule]]) (cadr [[rule]]))

(define ([[rule-body]] [[rule]])

  (if (null? (cddr [[rule]]))

      '([[always-true]])

      (caddr [[rule]])))

</details>

```scheme
(define (rule? statement)

  (tagged-list? statement 'rule))

(define (conclusion rule) (cadr rule))

(define (rule-body rule)

  (if (null? (cddr rule))

      '(always-true)

      (caddr rule)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p9 -->

## 4.4.4.7 · Query-driver-loop (section 4

> [!summary] Takeaway
> Query-driver-loop (section 4.4.4.1 ) calls query-syntax-process to transform pattern variables in the expression, which have the form ?symbol , into the internal format (? symbol) .

**Key:** Query-driver-loop (section 4.4.4.1 ) calls query-syntax-process to transform pattern variables in the expression, which have the form ?symbol , into the internal format (? symbol) . That is to say, a pattern such as (job ?x ?y) is actually represented internally by the system as (job (? x) (? y)) .

<details><summary>Brief (verbatim)</summary>

- Query-driver-loop (section 4.4.4.1 ) calls query-syntax-process to transform pattern variables in the expression, which have the form ?symbol , into the internal format (? symbol) .
- That is to say, a pattern such as (job ?x ?y) is actually represented internally by the system as (job (? x) (? y)) .

</details>

<details><summary>Full source</summary>

[[Query-driver-loop]] ([[section]] 4.4.4.1 )
[[calls]] [[query]]-syntax-process to
transform pattern variables in the expression, which have the form ?symbol , into the internal format (? symbol) .  That is to
say, a pattern such as (job ?x ?y) is [[actually]] represented
internally by the system as (job (? x) (? y)) .  This increases
the efficiency of [[query]] processing, [[since]] it means that the system can
[[check]] to [[see]] if an expression is a pattern variable by checking
whether the car of the expression is the symbol ? , [[rather]]
than [[having]] to extract characters from the symbol.  The syntax
transformation is accomplished by the following
procedure: 81

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p10 -->

## 4.4.4.7 · define (query-syntax-process exp

> [!summary] Takeaway
> (define (query-syntax-process exp) (map-over-symbols expand-question-mark exp)) (define (map-over-symbols proc exp) (cond ((pair? exp) (cons (map-over-symbols proc (car exp)) (map-over-symbols proc (cdr exp)))) ((symbol? exp) (proc exp)) (else exp))) (define (expand-question-mark symbol) (let ((chars (symbol->string symbol))) (if (string=? (substring chars 0 1) "?") (list '? (string->symbol (substring chars 1 (string-length chars)))) symbol)))

**Key:** (define (query-syntax-process exp) (map-over-symbols expand-question-mark exp)) (define (map-over-symbols proc exp) (cond ((pair? exp) (cons (map-over-symbols proc (car exp)) (map-over-symbols proc (cdr exp)))) ((symbol? exp) (proc exp)) (else exp))) (define (expand-question-mark symbol) (let ((chars (symbol->string symbol))) (if (string=? (substring chars 0 1) "?") (list '? (string->symbol (substring chars 1 (string-length chars)))) symbol))) The source illustrates define (query-syntax-process exp.

<details><summary>Brief (verbatim)</summary>

- (define (query-syntax-process exp) (map-over-symbols expand-question-mark exp)) (define (map-over-symbols proc exp) (cond ((pair? exp) (cons (map-over-symbols proc (car exp)) (map-over-symbols proc (cdr exp)))) ((symbol? exp) (proc exp)) (else exp))) (define (expand-question-mark symbol) (let ((chars (symbol->string symbol))) (if (string=? (substring chars 0 1) "?") (list '? (string->symbol (substring chars 1 (string-length chars)))) symbol)))

</details>

<details><summary>Full source</summary>

(define ([[query]]-syntax-process [[exp]])

  ([[map-over-symbols]] [[expand-question-mark]] [[exp]]))
(define ([[map-over-symbols]] proc [[exp]])

  (cond ((pair? [[exp]])

         ([[cons]] ([[map-over-symbols]] proc (car [[exp]]))

               ([[map-over-symbols]] proc (cdr [[exp]]))))

        ((symbol? [[exp]]) (proc [[exp]]))

        ([[else]] [[exp]])))

(define ([[expand-question-mark]] symbol)

  ([[let]] ((chars (symbol->string symbol)))

    (if (string=? (substring chars 0 1) "?")

        ([[list]] '?

              (string->symbol

               (substring chars 1 (string-length chars))))

        symbol)))

</details>

```scheme
(define (query-syntax-process exp)

  (map-over-symbols expand-question-mark exp))
(define (map-over-symbols proc exp)

  (cond ((pair? exp)

         (cons (map-over-symbols proc (car exp))

               (map-over-symbols proc (cdr exp))))

        ((symbol? exp) (proc exp))

        (else exp)))

(define (expand-question-mark symbol)

  (let ((chars (symbol->string symbol)))

    (if (string=? (substring chars 0 1) "?")

        (list '?

              (string->symbol

               (substring chars 1 (string-length chars))))

        symbol)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p11 -->

## 4.4.4.7 · Once the variables

> [!summary] Takeaway
> Once the variables are transformed in this way, the variables in a pattern are lists starting with ? , and the constant symbols (which need to be recognized for data-base indexing, section 4.4.4.5 ) are just the symbols.

**Key:** Once the variables are transformed in this way, the variables in a pattern are lists starting with ? , and the constant symbols (which need to be recognized for data-base indexing, section 4.4.4.5 ) are just the symbols. The source illustrates once the variables.

<details><summary>Brief (verbatim)</summary>

- Once the variables are transformed in this way, the variables in a pattern are lists starting with ? , and the constant symbols (which need to be recognized for data-base indexing, section 4.4.4.5 ) are just the symbols.

</details>

<details><summary>Full source</summary>

[[Once]] the variables [[are]] transformed in this way, the variables in a
pattern [[are]] lists starting with ? ,
[[and]] the [[constant]] symbols (which need to be recognized for
[[data-base]] indexing, [[section]] 4.4.4.5 ) [[are]] [[just]] the symbols.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p12 -->

## 4.4.4.7 · define (var? exp

> [!summary] Takeaway
> (define (var? exp) (tagged-list? exp '?)) (define (constant-symbol? exp) (symbol? exp))

**Key:** (define (var? exp) (tagged-list? exp '?)) (define (constant-symbol? exp) (symbol? exp)) The source illustrates define (var? exp.

<details><summary>Brief (verbatim)</summary>

- (define (var? exp) (tagged-list? exp '?)) (define (constant-symbol? exp) (symbol? exp))

</details>

<details><summary>Full source</summary>

(define (var? [[exp]])

  ([[tagged-list]]? [[exp]] '?))

(define ([[constant-symbol]]? [[exp]]) (symbol? [[exp]]))

</details>

```scheme
(define (var? exp)

  (tagged-list? exp '?))

(define (constant-symbol? exp) (symbol? exp))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p13 -->

## 4.4.4.7 · Unique variables are

> [!summary] Takeaway
> Unique variables are constructed during rule application (in section 4.4.4.4 ) by means of the following procedures.

**Key:** Unique variables are constructed during rule application (in section 4.4.4.4 ) by means of the following procedures. The unique identifier for a rule application is a number, which is incremented each time a rule is applied.

<details><summary>Brief (verbatim)</summary>

- Unique variables are constructed during rule application (in section 4.4.4.4 ) by means of the following procedures.
- The unique identifier for a rule application is a number, which is incremented each time a rule is applied.

</details>

<details><summary>Full source</summary>

[[Unique]] variables [[are]] constructed during [[rule]] [[application]]
(in [[section]] 4.4.4.4 ) by means of
the following [[procedures]].  The [[unique]] identifier for a [[rule]]
[[application]] is a number, which is incremented each time a [[rule]] is
applied.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p14 -->

## 4.4.4.7 · define rule-counter 0

> [!summary] Takeaway
> (define rule-counter 0) (define (new-rule-application-id) (set! rule-counter (+ 1 rule-counter)) rule-counter) (define (make-new-variable var rule-application-id) (cons '? (cons rule-application-id (cdr var))))

**Key:** (define rule-counter 0) (define (new-rule-application-id) (set! rule-counter (+ 1 rule-counter)) rule-counter) (define (make-new-variable var rule-application-id) (cons '? (cons rule-application-id (cdr var)))) The source illustrates define rule-counter 0.

<details><summary>Brief (verbatim)</summary>

- (define rule-counter 0) (define (new-rule-application-id) (set! rule-counter (+ 1 rule-counter)) rule-counter) (define (make-new-variable var rule-application-id) (cons '? (cons rule-application-id (cdr var))))

</details>

<details><summary>Full source</summary>

(define [[rule]]-counter 0)

(define ([[new-rule-application-id]])

  (set! [[rule]]-counter (+ 1 [[rule]]-counter))

  [[rule]]-counter)

(define ([[make-new-variable]] var [[rule]]-[[application]]-id)

  ([[cons]] '? ([[cons]] [[rule]]-[[application]]-id (cdr var))))

</details>

```scheme
(define rule-counter 0)

(define (new-rule-application-id)

  (set! rule-counter (+ 1 rule-counter))

  rule-counter)

(define (make-new-variable var rule-application-id)

  (cons '? (cons rule-application-id (cdr var))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.7/p15 -->

## 4.4.4.7 · When query-driver-loop instantiates

> [!summary] Takeaway
> When query-driver-loop instantiates the query to print the answer, it converts any unbound pattern variables back to the right form for printing, using

**Key:** When query-driver-loop instantiates the query to print the answer, it converts any unbound pattern variables back to the right form for printing, using The source illustrates when query-driver-loop instantiates.

<details><summary>Brief (verbatim)</summary>

- When query-driver-loop instantiates the query to print the answer, it converts any unbound pattern variables back to the right form for printing, using

</details>

<details><summary>Full source</summary>

When [[query-driver-loop]] instantiates the [[query]] to print the
answer, it converts [[any]] unbound pattern variables back to the right
form for printing, [[using]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.7/p16 -->

## 4.4.4.7 · define (contract-question-mark variable

> [!summary] Takeaway
> (define (contract-question-mark variable) (string->symbol (string-append "?" (if (number? (cadr variable)) (string-append (symbol->string (caddr variable)) "-" (number->string (cadr variable))) (symbol->string (cadr variable))))))

**Key:** (define (contract-question-mark variable) (string->symbol (string-append "?" (if (number? (cadr variable)) (string-append (symbol->string (caddr variable)) "-" (number->string (cadr variable))) (symbol->string (cadr variable)))))) The source illustrates define (contract-question-mark variable.

<details><summary>Brief (verbatim)</summary>

- (define (contract-question-mark variable) (string->symbol (string-append "?" (if (number? (cadr variable)) (string-append (symbol->string (caddr variable)) "-" (number->string (cadr variable))) (symbol->string (cadr variable))))))

</details>

<details><summary>Full source</summary>

(define ([[contract-question-mark]] variable)

  (string->symbol

   ([[string-append]] "?"

     (if (number? (cadr variable))

         ([[string-append]] (symbol->string (caddr variable))

                        "-"

                        (number->string (cadr variable)))

         (symbol->string (cadr variable))))))

</details>

```scheme
(define (contract-question-mark variable)

  (string->symbol

   (string-append "?"

     (if (number? (cadr variable))

         (string-append (symbol->string (caddr variable))

                        "-"

                        (number->string (cadr variable)))

         (symbol->string (cadr variable))))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.8/p1 -->

## 4.4.4.8 · Frames are represented

> [!summary] Takeaway
> Frames are represented as lists of bindings, which are variable-value pairs:

**Key:** Frames are represented as lists of bindings, which are variable-value pairs: The source illustrates frames are represented.

<details><summary>Brief (verbatim)</summary>

- Frames are represented as lists of bindings, which are variable-value pairs:

</details>

<details><summary>Full source</summary>

[[Frames]] [[are]] represented as lists of bindings, which [[are]]
[[variable-value]] [[pairs]]:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p2 -->

## 4.4.4.8 · define (make-binding variable

> [!summary] Takeaway
> (define (make-binding variable value) (cons variable value)) (define (binding-variable binding) (car binding)) (define (binding-value binding) (cdr binding)) (define (binding-in-frame variable frame) (assoc variable frame)) (define (extend variable value frame) (cons (make-binding variable value) frame))

**Key:** (define (make-binding variable value) (cons variable value)) (define (binding-variable binding) (car binding)) (define (binding-value binding) (cdr binding)) (define (binding-in-frame variable frame) (assoc variable frame)) (define (extend variable value frame) (cons (make-binding variable value) frame)) The source illustrates define (make-binding variable.

<details><summary>Brief (verbatim)</summary>

- (define (make-binding variable value) (cons variable value)) (define (binding-variable binding) (car binding)) (define (binding-value binding) (cdr binding)) (define (binding-in-frame variable frame) (assoc variable frame)) (define (extend variable value frame) (cons (make-binding variable value) frame))

</details>

<details><summary>Full source</summary>

(define ([[make]]-binding variable value)

  ([[cons]] variable value))

(define (binding-variable binding)

  (car binding))

(define ([[binding-value]] binding)

  (cdr binding))

(define ([[binding-in-frame]] variable frame)

  ([[assoc]] variable frame))

(define ([[extend]] variable value frame)

  ([[cons]] ([[make]]-binding variable value) frame))

</details>

```scheme
(define (make-binding variable value)

  (cons variable value))

(define (binding-variable binding)

  (car binding))

(define (binding-value binding)

  (cdr binding))

(define (binding-in-frame variable frame)

  (assoc variable frame))

(define (extend variable value frame)

  (cons (make-binding variable value) frame))
```

<!-- uri: book://sicp/ch4/sec4.4.4.8/p3 -->

## 4.4.4.8 · Exercise 4.71

> [!summary] Takeaway
> Exercise 4.71.

**Key:** Exercise 4.71. Louis Reasoner wonders why the simple-query and disjoin procedures (section 4.4.4.2 ) are implemented using explicit delay operations, rather than being defined as follows:

<details><summary>Brief (verbatim)</summary>

- Exercise 4.71.
- Louis Reasoner wonders why the simple-query and disjoin procedures (section 4.4.4.2 ) are implemented using explicit delay operations, rather than being defined as follows:

</details>

<details><summary>Full source</summary>

Exercise 4.71. [[Louis Reasoner]] wonders [[why]] the [[simple-query]] [[and]] disjoin [[procedures]] ([[section]] 4.4.4.2 ) [[are]] implemented [[using]]
[[explicit]] [[delay]] operations, [[rather]] than being defined as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p4 -->

## 4.4.4.8 · define (simple-query query-pattern

> [!summary] Takeaway
> (define (simple-query query-pattern frame-stream) (stream-flatmap (lambda (frame) (stream-append (find-assertions query-pattern frame) (apply-rules query-pattern frame))) frame-stream)) (define (disjoin disjuncts frame-stream) (if (empty-disjunction? disjuncts) the-empty-stream (interleave (qeval (first-disjunct disjuncts) frame-stream) (disjoin (rest-disjuncts disjuncts) frame-stream))))

**Key:** (define (simple-query query-pattern frame-stream) (stream-flatmap (lambda (frame) (stream-append (find-assertions query-pattern frame) (apply-rules query-pattern frame))) frame-stream)) (define (disjoin disjuncts frame-stream) (if (empty-disjunction? disjuncts) the-empty-stream (interleave (qeval (first-disjunct disjuncts) frame-stream) (disjoin (rest-disjuncts disjuncts) frame-stream)))) The source illustrates define (simple-query query-pattern.

<details><summary>Brief (verbatim)</summary>

- (define (simple-query query-pattern frame-stream) (stream-flatmap (lambda (frame) (stream-append (find-assertions query-pattern frame) (apply-rules query-pattern frame))) frame-stream)) (define (disjoin disjuncts frame-stream) (if (empty-disjunction? disjuncts) the-empty-stream (interleave (qeval (first-disjunct disjuncts) frame-stream) (disjoin (rest-disjuncts disjuncts) frame-stream))))

</details>

<details><summary>Full source</summary>

(define ([[simple-query]] [[query]]-pattern [[frame-stream]])

  ([[stream-flatmap]]

   (lambda (frame)

     ([[stream-append]] ([[find-assertions]] [[query]]-pattern frame)

                    ([[apply-rules]] [[query]]-pattern frame)))

   [[frame-stream]]))

(define (disjoin disjuncts [[frame-stream]])

  (if ([[empty-disjunction]]? disjuncts)

      [[the-empty-stream]]

      (interleave

       (qeval ([[first-disjunct]] disjuncts) [[frame-stream]])

       (disjoin (rest-disjuncts disjuncts) [[frame-stream]]))))

</details>

```scheme
(define (simple-query query-pattern frame-stream)

  (stream-flatmap

   (lambda (frame)

     (stream-append (find-assertions query-pattern frame)

                    (apply-rules query-pattern frame)))

   frame-stream))

(define (disjoin disjuncts frame-stream)

  (if (empty-disjunction? disjuncts)

      the-empty-stream

      (interleave

       (qeval (first-disjunct disjuncts) frame-stream)

       (disjoin (rest-disjuncts disjuncts) frame-stream))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.8/p5 -->

## 4.4.4.8 · Can you give

> [!summary] Takeaway
> Can you give examples of queries where these simpler definitions would lead to undesirable behavior?

**Key:** Can you give examples of queries where these simpler definitions would lead to undesirable behavior? The source illustrates can you give.

<details><summary>Brief (verbatim)</summary>

- Can you give examples of queries where these simpler definitions would lead to undesirable behavior?

</details>

<details><summary>Full source</summary>

Can [[you]] [[give]] examples of queries where these simpler [[definitions]] would
lead to undesirable behavior?

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p6 -->

## 4.4.4.8 · Exercise 4.72

> [!summary] Takeaway
> Exercise 4.72.

**Key:** Exercise 4.72. Why do disjoin and stream-flatmap interleave the streams rather than simply append them?

<details><summary>Brief (verbatim)</summary>

- Exercise 4.72.
- Why do disjoin and stream-flatmap interleave the streams rather than simply append them?

</details>

<details><summary>Full source</summary>

Exercise 4.72. [[Why]] do disjoin [[and]] [[stream-flatmap]] interleave the
[[streams]] [[rather]] than simply append them?  [[Give]] examples that [[illustrate]]
[[why]] interleaving works [[better]].  ([[Hint]]: [[Why]] did we [[use]] interleave in
[[section]] 3.5.3 ?)

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p7 -->

## 4.4.4.8 · Exercise 4.73

> [!summary] Takeaway
> Exercise 4.73.

**Key:** Exercise 4.73. Why does flatten-stream use delay explicitly?

<details><summary>Brief (verbatim)</summary>

- Exercise 4.73.
- Why does flatten-stream use delay explicitly?

</details>

<details><summary>Full source</summary>

Exercise 4.73. [[Why]] [[does]] [[flatten-stream]] [[use]] [[delay]] explicitly?
What would be wrong with [[defining]] it as follows:

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p8 -->

## 4.4.4.8 · define (flatten-stream stream

> [!summary] Takeaway
> (define (flatten-stream stream) (if (stream-null? stream) the-empty-stream (interleave (stream-car stream) (flatten-stream (stream-cdr stream)))))

**Key:** (define (flatten-stream stream) (if (stream-null? stream) the-empty-stream (interleave (stream-car stream) (flatten-stream (stream-cdr stream))))) The source illustrates define (flatten-stream stream.

<details><summary>Brief (verbatim)</summary>

- (define (flatten-stream stream) (if (stream-null? stream) the-empty-stream (interleave (stream-car stream) (flatten-stream (stream-cdr stream)))))

</details>

<details><summary>Full source</summary>

(define ([[flatten-stream]] [[stream]])

  (if ([[stream]]-null? [[stream]])

      [[the-empty-stream]]

      (interleave

       ([[stream-car]] [[stream]])

       ([[flatten-stream]] ([[stream-cdr]] [[stream]])))))

</details>

```scheme
(define (flatten-stream stream)

  (if (stream-null? stream)

      the-empty-stream

      (interleave

       (stream-car stream)

       (flatten-stream (stream-cdr stream)))))
```

<!-- uri: book://sicp/ch4/sec4.4.4.8/p9 -->

## 4.4.4.8 · Exercise 4.74

> [!summary] Takeaway
> Exercise 4.74.

**Key:** Exercise 4.74. Alyssa P.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.74.
- Alyssa P.

</details>

<details><summary>Full source</summary>

Exercise 4.74. [[Alyssa]] P. [[Hacker]] proposes to [[use]] a simpler version of [[stream-flatmap]] in negate , [[lisp-value]] , [[and]] [[find-assertions]] .
She observes that the procedure that is mapped over the frame [[stream]]
in these cases always produces [[either]] the [[empty]] [[stream]] or a singleton
[[stream]], so no interleaving is needed when [[combining]] these [[streams]].

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p10 -->

## 4.4.4.8 · Fill in the

> [!summary] Takeaway
> Fill in the missing expressions in Alyssa's program.

**Key:** Fill in the missing expressions in Alyssa's program. The source illustrates fill in the.

<details><summary>Brief (verbatim)</summary>

- Fill in the missing expressions in Alyssa's program.

</details>

<details><summary>Full source</summary>

a. [[Fill]] in the missing expressions in [[Alyssa]]'s program.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p11 -->

## 4.4.4.8 · define (simple-stream-flatmap proc

> [!summary] Takeaway
> (define (simple-stream-flatmap proc s) (simple-flatten (stream-map proc s))) (define (simple-flatten stream) (stream-map <??> (stream-filter <??> stream)))

**Key:** (define (simple-stream-flatmap proc s) (simple-flatten (stream-map proc s))) (define (simple-flatten stream) (stream-map <??> (stream-filter <??> stream))) The source illustrates define (simple-stream-flatmap proc.

<details><summary>Brief (verbatim)</summary>

- (define (simple-stream-flatmap proc s) (simple-flatten (stream-map proc s))) (define (simple-flatten stream) (stream-map <??> (stream-filter <??> stream)))

</details>

<details><summary>Full source</summary>

(define ([[simple-stream-flatmap]] proc s)

  ([[simple-flatten]] ([[stream-map]] proc s)))


(define ([[simple-flatten]] [[stream]])

  ([[stream-map]] <??>

              ([[stream-filter]] <??> [[stream]])))

</details>

```scheme
(define (simple-stream-flatmap proc s)

  (simple-flatten (stream-map proc s)))


(define (simple-flatten stream)

  (stream-map <??>

              (stream-filter <??> stream)))
```

<!-- uri: book://sicp/ch4/sec4.4.4.8/p12 -->

## 4.4.4.8 · Does the query

> [!summary] Takeaway
> Does the query system's behavior change if we change it in this way?

**Key:** Does the query system's behavior change if we change it in this way? The source illustrates does the query.

<details><summary>Brief (verbatim)</summary>

- Does the query system's behavior change if we change it in this way?

</details>

<details><summary>Full source</summary>

b. [[Does]] the [[query]] system's behavior [[change]] if we [[change]] it in this way?

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p13 -->

## 4.4.4.8 · Exercise 4.75

> [!summary] Takeaway
> Exercise 4.75.

**Key:** Exercise 4.75. Implement for the query language a new special form called unique .

<details><summary>Brief (verbatim)</summary>

- Exercise 4.75.
- Implement for the query language a new special form called unique .

</details>

<details><summary>Full source</summary>

Exercise 4.75. [[Implement]] for the [[query]] language a new special form called [[unique]] . [[Unique]] should succeed if there is precisely [[one]] item
in the [[data]] base satisfying a specified [[query]].  For example,

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p14 -->

## 4.4.4.8 · unique (job ?x

> [!summary] Takeaway
> (unique (job ?x (computer wizard)))

**Key:** (unique (job ?x (computer wizard))) The source illustrates unique (job ?x.

<details><summary>Brief (verbatim)</summary>

- (unique (job ?x (computer wizard)))

</details>

<details><summary>Full source</summary>

([[unique]] (job ?x ([[computer]] wizard)))

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p15 -->

## 4.4.4.8 · should print the

> [!summary] Takeaway
> should print the one-item stream

**Key:** should print the one-item stream The source illustrates should print the.

<details><summary>Brief (verbatim)</summary>

- should print the one-item stream

</details>

<details><summary>Full source</summary>

should print the [[one]]-item [[stream]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p16 -->

## 4.4.4.8 · unique (job (Bitdiddle

> [!summary] Takeaway
> (unique (job (Bitdiddle Ben) (computer wizard)))

**Key:** (unique (job (Bitdiddle Ben) (computer wizard))) The source illustrates unique (job (bitdiddle.

<details><summary>Brief (verbatim)</summary>

- (unique (job (Bitdiddle Ben) (computer wizard)))

</details>

<details><summary>Full source</summary>

([[unique]] (job (Bitdiddle [[Ben]]) ([[computer]] wizard)))

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p17 -->

## 4.4.4.8 · since Ben is

> [!summary] Takeaway
> since Ben is the only computer wizard, and

**Key:** since Ben is the only computer wizard, and The source illustrates since ben is.

<details><summary>Brief (verbatim)</summary>

- since Ben is the only computer wizard, and

</details>

<details><summary>Full source</summary>

[[since]] [[Ben]] is the only [[computer]] wizard, [[and]]

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p18 -->

## 4.4.4.8 · unique (job ?x

> [!summary] Takeaway
> (unique (job ?x (computer programmer)))

**Key:** (unique (job ?x (computer programmer))) The source illustrates unique (job ?x.

<details><summary>Brief (verbatim)</summary>

- (unique (job ?x (computer programmer)))

</details>

<details><summary>Full source</summary>

([[unique]] (job ?x ([[computer]] programmer)))

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p19 -->

## 4.4.4.8 · should print the

> [!summary] Takeaway
> should print the empty stream, since there is more than one computer programmer.

**Key:** should print the empty stream, since there is more than one computer programmer. Moreover,

<details><summary>Brief (verbatim)</summary>

- should print the empty stream, since there is more than one computer programmer.
- Moreover,

</details>

<details><summary>Full source</summary>

should print the [[empty]] [[stream]], [[since]] there is more than [[one]] [[computer]]
programmer.  [[Moreover]],

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p20 -->

## 4.4.4.8 · and (job ?x

> [!summary] Takeaway
> (and (job ?x ?j) (unique (job ?anyone ?j)))

**Key:** (and (job ?x ?j) (unique (job ?anyone ?j))) The source illustrates and (job ?x.

<details><summary>Brief (verbatim)</summary>

- (and (job ?x ?j) (unique (job ?anyone ?j)))

</details>

<details><summary>Full source</summary>

([[and]] (job ?x ?j) ([[unique]] (job ?anyone ?j)))

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p21 -->

## 4.4.4.8 · should list all

> [!summary] Takeaway
> should list all the jobs that are filled by only one person, and the people who fill them.

**Key:** should list all the jobs that are filled by only one person, and the people who fill them. The source illustrates should list all.

<details><summary>Brief (verbatim)</summary>

- should list all the jobs that are filled by only one person, and the people who fill them.

</details>

<details><summary>Full source</summary>

should [[list]] all the jobs that [[are]] filled by only [[one]] person, [[and]] the
[[people]] who [[fill]] them.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p22 -->

## 4.4.4.8 · There are two

> [!summary] Takeaway
> There are two parts to implementing unique .

**Key:** There are two parts to implementing unique . The first is to write a procedure that handles this special form, and the second is to make qeval dispatch to that procedure.

<details><summary>Brief (verbatim)</summary>

- There are two parts to implementing unique .
- The first is to write a procedure that handles this special form, and the second is to make qeval dispatch to that procedure.

</details>

<details><summary>Full source</summary>

There [[are]] [[two]] parts to [[implementing]] [[unique]] .  The first is to
[[write]] a procedure that handles this special form, [[and]] the second is to [[make]] qeval dispatch to that procedure.  The second [[part]] is trivial,
[[since]] qeval [[does]] [[its]] dispatching in a [[data-directed]] way.  If
[[your]] procedure is called [[uniquely-asserted]] , all [[you]] need to do
is

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p23 -->

## 4.4.4.8 · put 'unique 'qeval

> [!summary] Takeaway
> (put 'unique 'qeval uniquely-asserted)

**Key:** (put 'unique 'qeval uniquely-asserted) The source illustrates put 'unique 'qeval.

<details><summary>Brief (verbatim)</summary>

- (put 'unique 'qeval uniquely-asserted)

</details>

<details><summary>Full source</summary>

(put '[[unique]] 'qeval [[uniquely-asserted]])

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p24 -->

## 4.4.4.8 · and qeval will

> [!summary] Takeaway
> and qeval will dispatch to this procedure for every query whose type ( car ) is the symbol unique .

**Key:** and qeval will dispatch to this procedure for every query whose type ( car ) is the symbol unique . The source illustrates and qeval will.

<details><summary>Brief (verbatim)</summary>

- and qeval will dispatch to this procedure for every query whose type ( car ) is the symbol unique .

</details>

<details><summary>Full source</summary>

[[and]] qeval will dispatch to this procedure for every [[query]] whose [[type]] ( car ) is the symbol [[unique]] .

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p25 -->

## 4.4.4.8 · The real problem

> [!summary] Takeaway
> The real problem is to write the procedure uniquely-asserted .

**Key:** The real problem is to write the procedure uniquely-asserted . This should take as input the contents ( cdr ) of the unique query, together with a stream of frames.

<details><summary>Brief (verbatim)</summary>

- The real problem is to write the procedure uniquely-asserted .
- This should take as input the contents ( cdr ) of the unique query, together with a stream of frames.

</details>

<details><summary>Full source</summary>

The real problem is to [[write]] the procedure [[uniquely-asserted]] .
This should take as input the [[contents]] ( cdr ) of the [[unique]] [[query]], together with a [[stream]] of [[frames]].  For each frame in
the [[stream]], it should [[use]] qeval to [[find]] the [[stream]] of all
extensions to the frame that satisfy the [[given]] [[query]].  [[Any]] [[stream]] that
[[does]] not have exactly [[one]] item in it should be eliminated.  The
remaining [[streams]] should be passed back to be accumulated into [[one]] big
[[stream]] that is the result of the [[unique]] [[query]].  This is similar
to the implementation of the not special form.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p26 -->

## 4.4.4.8 · Test your implementation

> [!summary] Takeaway
> Test your implementation by forming a query that lists all people who supervise precisely one person.

**Key:** Test your implementation by forming a query that lists all people who supervise precisely one person. The source illustrates test your implementation.

<details><summary>Brief (verbatim)</summary>

- Test your implementation by forming a query that lists all people who supervise precisely one person.

</details>

<details><summary>Full source</summary>

[[Test]] [[your]] implementation by forming a [[query]] that lists all [[people]] who
supervise precisely [[one]] person.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p27 -->

## 4.4.4.8 · Exercise 4.76

> [!summary] Takeaway
> Exercise 4.76.

**Key:** Exercise 4.76. Our implementation of and as a series combination of queries (figure 4.5 ) is elegant, but it is inefficient because in processing the second query of the and we must scan the data base for each frame produced by the first query.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.76.
- Our implementation of and as a series combination of queries (figure 4.5 ) is elegant, but it is inefficient because in processing the second query of the and we must scan the data base for each frame produced by the first query.

</details>

<details><summary>Full source</summary>

Exercise 4.76. [[Our]] implementation of [[and]] as a series combination of queries
([[figure]] 4.5 ) is elegant, [[but]] it is inefficient because in
processing the second [[query]] of the [[and]] we must scan the [[data]]
base for each frame produced by the first [[query]].  If the [[data]] base has N [[elements]], [[and]] a [[typical]] [[query]] produces a number of output [[frames]]
proportional to N (say N / k ), then scanning the [[data]] base for each
frame produced by the first [[query]] will require N 2 / k [[calls]] to the
pattern matcher.  [[Another]] approach would be to process the [[two]] clauses
of the [[and]] separately, then look for all [[pairs]] of output [[frames]]
that [[are]] compatible.  If each [[query]] produces N / k output [[frames]], then
this means that we must perform N 2 / k 2 compatibility checks – a
factor of k fewer than the number of matches required in [[our]] current
method.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p28 -->

## 4.4.4.8 · Devise an implementation

> [!summary] Takeaway
> Devise an implementation of and that uses this strategy.

**Key:** Devise an implementation of and that uses this strategy. You must implement a procedure that takes two frames as inputs, checks whether the bindings in the frames are compatible, and, if so, produces a frame that merges the two sets of bindings.

<details><summary>Brief (verbatim)</summary>

- Devise an implementation of and that uses this strategy.
- You must implement a procedure that takes two frames as inputs, checks whether the bindings in the frames are compatible, and, if so, produces a frame that merges the two sets of bindings.

</details>

<details><summary>Full source</summary>

[[Devise]] an implementation of [[and]] that uses this strategy.  [[You]]
must [[implement]] a procedure that takes [[two]] [[frames]] as inputs, checks
whether the bindings in the [[frames]] [[are]] compatible, [[and]], if so,
produces a frame that merges the [[two]] sets of bindings.  This operation
is similar to unification.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p29 -->

## 4.4.4.8 · Exercise 4.77

> [!summary] Takeaway
> Exercise 4.77.

**Key:** Exercise 4.77. In section 4.4.3 we saw that not and lisp-value can cause the query language to give “wrong” answers if these filtering operations are applied to frames in which variables are unbound.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.77.
- In section 4.4.3 we saw that not and lisp-value can cause the query language to give “wrong” answers if these filtering operations are applied to frames in which variables are unbound.

</details>

<details><summary>Full source</summary>

Exercise 4.77. In [[section]] 4.4.3 we saw that not [[and]] [[lisp-value]] can cause the [[query]] language to [[give]] “wrong” answers if
these filtering operations [[are]] applied to [[frames]] in which variables
[[are]] unbound.  [[Devise]] a way to fix this shortcoming.  [[One]] idea is to
perform the filtering in a “delayed” manner by appending to the
frame a “promise” to filter that is fulfilled only when enough
variables have been bound to [[make]] the operation possible.  We could
wait to perform filtering until all other operations have been
performed.  However, for efficiency's sake, we would [[like]] to perform
filtering as soon as possible so as to cut down on the number of
intermediate [[frames]] generated.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p30 -->

## 4.4.4.8 · Exercise 4.78

> [!summary] Takeaway
> Exercise 4.78.

**Key:** Exercise 4.78. Redesign the query language as a nondeterministic program to be implemented using the evaluator of section 4.3 , rather than as a stream process.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.78.
- Redesign the query language as a nondeterministic program to be implemented using the evaluator of section 4.3 , rather than as a stream process.

</details>

<details><summary>Full source</summary>

Exercise 4.78. [[Redesign]] the [[query]] language as a [[nondeterministic]] program to be
implemented [[using]] the evaluator of
[[section]] 4.3 , [[rather]] than as a [[stream]]
process.  In this approach, each [[query]] will [[produce]] a single answer
([[rather]] than the [[stream]] of all answers) [[and]] the user can [[type]] [[try-again]] to [[see]] more answers.  [[You]] should [[find]] that much of the
mechanism we built in this [[section]] is subsumed by [[nondeterministic]]
search [[and]] backtracking.  [[You]] will probably also [[find]], however, that
[[your]] new [[query]] language has subtle differences in behavior from the
[[one]] implemented [[here]].  Can [[you]] [[find]] examples that [[illustrate]] this
difference?

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p31 -->

## 4.4.4.8 · Exercise 4.79

> [!summary] Takeaway
> Exercise 4.79.

**Key:** Exercise 4.79. When we implemented the Lisp evaluator in section 4.1 , we saw how to use local environments to avoid name conflicts between the parameters of procedures.

<details><summary>Brief (verbatim)</summary>

- Exercise 4.79.
- When we implemented the Lisp evaluator in section 4.1 , we saw how to use local environments to avoid name conflicts between the parameters of procedures.

</details>

<details><summary>Full source</summary>

Exercise 4.79. When we implemented the [[Lisp]] evaluator in [[section]] 4.1 ,
we saw [[how]] to [[use]] local environments to avoid name conflicts between
the parameters of [[procedures]].  For example, in evaluating

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p32 -->

## 4.4.4.8 · define (square x

> [!summary] Takeaway
> (define (square x) (* x x)) (define (sum-of-squares x y) (+ (square x) (square y))) (sum-of-squares 3 4)

**Key:** (define (square x) (* x x)) (define (sum-of-squares x y) (+ (square x) (square y))) (sum-of-squares 3 4) The source illustrates define (square x.

<details><summary>Brief (verbatim)</summary>

- (define (square x) (* x x)) (define (sum-of-squares x y) (+ (square x) (square y))) (sum-of-squares 3 4)

</details>

<details><summary>Full source</summary>

(define (square x)

  (* x x))

(define ([[sum-of-squares]] x y)

  (+ (square x) (square y)))

([[sum-of-squares]] 3 4)

</details>

```scheme
(define (square x)

  (* x x))

(define (sum-of-squares x y)

  (+ (square x) (square y)))

(sum-of-squares 3 4)
```

<!-- uri: book://sicp/ch4/sec4.4.4.8/p33 -->

## 4.4.4.8 · there is no

> [!summary] Takeaway
> there is no confusion between the x in square and the x in sum-of-squares , because we evaluate the body of each procedure in an environment that is specially constructed to contain bindings for the local variables.

**Key:** there is no confusion between the x in square and the x in sum-of-squares , because we evaluate the body of each procedure in an environment that is specially constructed to contain bindings for the local variables. In the query system, we used a different strategy to avoid name conflicts in applying rules.

<details><summary>Brief (verbatim)</summary>

- there is no confusion between the x in square and the x in sum-of-squares , because we evaluate the body of each procedure in an environment that is specially constructed to contain bindings for the local variables.
- In the query system, we used a different strategy to avoid name conflicts in applying rules.

</details>

<details><summary>Full source</summary>

there is no confusion between the x in square [[and]] the x in [[sum-of-squares]] , because we [[evaluate]] the body of each
procedure in an environment that is specially constructed to contain
bindings for the local variables.  In the [[query]] system, we used a
different strategy to avoid name conflicts in [[applying]] [[rules]].  Each
time we [[apply]] a [[rule]] we rename the variables with new names that [[are]]
guaranteed to be [[unique]].  The analogous strategy for the [[Lisp]]
evaluator would be to do away with local environments [[and]] simply
rename the variables in the body of a procedure each time we [[apply]] the
procedure.

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p34 -->

## 4.4.4.8 · Implement for the

> [!summary] Takeaway
> Implement for the query language a rule-application method that uses environments rather than renaming.

**Key:** Implement for the query language a rule-application method that uses environments rather than renaming. See if you can build on your environment structure to create constructs in the query language for dealing with large systems, such as the rule analog of block-structured procedures.

<details><summary>Brief (verbatim)</summary>

- Implement for the query language a rule-application method that uses environments rather than renaming.
- See if you can build on your environment structure to create constructs in the query language for dealing with large systems, such as the rule analog of block-structured procedures.

</details>

<details><summary>Full source</summary>

[[Implement]] for the [[query]] language a [[rule]]-[[application]] method that uses
environments [[rather]] than renaming.  [[See]] if [[you]] can [[build]] on [[your]]
environment structure to create constructs in the [[query]] language for
[[dealing]] with large systems, such as the [[rule]] analog of
[[block-structured]] [[procedures]].  Can [[you]] relate [[any]] of this to the
problem of making deductions in a context (e.g., “If I supposed that P were true, then I would be able to deduce A [[and]] B .”) as a
method of problem solving?  (This problem is open-ended.  A good
answer is probably worth a Ph.D.)

</details>

<!-- uri: book://sicp/ch4/sec4.4.4.8/p35 -->

## 4.4.4.8 · 58 Logic programming

> [!summary] Takeaway
> 58 Logic programming has grown out of a long history of research in automatic theorem proving.

**Key:** 58 Logic programming has grown out of a long history of research in automatic theorem proving. Early theorem-proving programs could accomplish very little, because they exhaustively searched the space of possible proofs.

<details><summary>Brief (verbatim)</summary>

- 58 Logic programming has grown out of a long history of research in automatic theorem proving.
- Early theorem-proving programs could accomplish very little, because they exhaustively searched the space of possible proofs.

</details>

<details><summary>Full source</summary>

58 [[Logic]] programming has grown out of a long [[history]] of research in automatic theorem proving.  Early
theorem-proving [[programs]] could accomplish very little, because [[they]]
exhaustively searched the space of possible proofs.  The major
breakthrough that made such a search plausible was the discovery in
the early 1960s of the unification [[algorithm]] [[and]] the resolution principle (Robinson 1965).  Resolution was used, for
example, by Green [[and]] Raphael (1968) ([[see]] also Green 1969) as the
basis for a deductive question-answering system.  During most of this
period, researchers concentrated on [[algorithms]] that [[are]] guaranteed to
[[find]] a proof if [[one]] exists.  Such [[algorithms]] were difficult to control
[[and]] to direct [[toward]] a proof. Hewitt (1969) recognized the
possibility of merging the control structure of a programming language
with the operations of a [[logic]]-manipulation system, leading to the
work in automatic search mentioned in [[section]] 4.3.1 (footnote 47 ).  At the same time that this was being done, [[Colmerauer]], in Marseille, was developing [[rule]]-based systems for
manipulating natural language ([[see]] [[Colmerauer]] et al. 1973).  He
invented a programming language called Prolog for [[representing]] those
[[rules]]. [[Kowalski]] (1973; 1979), in Edinburgh, recognized that [[execution]]
of a Prolog program could be interpreted as proving theorems ([[using]] a
proof technique called linear Horn-clause resolution).  The merging of
the last [[two]] strands led to the [[logic]]-programming movement.  Thus, in
assigning credit for the development of [[logic]] programming, the [[French]]
can point to Prolog's genesis at the University of Marseille, while
the [[British]] can highlight the work at the University of Edinburgh.
[[According]] to [[people]] at [[MIT]], [[logic]] programming was developed by these
groups in an attempt to [[figure]] out what Hewitt was talking about in
[[his]] brilliant [[but]] impenetrable Ph.D. thesis.  For a [[history]] of [[logic]] programming, [[see]] Robinson 1983. 59 To
[[see]] the correspondence between the [[rules]] [[and]] the procedure, [[let]] x in the procedure (where x is nonempty) correspond to ([[cons]] u v) in the [[rule]].  Then z in the [[rule]] corresponds to the append of (cdr x) [[and]] y . 60 This certainly [[does]] not
relieve the user of the entire problem of [[how]] to [[compute]] the answer.
There [[are]] many different mathematically equivalent sets of [[rules]] for
formulating the append relation, only some of which can be
turned into [[effective]] devices for [[computing]] in [[any]] direction.  In
[[addition]], [[sometimes]] “what is” information gives no clue “[[how]] to”
[[compute]] an answer.  For example, consider the problem of [[computing]] the y such that y 2 = x . 61 Interest in [[logic]] programming peaked during the early 80s when the Japanese government began an ambitious
project aimed at [[building]] superfast [[computers]] optimized to [[run]] [[logic]]
programming languages.  The speed of such [[computers]] was to be measured
in LIPS (Logical Inferences Per Second) [[rather]] than the usual FLOPS
(FLoating-point Operations Per Second).  [[Although]] the project
succeeded in developing hardware [[and]] software as originally planned,
the international [[computer]] industry moved in a different direction.
[[See]] [[Feigenbaum]] [[and]] Shrobe 1993 for an overview [[evaluation]] of the
Japanese project.  The [[logic]] programming community has also moved on
to consider relational programming based on techniques other than
simple pattern matching, such as the ability to deal with numerical
[[constraints]] such as the ones illustrated in the constraint-propagation
system of [[section]] 3.3.5 . 62 This uses the [[dotted-tail]] notation introduced in
exercise 2.20 . 63 [[Actually]], this description of not is valid only for simple cases.  The real behavior of not is more complex.  We will [[examine]] not 's peculiarities in
sections 4.4.2 [[and]] 4.4.3 . 64 [[Lisp-value]] should be used only to perform an operation not provided in the [[query]] language.  In particular, it should not
be used to [[test]] equality ([[since]] that is what the matching in the
[[query]] language is designed to do) or inequality ([[since]] that can
be done with the same [[rule]] shown below). 65 Notice that we do not need same in order to [[make]] [[two]] things be
the same: We [[just]] [[use]] the same pattern variable for each – in effect,
we have [[one]] thing [[instead]] of [[two]] things in the first place.  For
example, [[see]] ?town in the [[lives-near]] [[rule]] [[and]] ?[[middle-manager]] in the wheel [[rule]] below. Same is useful when we want to force [[two]] things to be
different, such as ?person-1 [[and]] ?person-2 in the [[lives-near]] [[rule]].  [[Although]] [[using]] the same pattern variable in [[two]]
parts of a [[query]] forces the same value to appear in [[both]] places, [[using]]
different pattern variables [[does]] not force different values to appear.
(The values assigned to different pattern variables may be the same or
different.) 66 We will also allow [[rules]] without bodies, as in same , [[and]] we will interpret such a [[rule]] to mean that the [[rule]]
conclusion is satisfied by [[any]] values of the variables. 67 Because matching is [[generally]] very expensive, we would [[like]] to avoid [[applying]] the full matcher to every element of the [[data]]
base.  This is [[usually]] arranged by breaking up the process into a
fast, coarse match [[and]] the final match.  The coarse match filters the
[[data]] base to [[produce]] a small set of candidates for the final match.
With care, we can arrange [[our]] [[data]] base so that some of the work of
coarse matching can be done when the [[data]] base is constructed [[rather]] then when we want to select the candidates.  This is called indexing the [[data]] base.  There is a vast [[technology]] built around
[[data-base]]-indexing schemes.  [[Our]] implementation, described in
[[section]] 4.4.4 , contains a
simple-minded form of such an optimization. 68 [[But]] this kind of exponential explosion is not common in [[and]] queries because the added conditions tend to reduce [[rather]] than expand
the number of [[frames]] produced. 69 There is a large literature on [[data-base]]-management
systems that is concerned with [[how]] to handle complex queries
efficiently. 70 There is a subtle difference between this filter
implementation of not [[and]] the usual meaning of not in
mathematical [[logic]].  [[See]] [[section]] 4.4.3 . 71 In [[one]]-sided pattern matching, all the equations that
contain pattern variables [[are]] [[explicit]] [[and]] [[already]] solved for the
unknown (the pattern variable). 72 [[Another]] way to [[think]] of unification is that it generates the most
general pattern that is a specialization of the [[two]] input patterns.
That is, the unification of (?x a) [[and]] ((b ?y) ?z) is ((b ?y) a) , [[and]] the unification of (?x a ?y) [[and]] (?y ?z
a) , discussed above, is (a a a) .
For [[our]] implementation, it is more convenient to [[think]] of the result
of unification as a frame [[rather]] than a pattern. 73 [[Since]] unification is a generalization of matching, we could simplify the system by [[using]] the
unifier to [[produce]] [[both]] [[streams]].  Treating the easy case with the
simple matcher, however, illustrates [[how]] matching (as opposed to
full-blown unification) can be useful in [[its]] own right. 74 The reason we [[use]] [[streams]] ([[rather]] than lists) of [[frames]] is that the [[recursive]] [[application]] of [[rules]] can generate
infinite [[numbers]] of values that satisfy a [[query]].  The delayed
[[evaluation]] embodied in [[streams]] is crucial [[here]]: The system will print
responses [[one]] by [[one]] as [[they]] [[are]] generated, regardless of whether
there [[are]] a finite or infinite number of responses. 75 That a particular method of inference is
legitimate is not a trivial assertion.  [[One]] must prove that if [[one]]
starts with true premises, only true conclusions can be derived.  The
method of inference represented by [[rule]] applications is modus
ponens , the familiar method of inference that says that if A is
true [[and]] A implies B is true, then we may conclude that B is true. 76 We must qualify this statement by
agreeing that, in speaking of the “inference” accomplished by a
[[logic]] program, we assume that the [[computation]] terminates.
[[Unfortunately]], [[even]] this qualified statement is false for [[our]]
implementation of the [[query]] language ([[and]] also false for [[programs]] in
Prolog [[and]] most other current [[logic]] programming languages) because of
[[our]] [[use]] of not [[and]] [[lisp-value]] .  As we will [[describe]] below,
the not implemented in the [[query]] language is not always
consistent with the not of mathematical [[logic]], [[and]] [[lisp-value]] introduces [[additional]] complications.  We could [[implement]] a
language consistent with mathematical [[logic]] by simply removing not [[and]] [[lisp-value]] from the language [[and]] agreeing to [[write]]
[[programs]] [[using]] only simple queries, [[and]] , [[and]] or .  However,
this would greatly restrict the expressive power of the language.  [[One]]
of the major concerns of research in [[logic]] programming is to [[find]] ways
to achieve more consistency with mathematical [[logic]] without unduly
sacrificing expressive power. 77 This is not a problem of the [[logic]] [[but]] [[one]] of the
procedural interpretation of the [[logic]] provided by [[our]] interpreter.
We could [[write]] an interpreter that would not fall into a loop [[here]].
For example, we could enumerate all the proofs derivable from [[our]]
assertions [[and]] [[our]] [[rules]] in a breadth-first [[rather]] than a [[depth-first]]
order.  However, such a system makes it more difficult to take
advantage of the order of deductions in [[our]] [[programs]].  [[One]] attempt to
[[build]] sophisticated control into such a program is described in deKleer et al. 1977.  [[Another]] technique, which [[does]] not lead to such
serious control problems, is to put in special knowledge, such as
detectors for particular kinds of loops
(exercise 4.67 ).  However, there can be no
general [[scheme]] for reliably preventing a system from going down
infinite paths in performing deductions.  [[Imagine]] a diabolical [[rule]] of
the form “To [[show]] P ( x ) is true, [[show]] that P ( f ( x )) is true,” for
some suitably chosen function f . 78 Consider the [[query]] (not (baseball-fan ([[Bitdiddle Ben]]))) .  The system finds that (baseball-fan ([[Bitdiddle Ben]])) is not in the [[data]] base, so the [[empty]]
frame [[does]] not satisfy the pattern [[and]] is not filtered out of the
initial [[stream]] of [[frames]].  The result of the [[query]] is thus the [[empty]]
frame, which is used to instantiate the input [[query]] to [[produce]] (not (baseball-fan ([[Bitdiddle Ben]]))) . 79 A discussion [[and]] justification of this treatment of not can be found in the article by [[Clark]] (1978). 80 In general, unifying ?y with an expression involving ?y would require [[our]] being able to [[find]] a fixed point of the
equation ?y =  < expression involving ?y >.  It is
[[sometimes]] possible to syntactically form an expression that appears to
be the solution.  For example, ?y = (f ?y) seems to have
the fixed point (f (f (f ... ))) , which we can [[produce]] by
beginning with the expression (f ?y) [[and]] repeatedly substituting (f ?y) for ?y .  [[Unfortunately]], not every such equation has
a meaningful fixed point.  The issues that arise [[here]] [[are]] similar to
the issues of manipulating infinite series in [[mathematics]].  For
example, we know that 2 is the solution to the equation y =  1  + y /2.
Beginning with the expression 1  + y /2 [[and]] repeatedly substituting 1
 + y /2 for y gives which leads to However, if we [[try]] the same manipulation beginning with the
observation that  - 1 is the solution to the equation y =  1  +  2 y , we
obtain which leads to [[Although]] the formal manipulations used in deriving these [[two]] equations
[[are]] identical, the first result is a valid assertion about infinite
series [[but]] the second is not.  [[Similarly]], for [[our]] unification results,
reasoning with an arbitrary syntactically constructed expression may
lead to [[errors]]. 81 [[Most Lisp]] systems [[give]] the user the ability to
[[modify]] the ordinary [[read]] procedure to perform such
transformations by [[defining]] reader macro characters .  [[Quoted]]
expressions [[are]] [[already]] handled in this way: The reader automatically
translates 'expression into (quote expression) [[before]] the
evaluator sees it.  We could arrange for ?expression to be
transformed into (? expression) in the same way; however, for
the sake of clarity we have included the transformation procedure [[here]]
explicitly. [[Expand-question-mark]] [[and]] [[contract-question-mark]] [[use]]
several [[procedures]] with string in [[their]] names.
These [[are]] [[Scheme]] primitives.

</details>
