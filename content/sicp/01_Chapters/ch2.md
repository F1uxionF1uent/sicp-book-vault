---
title: "SICP — Chapter 2: Building Abstractions with Data"
lang: en
tags: [sicp, chapter-2]
---

# Chapter 2

<!-- uri: book://sicp/ch2/sec2/p1 -->

## 2 · Building Abstractions with

> [!summary] Takeaway
> Building Abstractions with Data

**Key:** Building Abstractions with Data The source illustrates building abstractions with.

<details><summary>Brief (verbatim)</summary>

- Building Abstractions with Data

</details>

<details><summary>Full source</summary>

[[Building Abstractions]] with [[Data]]

</details>

<!-- uri: book://sicp/ch2/sec2/p2 -->

## 2 · We now come

> [!summary] Takeaway
> We now come to the decisive step of mathematical abstraction: we forget about what the symbols stand for. ...

**Key:** We now come to the decisive step of mathematical abstraction: we forget about what the symbols stand for. ... [The mathematician] need not be idle; there are many operations which he may carry out with these symbols, without ever having to look at the things they stand for.

<details><summary>Brief (verbatim)</summary>

- We now come to the decisive step of mathematical abstraction: we forget about what the symbols stand for. ...
- [The mathematician] need not be idle; there are many operations which he may carry out with these symbols, without ever having to look at the things they stand for.

</details>

<details><summary>Full source</summary>

We now come to the decisive step of mathematical abstraction: we
forget about what the symbols stand for. ... [The mathematician]
need not be idle; there [[are]] many operations which he may [[carry]] out
with these symbols, without ever [[having]] to look at the things [[they]]
stand for.

</details>

<!-- uri: book://sicp/ch2/sec2/p3 -->

## 2 · Hermann Weyl, The

> [!summary] Takeaway
> Hermann Weyl, The Mathematical Way of Thinking

**Key:** Hermann Weyl, The Mathematical Way of Thinking The source illustrates hermann weyl, the.

<details><summary>Brief (verbatim)</summary>

- Hermann Weyl, The Mathematical Way of Thinking

</details>

<details><summary>Full source</summary>

[[Hermann Weyl]], [[The Mathematical Way]] of Thinking

</details>

<!-- uri: book://sicp/ch2/sec2/p4 -->

## 2 · We concentrated in

> [!summary] Takeaway
> We concentrated in chapter 1 on computational processes and on the role of procedures in program design.

**Key:** We concentrated in chapter 1 on computational processes and on the role of procedures in program design. We saw how to use primitive data (numbers) and primitive operations (arithmetic operations), how to combine procedures to form compound procedures through composition, conditionals, and the use of parameters, and how to abstract procedures by using define .

<details><summary>Brief (verbatim)</summary>

- We concentrated in chapter 1 on computational processes and on the role of procedures in program design.
- We saw how to use primitive data (numbers) and primitive operations (arithmetic operations), how to combine procedures to form compound procedures through composition, conditionals, and the use of parameters, and how to abstract procedures by using define .

</details>

<details><summary>Full source</summary>

We concentrated in chapter 1 on [[computational]] [[processes]] [[and]] on the
role of [[procedures]] in program [[design]].  We saw [[how]] to [[use]] primitive
[[data]] ([[numbers]]) [[and]] primitive operations (arithmetic operations), [[how]] to
combine [[procedures]] to form [[compound]] [[procedures]] through composition,
[[conditionals]], [[and]] the [[use]] of parameters, [[and]] [[how]] to [[abstract]]
[[procedures]] by [[using]] define .  We saw that a procedure can be
regarded as a pattern for the local evolution of a process, [[and]] we
classified, reasoned about, [[and]] performed simple algorithmic analyses
of some common patterns for [[processes]] as embodied in [[procedures]].  We
also saw that [[higher-order]] [[procedures]] enhance the power of [[our]]
language by enabling us to manipulate, [[and]] thereby to reason in [[terms]]
of, general methods of [[computation]].  This is much of the essence of
programming.

</details>

<!-- uri: book://sicp/ch2/sec2/p5 -->

## 2 · In this chapter

> [!summary] Takeaway
> In this chapter we are going to look at more complex data.

**Key:** In this chapter we are going to look at more complex data. All the procedures in chapter 1 operate on simple numerical data, and simple data are not sufficient for many of the problems we wish to address using computation.

<details><summary>Brief (verbatim)</summary>

- In this chapter we are going to look at more complex data.
- All the procedures in chapter 1 operate on simple numerical data, and simple data are not sufficient for many of the problems we wish to address using computation.

</details>

<details><summary>Full source</summary>

In this chapter we [[are]] going to look at more complex [[data]].  All the
[[procedures]] in chapter 1 operate on simple numerical [[data]], [[and]] simple
[[data]] [[are]] not sufficient for many of the problems we wish to [[address]]
[[using]] [[computation]].  [[Programs]] [[are]] typically designed to model complex
phenomena, [[and]] more [[often]] than not [[one]] must construct [[computational]]
[[objects]] that have several parts in order to model [[real-world]] phenomena
that have several aspects.  Thus, [[whereas]] [[our]] focus in chapter 1 was
on [[building abstractions]] by [[combining]] [[procedures]] to form [[compound]]
[[procedures]], we turn in this chapter to [[another]] key aspect of [[any]]
programming language: the means it provides for [[building abstractions]]
by [[combining]] [[data]] [[objects]] to form [[compound]] [[data]] .

</details>

<!-- uri: book://sicp/ch2/sec2/p6 -->

## 2 · Why do we

> [!summary] Takeaway
> Why do we want compound data in a programming language?

**Key:** Why do we want compound data in a programming language? For the same reasons that we want compound procedures: to elevate the conceptual level at which we can design our programs, to increase the modularity of our designs, and to enhance the expressive power of our language.

<details><summary>Brief (verbatim)</summary>

- Why do we want compound data in a programming language?
- For the same reasons that we want compound procedures: to elevate the conceptual level at which we can design our programs, to increase the modularity of our designs, and to enhance the expressive power of our language.

</details>

<details><summary>Full source</summary>

[[Why]] do we want [[compound]] [[data]] in a programming language?  For the same
reasons that we want [[compound]] [[procedures]]: to elevate the conceptual
level at which we can [[design]] [[our]] [[programs]], to increase the [[modularity]]
of [[our]] designs, [[and]] to enhance the expressive power of [[our]] language.
[[Just]] as the ability to define [[procedures]] enables us to deal with
[[processes]] at a higher conceptual level than that of the primitive
operations of the language, the ability to construct [[compound]] [[data]]
[[objects]] enables us to deal with [[data]] at a higher conceptual level than
that of the primitive [[data]] [[objects]] of the language.

</details>

<!-- uri: book://sicp/ch2/sec2/p7 -->

## 2 · Consider the task

> [!summary] Takeaway
> Consider the task of designing a system to perform arithmetic with rational numbers.

**Key:** Consider the task of designing a system to perform arithmetic with rational numbers. We could imagine an operation add-rat that takes two rational numbers and produces their sum.

<details><summary>Brief (verbatim)</summary>

- Consider the task of designing a system to perform arithmetic with rational numbers.
- We could imagine an operation add-rat that takes two rational numbers and produces their sum.

</details>

<details><summary>Full source</summary>

Consider the task of designing a system to perform arithmetic with
rational [[numbers]].  We could [[imagine]] an operation [[add-rat]] that takes
[[two]] rational [[numbers]] [[and]] produces [[their]] sum.  In [[terms]] of
simple [[data]], a rational number can be thought of as [[two]] integers: a
numerator [[and]] a denominator.  Thus, we could [[design]] a program in which
each rational number would be represented by [[two]] integers (a numerator
[[and]] a denominator) [[and]] where [[add-rat]] would be implemented by [[two]]
[[procedures]] ([[one]] producing the numerator of the sum [[and]] [[one]] producing
the denominator).  [[But]] this would be awkward, because we would then
need to explicitly keep track of which numerators corresponded to
which denominators.  In a system intended to perform many operations
on many rational [[numbers]], such bookkeeping details would clutter the
[[programs]] substantially, to say nothing of what [[they]] would do to [[our]]
minds.  It would be much [[better]] if we could “glue together” a
numerator [[and]] denominator to form a pair – a [[compound]] [[data]]
object – that [[our]] [[programs]] could manipulate in a way that would be
consistent with regarding a rational number as a single conceptual
unit.

</details>

<!-- uri: book://sicp/ch2/sec2/p8 -->

## 2 · The use of

> [!summary] Takeaway
> The use of compound data also enables us to increase the modularity of our programs.

**Key:** The use of compound data also enables us to increase the modularity of our programs. If we can manipulate rational numbers directly as objects in their own right, then we can separate the part of our program that deals with rational numbers per se from the details of how rational numbers may be represented as pairs of integers.

<details><summary>Brief (verbatim)</summary>

- The use of compound data also enables us to increase the modularity of our programs.
- If we can manipulate rational numbers directly as objects in their own right, then we can separate the part of our program that deals with rational numbers per se from the details of how rational numbers may be represented as pairs of integers.

</details>

<details><summary>Full source</summary>

The [[use]] of [[compound]] [[data]] also enables us to increase the [[modularity]] of
[[our]] [[programs]].  If we can manipulate rational [[numbers]] directly as
[[objects]] in [[their]] own right, then we can separate the [[part]] of [[our]]
program that deals with rational [[numbers]] per se from the details of
[[how]] rational [[numbers]] may be represented as [[pairs]] of integers.  The
general technique of isolating the parts of a program that deal with
[[how]] [[data]] [[objects]] [[are]] represented from the parts of a program that deal
with [[how]] [[data]] [[objects]] [[are]] used is a powerful [[design]] methodology called [[data]] abstraction .  We will [[see]] [[how]] [[data]] abstraction makes
[[programs]] much easier to [[design]], maintain, [[and]] [[modify]].

</details>

<!-- uri: book://sicp/ch2/sec2/p9 -->

## 2 · The use of

> [!summary] Takeaway
> The use of compound data leads to a real increase in the expressive power of our programming language.

**Key:** The use of compound data leads to a real increase in the expressive power of our programming language. Consider the idea of forming a “linear combination” a x + b y .

<details><summary>Brief (verbatim)</summary>

- The use of compound data leads to a real increase in the expressive power of our programming language.
- Consider the idea of forming a “linear combination” a x + b y .

</details>

<details><summary>Full source</summary>

The [[use]] of [[compound]] [[data]] leads to a real increase in the expressive
power of [[our]] programming language.  Consider the idea of forming a
“linear combination” a x + b y .  We might [[like]] to [[write]] a procedure
that would accept a , b , x , [[and]] y as arguments [[and]] return the
value of a x + b y .  This presents no difficulty if the arguments [[are]] to
be [[numbers]], because we can readily define the procedure

</details>

<!-- uri: book://sicp/ch2/sec2/p10 -->

## 2 · define (linear-combination a

> [!summary] Takeaway
> (define (linear-combination a b x y) (+ (* a x) (* b y)))

**Key:** (define (linear-combination a b x y) (+ (* a x) (* b y))) The source illustrates define (linear-combination a.

<details><summary>Brief (verbatim)</summary>

- (define (linear-combination a b x y) (+ (* a x) (* b y)))

</details>

<details><summary>Full source</summary>

(define ([[linear-combination]] a b x y)

  (+ (* a x) (* b y)))

</details>

```scheme
(define (linear-combination a b x y)

  (+ (* a x) (* b y)))
```

<!-- uri: book://sicp/ch2/sec2/p11 -->

## 2 · But suppose we

> [!summary] Takeaway
> But suppose we are not concerned only with numbers.

**Key:** But suppose we are not concerned only with numbers. Suppose we would like to express, in procedural terms, the idea that one can form linear combinations whenever addition and multiplication are defined – for rational numbers, complex numbers, polynomials, or whatever.

<details><summary>Brief (verbatim)</summary>

- But suppose we are not concerned only with numbers.
- Suppose we would like to express, in procedural terms, the idea that one can form linear combinations whenever addition and multiplication are defined – for rational numbers, complex numbers, polynomials, or whatever.

</details>

<details><summary>Full source</summary>

[[But]] [[suppose]] we [[are]] not concerned only with [[numbers]].  [[Suppose]] we would
[[like]] to express, in procedural [[terms]], the idea that [[one]] can form
linear combinations whenever [[addition]] [[and]] multiplication [[are]]
defined – for rational [[numbers]], complex [[numbers]], [[polynomials]], or
[[whatever]].  We could express this as a procedure of the form

</details>

<!-- uri: book://sicp/ch2/sec2/p12 -->

## 2 · define (linear-combination a

> [!summary] Takeaway
> (define (linear-combination a b x y) (add (mul a x) (mul b y)))

**Key:** (define (linear-combination a b x y) (add (mul a x) (mul b y))) The source illustrates define (linear-combination a.

<details><summary>Brief (verbatim)</summary>

- (define (linear-combination a b x y) (add (mul a x) (mul b y)))

</details>

<details><summary>Full source</summary>

(define ([[linear-combination]] a b x y)

  ([[add]] (mul a x) (mul b y)))

</details>

```scheme
(define (linear-combination a b x y)

  (add (mul a x) (mul b y)))
```

<!-- uri: book://sicp/ch2/sec2/p13 -->

## 2 · where add and

> [!summary] Takeaway
> where add and mul are not the primitive procedures + and * but rather more complex things that will perform the appropriate operations for whatever kinds of data we pass in as the arguments a , b , x , and y .

**Key:** where add and mul are not the primitive procedures + and * but rather more complex things that will perform the appropriate operations for whatever kinds of data we pass in as the arguments a , b , x , and y . The key point is that the only thing linear-combination should need to know about a , b , x , and y is that the procedures add and mul will perform the appropriate manipulations.

<details><summary>Brief (verbatim)</summary>

- where add and mul are not the primitive procedures + and * but rather more complex things that will perform the appropriate operations for whatever kinds of data we pass in as the arguments a , b , x , and y .
- The key point is that the only thing linear-combination should need to know about a , b , x , and y is that the procedures add and mul will perform the appropriate manipulations.

</details>

<details><summary>Full source</summary>

where [[add]] [[and]] mul [[are]] not the primitive [[procedures]] + [[and]] * [[but]] [[rather]] more complex things that will perform the
appropriate operations for [[whatever]] kinds of [[data]] we pass in as the
arguments a , b , x , [[and]] y . The key point is
that the only thing [[linear-combination]] should need to know about a , b , x , [[and]] y is that the [[procedures]] [[add]] [[and]] mul will perform the appropriate manipulations.  From the
perspective of the procedure [[linear-combination]] , it is
irrelevant what a , b , x , [[and]] y [[are]] [[and]] [[even]]
more irrelevant [[how]] [[they]] might happen to be represented in [[terms]] of
more primitive [[data]].  This same example shows [[why]] it is important that
[[our]] programming language provide the ability to manipulate [[compound]]
[[objects]] directly: Without this, there is no way for a procedure such
as [[linear-combination]] to pass [[its]] arguments along to [[add]] [[and]] mul without [[having]] to know [[their]] detailed
structure. 1 We [[begin]] this chapter by [[implementing]] the [[rational-number]] arithmetic
system mentioned above.  This will form the background for [[our]]
discussion of [[compound]] [[data]] [[and]] [[data]] abstraction.  As with [[compound]]
[[procedures]], the main issue to be addressed is that of abstraction as a
technique for coping with complexity, [[and]] we will [[see]] [[how]] [[data]]
abstraction enables us to erect suitable abstraction barriers between different parts of a program.

</details>

<!-- uri: book://sicp/ch2/sec2/p14 -->

## 2 · We will see

> [!summary] Takeaway
> We will see that the key to forming compound data is that a programming language should provide some kind of “glue” so that data objects can be combined to form more complex data objects.

**Key:** We will see that the key to forming compound data is that a programming language should provide some kind of “glue” so that data objects can be combined to form more complex data objects. There are many possible kinds of glue.

<details><summary>Brief (verbatim)</summary>

- We will see that the key to forming compound data is that a programming language should provide some kind of “glue” so that data objects can be combined to form more complex data objects.
- There are many possible kinds of glue.

</details>

<details><summary>Full source</summary>

We will [[see]] that the key to forming [[compound]] [[data]] is that a
programming language should provide some kind of “glue” so that [[data]]
[[objects]] can be combined to form more complex [[data]] [[objects]].  There [[are]]
many possible kinds of glue.  [[Indeed]], we will discover [[how]] to form
[[compound]] [[data]] [[using]] no special “[[data]]” operations at all, only
[[procedures]].  This will further blur the distinction between
“procedure” [[and]] “[[data]],” which was [[already]] becoming tenuous [[toward]]
the end of chapter 1.  We will also explore some conventional
techniques for [[representing]] [[sequences]] [[and]] trees.  [[One]] key idea in
[[dealing]] with [[compound]] [[data]] is the notion of closure – that the
glue we [[use]] for [[combining]] [[data]] [[objects]] should allow us to combine not
only primitive [[data]] [[objects]], [[but]] [[compound]] [[data]] [[objects]] as well.
[[Another]] key idea is that [[compound]] [[data]] [[objects]] can serve as conventional interfaces for [[combining]] program modules in
mix-[[and]]-match ways.  We [[illustrate]] some of these ideas by presenting a
simple graphics language that exploits closure.

</details>

<!-- uri: book://sicp/ch2/sec2/p15 -->

## 2 · We will then

> [!summary] Takeaway
> We will then augment the representational power of our language by introducing symbolic expressions – data whose elementary parts can be arbitrary symbols rather than only numbers.

**Key:** We will then augment the representational power of our language by introducing symbolic expressions – data whose elementary parts can be arbitrary symbols rather than only numbers. We explore various alternatives for representing sets of objects.

<details><summary>Brief (verbatim)</summary>

- We will then augment the representational power of our language by introducing symbolic expressions – data whose elementary parts can be arbitrary symbols rather than only numbers.
- We explore various alternatives for representing sets of objects.

</details>

<details><summary>Full source</summary>

We will then [[augment]] the representational power of [[our]] language by
introducing symbolic expressions – [[data]] whose elementary parts
can be arbitrary symbols [[rather]] than only [[numbers]].  We explore various
alternatives for [[representing]] sets of [[objects]].  We will [[find]] that,
[[just]] as a [[given]] numerical function can be computed by many different
[[computational]] [[processes]], there [[are]] many ways in which a [[given]] [[data]]
structure can be represented in [[terms]] of simpler [[objects]], [[and]] the
choice of representation can have significant impact on the time [[and]]
space requirements of [[processes]] that manipulate the [[data]].  We will
investigate these ideas in the context of symbolic [[differentiation]],
the representation of sets, [[and]] the encoding of information.

</details>

<!-- uri: book://sicp/ch2/sec2/p16 -->

## 2 · Next we will

> [!summary] Takeaway
> Next we will take up the problem of working with data that may be represented differently by different parts of a program.

**Key:** Next we will take up the problem of working with data that may be represented differently by different parts of a program. This leads to the need to implement generic operations , which must handle many different types of data.

<details><summary>Brief (verbatim)</summary>

- Next we will take up the problem of working with data that may be represented differently by different parts of a program.
- This leads to the need to implement generic operations , which must handle many different types of data.

</details>

<details><summary>Full source</summary>

[[Next]] we will take up the problem of working with [[data]] that may be
represented differently by different parts of a program.  This leads
to the need to [[implement]] generic operations , which must handle
many different types of [[data]].  [[Maintaining]] [[modularity]] in the
presence of generic operations requires more powerful abstraction
barriers than can be erected with simple [[data]] abstraction alone.  In
particular, we introduce [[data-directed]] programming as a
technique that allows individual [[data]] representations to be designed
in isolation [[and]] then combined additively (i.e., without
modification).  To [[illustrate]] the power of this approach to system
[[design]], we close the chapter by [[applying]] what we have learned to the
implementation of a package for performing symbolic arithmetic on
[[polynomials]], in which the coefficients of the [[polynomials]] can be
integers, rational [[numbers]], complex [[numbers]], [[and]] [[even]] other
[[polynomials]].

</details>

<!-- uri: book://sicp/ch2/sec2/p17 -->

## 2 · 1 The ability

> [!summary] Takeaway
> 1 The ability to directly manipulate procedures provides an analogous increase in the expressive power of a programming language.

**Key:** 1 The ability to directly manipulate procedures provides an analogous increase in the expressive power of a programming language. For example, in section 1.3.1 we introduced the sum procedure, which takes a procedure term as an argument and computes the sum of the values of term over some specified interval.

<details><summary>Brief (verbatim)</summary>

- 1 The ability to directly manipulate procedures provides an analogous increase in the expressive power of a programming language.
- For example, in section 1.3.1 we introduced the sum procedure, which takes a procedure term as an argument and computes the sum of the values of term over some specified interval.

</details>

<details><summary>Full source</summary>

1 The ability to directly manipulate [[procedures]]
provides an analogous increase in the expressive power of a
programming language.  For example, in
[[section]] 1.3.1 we introduced the sum procedure, which takes a procedure term as an [[argument]] [[and]]
computes the sum of the values of term over some specified
interval.  In order to define sum , it is crucial that we be able
to speak of a procedure such as term as an entity in [[its]] own
right, without regard for [[how]] term might be expressed with more
primitive operations.  [[Indeed]], if we did not have the notion of “a
procedure,” it is doubtful that we would ever [[even]] [[think]] of the
possibility of [[defining]] an operation such as sum .  [[Moreover]],
insofar as performing the summation is concerned, the details of [[how]] term may be constructed from more primitive operations [[are]]
irrelevant.

</details>

<!-- uri: book://sicp/ch2/sec2.1/p1 -->

## 2.1 · In section 1

> [!summary] Takeaway
> In section 1.1.8 , we noted that a procedure used as an element in creating a more complex procedure could be regarded not only as a collection of particular operations but also as a procedural abstraction.

**Key:** In section 1.1.8 , we noted that a procedure used as an element in creating a more complex procedure could be regarded not only as a collection of particular operations but also as a procedural abstraction. That is, the details of how the procedure was implemented could be suppressed, and the particular procedure itself could be replaced by any other procedure with the same overall behavior.

<details><summary>Brief (verbatim)</summary>

- In section 1.1.8 , we noted that a procedure used as an element in creating a more complex procedure could be regarded not only as a collection of particular operations but also as a procedural abstraction.
- That is, the details of how the procedure was implemented could be suppressed, and the particular procedure itself could be replaced by any other procedure with the same overall behavior.

</details>

<details><summary>Full source</summary>

In [[section]] 1.1.8 , we noted
that a procedure used as an element in creating a more complex
procedure could be regarded not only as a collection of particular
operations [[but]] also as a procedural abstraction.  That is, the details
of [[how]] the procedure was implemented could be suppressed, [[and]] the
particular procedure itself could be replaced by [[any]] other procedure
with the same [[overall]] behavior.  In other words, we could [[make]] an
abstraction that would separate the way the procedure would be used
from the details of [[how]] the procedure would be implemented in [[terms]] of
more primitive [[procedures]].  The analogous notion for [[compound]] [[data]] is
called [[data]] abstraction .  [[Data]] abstraction is a methodology that
enables us to isolate [[how]] a [[compound]] [[data]] object is used from the
details of [[how]] it is constructed from more primitive [[data]] [[objects]].

</details>

<!-- uri: book://sicp/ch2/sec2.1/p2 -->

## 2.1 · The basic idea

> [!summary] Takeaway
> The basic idea of data abstraction is to structure the programs that are to use compound data objects so that they operate on “abstract data.” That is, our programs should use data in such a way as to make no assumptions about the data that are not strictly necessary for performing the task at hand.

**Key:** The basic idea of data abstraction is to structure the programs that are to use compound data objects so that they operate on “abstract data.” That is, our programs should use data in such a way as to make no assumptions about the data that are not strictly necessary for performing the task at hand. At the same time, a “concrete” data representation is defined independent of the programs that use the data.

<details><summary>Brief (verbatim)</summary>

- The basic idea of data abstraction is to structure the programs that are to use compound data objects so that they operate on “abstract data.” That is, our programs should use data in such a way as to make no assumptions about the data that are not strictly necessary for performing the task at hand.
- At the same time, a “concrete” data representation is defined independent of the programs that use the data.

</details>

<details><summary>Full source</summary>

The basic idea of [[data]] abstraction is to structure the [[programs]] that
[[are]] to [[use]] [[compound]] [[data]] [[objects]] so that [[they]] operate on “[[abstract]]
[[data]].” That is, [[our]] [[programs]] should [[use]] [[data]] in such a way as to [[make]]
no assumptions about the [[data]] that [[are]] not strictly necessary for
performing the task at hand.  At the same time, a “concrete” [[data]]
representation is defined independent of the [[programs]] that [[use]]
the [[data]].  The interface between these [[two]] parts of [[our]] system will be
a set of [[procedures]], called selectors [[and]] constructors ,
that [[implement]] the [[abstract]] [[data]] in [[terms]] of the concrete
representation.  To [[illustrate]] this technique, we will consider [[how]] to
[[design]] a set of [[procedures]] for manipulating rational [[numbers]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p1 -->

## 2.1.1 · Suppose we want

> [!summary] Takeaway
> Suppose we want to do arithmetic with rational numbers.

**Key:** Suppose we want to do arithmetic with rational numbers. We want to be able to add, subtract, multiply, and divide them and to test whether two rational numbers are equal.

<details><summary>Brief (verbatim)</summary>

- Suppose we want to do arithmetic with rational numbers.
- We want to be able to add, subtract, multiply, and divide them and to test whether two rational numbers are equal.

</details>

<details><summary>Full source</summary>

[[Suppose]] we want to do arithmetic with rational [[numbers]].  We want to be
able to [[add]], subtract, multiply, [[and]] divide them [[and]] to [[test]] whether
[[two]] rational [[numbers]] [[are]] equal.

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p2 -->

## 2.1.1 · Let us begin

> [!summary] Takeaway
> Let us begin by assuming that we already have a way of constructing a rational number from a numerator and a denominator.

**Key:** Let us begin by assuming that we already have a way of constructing a rational number from a numerator and a denominator. We also assume that, given a rational number, we have a way of extracting (or selecting) its numerator and its denominator.

<details><summary>Brief (verbatim)</summary>

- Let us begin by assuming that we already have a way of constructing a rational number from a numerator and a denominator.
- We also assume that, given a rational number, we have a way of extracting (or selecting) its numerator and its denominator.

</details>

<details><summary>Full source</summary>

[[Let]] us [[begin]] by assuming that we [[already]] have a way of [[constructing]] a
rational number from a numerator [[and]] a denominator.  We also assume
that, [[given]] a rational number, we have a way of extracting (or
selecting) [[its]] numerator [[and]] [[its]] denominator.  [[Let]] us further assume
that the constructor [[and]] selectors [[are]] available as [[procedures]]:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p3 -->

## 2.1.1 · make-rat < n > < d

> [!summary] Takeaway
> (make-rat < n > < d >) returns the rational number whose numerator is the integer < n > and whose denominator is the integer < d > .

**Key:** (make-rat < n > < d >) returns the rational number whose numerator is the integer < n > and whose denominator is the integer < d > . The source illustrates make-rat < n > < d.

<details><summary>Brief (verbatim)</summary>

- (make-rat < n > < d >) returns the rational number whose numerator is the integer < n > and whose denominator is the integer < d > .

</details>

<details><summary>Full source</summary>

([[make-rat]] < n > < d >) returns the
rational number whose  numerator is the integer < n > [[and]] whose denominator is the integer < d > .

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p4 -->

## 2.1.1 · numer < x >) returns

> [!summary] Takeaway
> (numer < x >) returns the numerator of the rational number < x > .

**Key:** (numer < x >) returns the numerator of the rational number < x > . The source illustrates numer < x >) returns.

<details><summary>Brief (verbatim)</summary>

- (numer < x >) returns the numerator of the rational number < x > .

</details>

<details><summary>Full source</summary>

(numer < x >) returns the numerator of the rational
number < x > .

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p5 -->

## 2.1.1 · denom < x >) returns

> [!summary] Takeaway
> (denom < x >) returns the denominator of the rational number < x > .

**Key:** (denom < x >) returns the denominator of the rational number < x > . The source illustrates denom < x >) returns.

<details><summary>Brief (verbatim)</summary>

- (denom < x >) returns the denominator of the rational number < x > .

</details>

<details><summary>Full source</summary>

(denom < x >) returns the denominator of the
rational number < x > .

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p6 -->

## 2.1.1 · We are using

> [!summary] Takeaway
> We are using here a powerful strategy of synthesis: wishful thinking .

**Key:** We are using here a powerful strategy of synthesis: wishful thinking . We haven't yet said how a rational number is represented, or how the procedures numer , denom , and make-rat should be implemented.

<details><summary>Brief (verbatim)</summary>

- We are using here a powerful strategy of synthesis: wishful thinking .
- We haven't yet said how a rational number is represented, or how the procedures numer , denom , and make-rat should be implemented.

</details>

<details><summary>Full source</summary>

We [[are]] [[using]] [[here]] a powerful strategy of synthesis: wishful thinking .
We haven't [[yet]] said [[how]] a rational number is represented, or [[how]] the
[[procedures]] numer , denom , [[and]] [[make-rat]] should be
implemented.  [[Even]] so, if we did have these three [[procedures]], we could
then [[add]], subtract, multiply, divide, [[and]] [[test]] equality by [[using]] the
following relations:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p7 -->

## 2.1.1 · We can express

> [!summary] Takeaway
> We can express these rules as procedures:

**Key:** We can express these rules as procedures: The source illustrates we can express.

<details><summary>Brief (verbatim)</summary>

- We can express these rules as procedures:

</details>

<details><summary>Full source</summary>

We can express these [[rules]] as [[procedures]]:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p8 -->

## 2.1.1 · define (add-rat x

> [!summary] Takeaway
> (define (add-rat x y) (make-rat (+ (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (sub-rat x y) (make-rat (- (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (mul-rat x y) (make-rat (* (numer x) (numer y)) (* (denom x) (denom y)))) (define (div-rat x y) (make-rat (* (numer x) (denom y)) (* (denom x) (numer y)))) (define (equal-rat? x y) (= (* (numer x) (denom y)) (* (numer y) (denom x))))

**Key:** (define (add-rat x y) (make-rat (+ (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (sub-rat x y) (make-rat (- (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (mul-rat x y) (make-rat (* (numer x) (numer y)) (* (denom x) (denom y)))) (define (div-rat x y) (make-rat (* (numer x) (denom y)) (* (denom x) (numer y)))) (define (equal-rat? x y) (= (* (numer x) (denom y)) (* (numer y) (denom x)))) The source illustrates define (add-rat x.

<details><summary>Brief (verbatim)</summary>

- (define (add-rat x y) (make-rat (+ (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (sub-rat x y) (make-rat (- (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (mul-rat x y) (make-rat (* (numer x) (numer y)) (* (denom x) (denom y)))) (define (div-rat x y) (make-rat (* (numer x) (denom y)) (* (denom x) (numer y)))) (define (equal-rat? x y) (= (* (numer x) (denom y)) (* (numer y) (denom x))))

</details>

<details><summary>Full source</summary>

(define ([[add-rat]] x y)

  ([[make-rat]] (+ (* (numer x) (denom y))

               (* (numer y) (denom x)))

            (* (denom x) (denom y))))
(define ([[sub-rat]] x y)

  ([[make-rat]] (- (* (numer x) (denom y))

               (* (numer y) (denom x)))

            (* (denom x) (denom y))))
(define (mul-rat x y)

  ([[make-rat]] (* (numer x) (numer y))

            (* (denom x) (denom y))))
(define ([[div-rat]] x y)

  ([[make-rat]] (* (numer x) (denom y))

            (* (denom x) (numer y))))
(define (equal-rat? x y)

  (= (* (numer x) (denom y))

     (* (numer y) (denom x))))

</details>

```scheme
(define (add-rat x y)

  (make-rat (+ (* (numer x) (denom y))

               (* (numer y) (denom x)))

            (* (denom x) (denom y))))
(define (sub-rat x y)

  (make-rat (- (* (numer x) (denom y))

               (* (numer y) (denom x)))

            (* (denom x) (denom y))))
(define (mul-rat x y)

  (make-rat (* (numer x) (numer y))

            (* (denom x) (denom y))))
(define (div-rat x y)

  (make-rat (* (numer x) (denom y))

            (* (denom x) (numer y))))
(define (equal-rat? x y)

  (= (* (numer x) (denom y))

     (* (numer y) (denom x))))
```

<!-- uri: book://sicp/ch2/sec2.1.1/p9 -->

## 2.1.1 · Now we have

> [!summary] Takeaway
> Now we have the operations on rational numbers defined in terms of the selector and constructor procedures numer , denom , and make-rat .

**Key:** Now we have the operations on rational numbers defined in terms of the selector and constructor procedures numer , denom , and make-rat . But we haven't yet defined these.

<details><summary>Brief (verbatim)</summary>

- Now we have the operations on rational numbers defined in terms of the selector and constructor procedures numer , denom , and make-rat .
- But we haven't yet defined these.

</details>

<details><summary>Full source</summary>

Now we have the operations on rational [[numbers]] defined in [[terms]] of the
selector [[and]] constructor [[procedures]] numer , denom , [[and]] [[make-rat]] .
[[But]] we haven't [[yet]] defined these.
What we need is some way to glue together a numerator [[and]] a
denominator to form a rational
number.

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p10 -->

## 2.1.1 · To enable us

> [!summary] Takeaway
> To enable us to implement the concrete level of our data abstraction, our language provides a compound structure called a pair , which can be constructed with the primitive procedure cons .

**Key:** To enable us to implement the concrete level of our data abstraction, our language provides a compound structure called a pair , which can be constructed with the primitive procedure cons . This procedure takes two arguments and returns a compound data object that contains the two arguments as parts.

<details><summary>Brief (verbatim)</summary>

- To enable us to implement the concrete level of our data abstraction, our language provides a compound structure called a pair , which can be constructed with the primitive procedure cons .
- This procedure takes two arguments and returns a compound data object that contains the two arguments as parts.

</details>

<details><summary>Full source</summary>

To enable us to [[implement]] the concrete level of [[our]] [[data]]
abstraction, [[our]] language provides a [[compound]] structure called a pair , which can be constructed with the primitive procedure [[cons]] .  This procedure takes [[two]] arguments [[and]] returns a [[compound]] [[data]]
object that contains the [[two]] arguments as parts.  [[Given]] a pair, we can
extract the parts [[using]] the primitive [[procedures]] car [[and]] cdr . 2 Thus, we can [[use]] [[cons]] , car , [[and]] cdr as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p11 -->

## 2.1.1 · define x (cons

> [!summary] Takeaway
> (define x (cons 1 2)) (car x) 1 (cdr x) 2

**Key:** (define x (cons 1 2)) (car x) 1 (cdr x) 2 The source illustrates define x (cons.

<details><summary>Brief (verbatim)</summary>

- (define x (cons 1 2)) (car x) 1 (cdr x) 2

</details>

<details><summary>Full source</summary>

(define x ([[cons]] 1 2))


(car x)
1


(cdr x)
2

</details>

```scheme
(define x (cons 1 2))


(car x)
1


(cdr x)
2
```

<!-- uri: book://sicp/ch2/sec2.1.1/p12 -->

## 2.1.1 · Notice that a

> [!summary] Takeaway
> Notice that a pair is a data object that can be given a name and manipulated, just like a primitive data object.

**Key:** Notice that a pair is a data object that can be given a name and manipulated, just like a primitive data object. Moreover, cons can be used to form pairs whose elements are pairs, and so on:

<details><summary>Brief (verbatim)</summary>

- Notice that a pair is a data object that can be given a name and manipulated, just like a primitive data object.
- Moreover, cons can be used to form pairs whose elements are pairs, and so on:

</details>

<details><summary>Full source</summary>

Notice that a pair is a [[data]] object that can be [[given]] a name [[and]]
manipulated, [[just]] [[like]] a primitive [[data]] object.  [[Moreover]], [[cons]] can be used to form [[pairs]] whose [[elements]] [[are]] [[pairs]], [[and]] so on:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p13 -->

## 2.1.1 · define x (cons

> [!summary] Takeaway
> (define x (cons 1 2)) (define y (cons 3 4)) (define z (cons x y)) (car (car z)) 1 (car (cdr z)) 3

**Key:** (define x (cons 1 2)) (define y (cons 3 4)) (define z (cons x y)) (car (car z)) 1 (car (cdr z)) 3 The source illustrates define x (cons.

<details><summary>Brief (verbatim)</summary>

- (define x (cons 1 2)) (define y (cons 3 4)) (define z (cons x y)) (car (car z)) 1 (car (cdr z)) 3

</details>

<details><summary>Full source</summary>

(define x ([[cons]] 1 2))


(define y ([[cons]] 3 4))


(define z ([[cons]] x y))


(car (car z))
1


(car (cdr z))
3

</details>

```scheme
(define x (cons 1 2))


(define y (cons 3 4))


(define z (cons x y))


(car (car z))
1


(car (cdr z))
3
```

<!-- uri: book://sicp/ch2/sec2.1.1/p14 -->

## 2.1.1 · In section 2

> [!summary] Takeaway
> In section 2.2 we will see how this ability to combine pairs means that pairs can be used as general-purpose building blocks to create all sorts of complex data structures.

**Key:** In section 2.2 we will see how this ability to combine pairs means that pairs can be used as general-purpose building blocks to create all sorts of complex data structures. The single compound-data primitive pair , implemented by the procedures cons , car , and cdr , is the only glue we need.

<details><summary>Brief (verbatim)</summary>

- In section 2.2 we will see how this ability to combine pairs means that pairs can be used as general-purpose building blocks to create all sorts of complex data structures.
- The single compound-data primitive pair , implemented by the procedures cons , car , and cdr , is the only glue we need.

</details>

<details><summary>Full source</summary>

In [[section]] 2.2 we will [[see]] [[how]] this ability to
combine [[pairs]] means that [[pairs]] can be used as [[general-purpose]] [[building]]
blocks to create all sorts of complex [[data]] structures.  The single
[[compound-data]] primitive pair , implemented by the [[procedures]] [[cons]] , car , [[and]] cdr , is the only glue we need.  [[Data]]
[[objects]] constructed from [[pairs]] [[are]] called [[list-structured]] [[data]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p15 -->

## 2.1.1 · Pairs offer a

> [!summary] Takeaway
> Pairs offer a natural way to complete the rational-number system.

**Key:** Pairs offer a natural way to complete the rational-number system. Simply represent a rational number as a pair of two integers: a numerator and a denominator.

<details><summary>Brief (verbatim)</summary>

- Pairs offer a natural way to complete the rational-number system.
- Simply represent a rational number as a pair of two integers: a numerator and a denominator.

</details>

<details><summary>Full source</summary>

[[Pairs]] offer a natural way to [[complete]] the [[rational-number]] system.
Simply represent a rational number as a pair of [[two]] integers: a
numerator [[and]] a denominator.  Then [[make-rat]] , numer , [[and]] denom [[are]] readily implemented as follows: 3

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p16 -->

## 2.1.1 · define (make-rat n

> [!summary] Takeaway
> (define (make-rat n d) (cons n d)) (define (numer x) (car x)) (define (denom x) (cdr x))

**Key:** (define (make-rat n d) (cons n d)) (define (numer x) (car x)) (define (denom x) (cdr x)) The source illustrates define (make-rat n.

<details><summary>Brief (verbatim)</summary>

- (define (make-rat n d) (cons n d)) (define (numer x) (car x)) (define (denom x) (cdr x))

</details>

<details><summary>Full source</summary>

(define ([[make-rat]] n d) ([[cons]] n d))

(define (numer x) (car x))

(define (denom x) (cdr x))

</details>

```scheme
(define (make-rat n d) (cons n d))

(define (numer x) (car x))

(define (denom x) (cdr x))
```

<!-- uri: book://sicp/ch2/sec2.1.1/p17 -->

## 2.1.1 · Also, in order

> [!summary] Takeaway
> Also, in order to display the results of our computations, we can print rational numbers by printing the numerator, a slash, and the denominator: 4

**Key:** Also, in order to display the results of our computations, we can print rational numbers by printing the numerator, a slash, and the denominator: 4 The source illustrates also, in order.

<details><summary>Brief (verbatim)</summary>

- Also, in order to display the results of our computations, we can print rational numbers by printing the numerator, a slash, and the denominator: 4

</details>

<details><summary>Full source</summary>

Also, in order to display the results of [[our]] computations,
we can print rational [[numbers]] by printing the numerator, a
slash, [[and]] the denominator: 4

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p18 -->

## 2.1.1 · define (print-rat x

> [!summary] Takeaway
> (define (print-rat x) (newline) (display (numer x)) (display "/") (display (denom x)))

**Key:** (define (print-rat x) (newline) (display (numer x)) (display "/") (display (denom x))) The source illustrates define (print-rat x.

<details><summary>Brief (verbatim)</summary>

- (define (print-rat x) (newline) (display (numer x)) (display "/") (display (denom x)))

</details>

<details><summary>Full source</summary>

(define (print-rat x)

  (newline)

  (display (numer x))

  (display "/")

  (display (denom x)))

</details>

```scheme
(define (print-rat x)

  (newline)

  (display (numer x))

  (display "/")

  (display (denom x)))
```

<!-- uri: book://sicp/ch2/sec2.1.1/p19 -->

## 2.1.1 · Now we can

> [!summary] Takeaway
> Now we can try our rational-number procedures:

**Key:** Now we can try our rational-number procedures: The source illustrates now we can.

<details><summary>Brief (verbatim)</summary>

- Now we can try our rational-number procedures:

</details>

<details><summary>Full source</summary>

Now we can [[try]] [[our]] [[rational-number]] [[procedures]]:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p20 -->

## 2.1.1 · define one-half (make-rat

> [!summary] Takeaway
> (define one-half (make-rat 1 2)) (print-rat one-half) 1/2 (define one-third (make-rat 1 3)) (print-rat (add-rat one-half one-third)) 5/6 (print-rat (mul-rat one-half one-third)) 1/6 (print-rat (add-rat one-third one-third)) 6/9

**Key:** (define one-half (make-rat 1 2)) (print-rat one-half) 1/2 (define one-third (make-rat 1 3)) (print-rat (add-rat one-half one-third)) 5/6 (print-rat (mul-rat one-half one-third)) 1/6 (print-rat (add-rat one-third one-third)) 6/9 The source illustrates define one-half (make-rat.

<details><summary>Brief (verbatim)</summary>

- (define one-half (make-rat 1 2)) (print-rat one-half) 1/2 (define one-third (make-rat 1 3)) (print-rat (add-rat one-half one-third)) 5/6 (print-rat (mul-rat one-half one-third)) 1/6 (print-rat (add-rat one-third one-third)) 6/9

</details>

<details><summary>Full source</summary>

(define [[one]]-half ([[make-rat]] 1 2))


(print-rat [[one]]-half)
1/2


(define [[one-third]] ([[make-rat]] 1 3))

(print-rat ([[add-rat]] [[one]]-half [[one-third]]))
5/6


(print-rat (mul-rat [[one]]-half [[one-third]]))
1/6


(print-rat ([[add-rat]] [[one-third]] [[one-third]]))
6/9

</details>

```scheme
(define one-half (make-rat 1 2))


(print-rat one-half)
1/2


(define one-third (make-rat 1 3))

(print-rat (add-rat one-half one-third))
5/6


(print-rat (mul-rat one-half one-third))
1/6


(print-rat (add-rat one-third one-third))
6/9
```

<!-- uri: book://sicp/ch2/sec2.1.1/p21 -->

## 2.1.1 · As the final

> [!summary] Takeaway
> As the final example shows, our rational-number implementation does not reduce rational numbers to lowest terms.

**Key:** As the final example shows, our rational-number implementation does not reduce rational numbers to lowest terms. We can remedy this by changing make-rat .

<details><summary>Brief (verbatim)</summary>

- As the final example shows, our rational-number implementation does not reduce rational numbers to lowest terms.
- We can remedy this by changing make-rat .

</details>

<details><summary>Full source</summary>

As the final example shows, [[our]] [[rational-number]] implementation [[does]]
not reduce rational [[numbers]] to lowest [[terms]].  We can remedy this by
changing [[make-rat]] . If we have a [[gcd]] procedure [[like]] the [[one]]
in [[section]] 1.2.5 that produces the greatest common divisor of [[two]]
integers, we can [[use]] [[gcd]] to reduce the numerator [[and]] the
denominator to lowest [[terms]] [[before]] [[constructing]] the pair:

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p22 -->

## 2.1.1 · define (make-rat n

> [!summary] Takeaway
> (define (make-rat n d) (let ((g (gcd n d))) (cons (/ n g) (/ d g))))

**Key:** (define (make-rat n d) (let ((g (gcd n d))) (cons (/ n g) (/ d g)))) The source illustrates define (make-rat n.

<details><summary>Brief (verbatim)</summary>

- (define (make-rat n d) (let ((g (gcd n d))) (cons (/ n g) (/ d g))))

</details>

<details><summary>Full source</summary>

(define ([[make-rat]] n d)

  ([[let]] ((g ([[gcd]] n d)))

    ([[cons]] (/ n g) (/ d g))))

</details>

```scheme
(define (make-rat n d)

  (let ((g (gcd n d)))

    (cons (/ n g) (/ d g))))
```

<!-- uri: book://sicp/ch2/sec2.1.1/p23 -->

## 2.1.1 · Now we have

> [!summary] Takeaway
> Now we have

**Key:** Now we have The source illustrates now we have.

<details><summary>Brief (verbatim)</summary>

- Now we have

</details>

<details><summary>Full source</summary>

Now we have

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p24 -->

## 2.1.1 · print-rat (add-rat one-third

> [!summary] Takeaway
> (print-rat (add-rat one-third one-third)) 2/3

**Key:** (print-rat (add-rat one-third one-third)) 2/3 The source illustrates print-rat (add-rat one-third.

<details><summary>Brief (verbatim)</summary>

- (print-rat (add-rat one-third one-third)) 2/3

</details>

<details><summary>Full source</summary>

(print-rat ([[add-rat]] [[one-third]] [[one-third]]))
2/3

</details>

```scheme
(print-rat (add-rat one-third one-third))
2/3
```

<!-- uri: book://sicp/ch2/sec2.1.1/p25 -->

## 2.1.1 · as desired

> [!summary] Takeaway
> as desired.

**Key:** as desired. This modification was accomplished by changing the constructor make-rat without changing any of the procedures (such as add-rat and mul-rat ) that implement the actual operations.

<details><summary>Brief (verbatim)</summary>

- as desired.
- This modification was accomplished by changing the constructor make-rat without changing any of the procedures (such as add-rat and mul-rat ) that implement the actual operations.

</details>

<details><summary>Full source</summary>

as desired.  This modification was accomplished by changing the
constructor [[make-rat]] without changing [[any]] of the [[procedures]]
(such as [[add-rat]] [[and]] mul-rat )
that [[implement]] the actual operations.

</details>

<!-- uri: book://sicp/ch2/sec2.1.1/p26 -->

## 2.1.1 · Exercise 2.1

> [!summary] Takeaway
> Exercise 2.1.

**Key:** Exercise 2.1. Define a better version of make-rat that handles both positive and negative arguments.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.1.
- Define a better version of make-rat that handles both positive and negative arguments.

</details>

<details><summary>Full source</summary>

Exercise 2.1. Define a [[better]] version of [[make-rat]] that
handles [[both]] positive [[and]] negative arguments. [[Make-rat]] should
normalize the sign so that if the rational number is positive, [[both]]
the numerator [[and]] denominator [[are]] positive, [[and]] if the rational number
is negative, only the numerator is negative.

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p1 -->

## 2.1.2 · Before continuing with

> [!summary] Takeaway
> Before continuing with more examples of compound data and data abstraction, let us consider some of the issues raised by the rational-number example.

**Key:** Before continuing with more examples of compound data and data abstraction, let us consider some of the issues raised by the rational-number example. We defined the rational-number operations in terms of a constructor make-rat and selectors numer and denom .

<details><summary>Brief (verbatim)</summary>

- Before continuing with more examples of compound data and data abstraction, let us consider some of the issues raised by the rational-number example.
- We defined the rational-number operations in terms of a constructor make-rat and selectors numer and denom .

</details>

<details><summary>Full source</summary>

[[Before]] [[continuing]] with more examples of [[compound]] [[data]] [[and]] [[data]]
abstraction, [[let]] us consider some of the issues raised by the
[[rational-number]] example.  We defined the [[rational-number]] operations in
[[terms]] of a constructor [[make-rat]] [[and]] selectors numer [[and]] denom .  In general, the underlying idea of [[data]] abstraction is
to identify for each [[type]] of [[data]] object a basic set of operations in
[[terms]] of which all manipulations of [[data]] [[objects]] of that [[type]] will be
expressed, [[and]] then to [[use]] only those operations in manipulating the
[[data]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p2 -->

## 2.1.2 · We can envision

> [!summary] Takeaway
> We can envision the structure of the rational-number system as shown in figure 2.1 .

**Key:** We can envision the structure of the rational-number system as shown in figure 2.1 . The horizontal lines represent abstraction barriers that isolate different “levels” of the system.

<details><summary>Brief (verbatim)</summary>

- We can envision the structure of the rational-number system as shown in figure 2.1 .
- The horizontal lines represent abstraction barriers that isolate different “levels” of the system.

</details>

<details><summary>Full source</summary>

We can envision the structure of the [[rational-number]] system as
shown in [[figure]] 2.1 .  The
horizontal lines represent abstraction barriers that isolate
different “levels” of the system.  At each level, the barrier
separates the [[programs]] (above) that [[use]] the [[data]] abstraction from the
[[programs]] (below) that [[implement]] the [[data]] abstraction.  [[Programs]] that
[[use]] rational [[numbers]] manipulate them solely in [[terms]] of the [[procedures]]
supplied “for public [[use]]” by the [[rational-number]] package: [[add-rat]] , [[sub-rat]] , mul-rat , [[div-rat]] , [[and]] equal-rat? . These, in turn, [[are]] implemented solely in [[terms]] of the constructor [[and]] selectors [[make-rat]] , numer , [[and]] denom , which themselves [[are]] implemented in [[terms]] of [[pairs]].  The
details of [[how]] [[pairs]] [[are]] implemented [[are]] irrelevant to the rest of the
[[rational-number]] package so long as [[pairs]] can be manipulated by the [[use]]
of [[cons]] , car , [[and]] cdr .  In effect, [[procedures]] at
each level [[are]] the interfaces that define the abstraction barriers [[and]]
connect the different levels.

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p3 -->

## 2.1.2 · This simple idea

> [!summary] Takeaway
> This simple idea has many advantages.

**Key:** This simple idea has many advantages. One advantage is that it makes programs much easier to maintain and to modify.

<details><summary>Brief (verbatim)</summary>

- This simple idea has many advantages.
- One advantage is that it makes programs much easier to maintain and to modify.

</details>

<details><summary>Full source</summary>

This simple idea has many advantages.  [[One]] advantage is that it makes
[[programs]] much easier to maintain [[and]] to [[modify]].  [[Any]] complex [[data]]
structure can be represented in a variety of ways with the primitive
[[data]] structures provided by a programming language.  Of course, the
choice of representation influences the [[programs]] that operate on it;
thus, if the representation were to be changed at some later time, all
such [[programs]] might have to be modified [[accordingly]].  This task could
be time-consuming [[and]] expensive in the case of large [[programs]] unless
the dependence on the representation were to be confined by [[design]] to
a very few program modules.

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p4 -->

## 2.1.2 · For example, an

> [!summary] Takeaway
> For example, an alternate way to address the problem of reducing rational numbers to lowest terms is to perform the reduction whenever we access the parts of a rational number, rather than when we construct it.

**Key:** For example, an alternate way to address the problem of reducing rational numbers to lowest terms is to perform the reduction whenever we access the parts of a rational number, rather than when we construct it. This leads to different constructor and selector procedures:

<details><summary>Brief (verbatim)</summary>

- For example, an alternate way to address the problem of reducing rational numbers to lowest terms is to perform the reduction whenever we access the parts of a rational number, rather than when we construct it.
- This leads to different constructor and selector procedures:

</details>

<details><summary>Full source</summary>

For example, an alternate way to [[address]] the problem of reducing rational
[[numbers]] to lowest [[terms]] is to perform the reduction whenever we
access the parts of a rational number, [[rather]] than when we construct
it.  This leads to different constructor [[and]] selector [[procedures]]:

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p5 -->

## 2.1.2 · define (make-rat n

> [!summary] Takeaway
> (define (make-rat n d) (cons n d)) (define (numer x) (let ((g (gcd (car x) (cdr x)))) (/ (car x) g))) (define (denom x) (let ((g (gcd (car x) (cdr x)))) (/ (cdr x) g)))

**Key:** (define (make-rat n d) (cons n d)) (define (numer x) (let ((g (gcd (car x) (cdr x)))) (/ (car x) g))) (define (denom x) (let ((g (gcd (car x) (cdr x)))) (/ (cdr x) g))) The source illustrates define (make-rat n.

<details><summary>Brief (verbatim)</summary>

- (define (make-rat n d) (cons n d)) (define (numer x) (let ((g (gcd (car x) (cdr x)))) (/ (car x) g))) (define (denom x) (let ((g (gcd (car x) (cdr x)))) (/ (cdr x) g)))

</details>

<details><summary>Full source</summary>

(define ([[make-rat]] n d)

  ([[cons]] n d))
(define (numer x)

  ([[let]] ((g ([[gcd]] (car x) (cdr x))))

    (/ (car x) g)))
(define (denom x)

  ([[let]] ((g ([[gcd]] (car x) (cdr x))))

    (/ (cdr x) g)))

</details>

```scheme
(define (make-rat n d)

  (cons n d))
(define (numer x)

  (let ((g (gcd (car x) (cdr x))))

    (/ (car x) g)))
(define (denom x)

  (let ((g (gcd (car x) (cdr x))))

    (/ (cdr x) g)))
```

<!-- uri: book://sicp/ch2/sec2.1.2/p6 -->

## 2.1.2 · The difference between

> [!summary] Takeaway
> The difference between this implementation and the previous one lies in when we compute the gcd .

**Key:** The difference between this implementation and the previous one lies in when we compute the gcd . If in our typical use of rational numbers we access the numerators and denominators of the same rational numbers many times, it would be preferable to compute the gcd when the rational numbers are constructed.

<details><summary>Brief (verbatim)</summary>

- The difference between this implementation and the previous one lies in when we compute the gcd .
- If in our typical use of rational numbers we access the numerators and denominators of the same rational numbers many times, it would be preferable to compute the gcd when the rational numbers are constructed.

</details>

<details><summary>Full source</summary>

The difference between this implementation [[and]] the previous [[one]] lies
in when we [[compute]] the [[gcd]] .
If in [[our]] [[typical]] [[use]] of rational [[numbers]] we access the
numerators [[and]] denominators of the same rational [[numbers]] many
times, it would be preferable
to [[compute]] the [[gcd]] when the rational [[numbers]] [[are]] constructed.
If not, we may be [[better]] off waiting until access
time to [[compute]] the [[gcd]] .  In [[any]] case, when
we [[change]] from [[one]] representation to the other, the [[procedures]] [[add-rat]] , [[sub-rat]] , [[and]] so on do not have to be modified at all.

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p7 -->

## 2.1.2 · Constraining the dependence

> [!summary] Takeaway
> Constraining the dependence on the representation to a few interface procedures helps us design programs as well as modify them, because it allows us to maintain the flexibility to consider alternate implementations.

**Key:** Constraining the dependence on the representation to a few interface procedures helps us design programs as well as modify them, because it allows us to maintain the flexibility to consider alternate implementations. To continue with our simple example, suppose we are designing a rational-number package and we can't decide initially whether to perform the gcd at construction time or at selection time.

<details><summary>Brief (verbatim)</summary>

- Constraining the dependence on the representation to a few interface procedures helps us design programs as well as modify them, because it allows us to maintain the flexibility to consider alternate implementations.
- To continue with our simple example, suppose we are designing a rational-number package and we can't decide initially whether to perform the gcd at construction time or at selection time.

</details>

<details><summary>Full source</summary>

[[Constraining]] the dependence on the representation to a few interface
[[procedures]] helps us [[design]] [[programs]] as well as [[modify]] them,
because it allows us to maintain the flexibility to consider alternate
implementations.  To continue with [[our]] simple example, [[suppose]] we [[are]]
designing a [[rational-number]] package [[and]] we can't decide initially
whether to perform the [[gcd]] at construction time or at selection
time.  The [[data-abstraction]] methodology gives us a way to defer that
decision without losing the ability to [[make]] progress on the rest of
the system.

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p8 -->

## 2.1.2 · Exercise 2.2

> [!summary] Takeaway
> Exercise 2.2.

**Key:** Exercise 2.2. Consider the problem of representing line segments in a plane.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.2.
- Consider the problem of representing line segments in a plane.

</details>

<details><summary>Full source</summary>

Exercise 2.2. Consider the problem of [[representing]] line segments in a plane.  Each segment is
represented as a pair of points: a starting point [[and]] an ending point.
Define a constructor [[make]]-segment [[and]] selectors [[start]]-segment [[and]] [[end-segment]] that define the representation of segments in
[[terms]] of points.  [[Furthermore]], a point can be represented as a pair
of [[numbers]]: the x coordinate [[and]] the y coordinate.  [[Accordingly]],
specify a constructor [[make]]-point [[and]] selectors [[x-point]] [[and]] y-point that define this representation.  Finally, [[using]] [[your]]
selectors [[and]] constructors, define a procedure midpoint-segment that takes a line segment as [[argument]] [[and]] returns [[its]] midpoint (the
point whose coordinates [[are]] the [[average]] of the coordinates of the
endpoints).
To [[try]] [[your]] [[procedures]], [[you]]'ll need a way to print points:

</details>

<!-- uri: book://sicp/ch2/sec2.1.2/p9 -->

## 2.1.2 · define (print-point p

> [!summary] Takeaway
> (define (print-point p) (newline) (display "(") (display (x-point p)) (display ",") (display (y-point p)) (display ")"))

**Key:** (define (print-point p) (newline) (display "(") (display (x-point p)) (display ",") (display (y-point p)) (display ")")) The source illustrates define (print-point p.

<details><summary>Brief (verbatim)</summary>

- (define (print-point p) (newline) (display "(") (display (x-point p)) (display ",") (display (y-point p)) (display ")"))

</details>

<details><summary>Full source</summary>

(define ([[print-point]] p)

  (newline)

  (display "(")

  (display ([[x-point]] p))

  (display ",")

  (display (y-point p))

  (display ")"))

</details>

```scheme
(define (print-point p)

  (newline)

  (display "(")

  (display (x-point p))

  (display ",")

  (display (y-point p))

  (display ")"))
```

<!-- uri: book://sicp/ch2/sec2.1.2/p10 -->

## 2.1.2 · Exercise 2.3

> [!summary] Takeaway
> Exercise 2.3.

**Key:** Exercise 2.3. Implement a representation for rectangles in a plane.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.3.
- Implement a representation for rectangles in a plane.

</details>

<details><summary>Full source</summary>

Exercise 2.3. [[Implement]] a representation for rectangles in a plane.
([[Hint]]: [[You]] may want to [[make]] [[use]] of exercise 2.2 .)
In [[terms]] of
[[your]] constructors [[and]] selectors, create [[procedures]] that [[compute]] the
perimeter [[and]] the area of a [[given]] rectangle.  Now [[implement]] a
different representation for rectangles.  Can [[you]] [[design]] [[your]] system
with suitable abstraction barriers, so that the same perimeter [[and]]
area [[procedures]] will work [[using]] [[either]] representation?

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p1 -->

## 2.1.3 · We began the

> [!summary] Takeaway
> We began the rational-number implementation in section 2.1.1 by implementing the rational-number operations add-rat , sub-rat , and so on in terms of three unspecified procedures: make-rat , numer , and denom .

**Key:** We began the rational-number implementation in section 2.1.1 by implementing the rational-number operations add-rat , sub-rat , and so on in terms of three unspecified procedures: make-rat , numer , and denom . At that point, we could think of the operations as being defined in terms of data objects – numerators, denominators, and rational numbers – whose behavior was specified by the latter three procedures.

<details><summary>Brief (verbatim)</summary>

- We began the rational-number implementation in section 2.1.1 by implementing the rational-number operations add-rat , sub-rat , and so on in terms of three unspecified procedures: make-rat , numer , and denom .
- At that point, we could think of the operations as being defined in terms of data objects – numerators, denominators, and rational numbers – whose behavior was specified by the latter three procedures.

</details>

<details><summary>Full source</summary>

We began the [[rational-number]] implementation in
[[section]] 2.1.1 by [[implementing]] the [[rational-number]]
operations [[add-rat]] , [[sub-rat]] , [[and]] so on in [[terms]] of three
unspecified [[procedures]]: [[make-rat]] , numer , [[and]] denom .
At that point, we could [[think]] of the operations as being defined in
[[terms]] of [[data]] [[objects]] – numerators, denominators, [[and]] rational
[[numbers]] – whose behavior was specified by the latter three [[procedures]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p2 -->

## 2.1.3 · But exactly what

> [!summary] Takeaway
> But exactly what is meant by data ?

**Key:** But exactly what is meant by data ? It is not enough to say “whatever is implemented by the given selectors and constructors.” Clearly, not every arbitrary set of three procedures can serve as an appropriate basis for the rational-number implementation.

<details><summary>Brief (verbatim)</summary>

- But exactly what is meant by data ?
- It is not enough to say “whatever is implemented by the given selectors and constructors.” Clearly, not every arbitrary set of three procedures can serve as an appropriate basis for the rational-number implementation.

</details>

<details><summary>Full source</summary>

[[But]] exactly what is meant by [[data]] ?  It is not enough to say
“[[whatever]] is implemented by the [[given]] selectors [[and]] constructors.”
[[Clearly]], not every arbitrary set of three [[procedures]] can serve as an
appropriate basis for the [[rational-number]] implementation.  We need to
guarantee that, if we construct a rational number x from a pair
of integers n [[and]] d , then extracting the numer [[and]] the denom of x [[and]] dividing them should yield the same result
as dividing n by d .  In other words, [[make-rat]] , numer , [[and]] denom must satisfy the condition that, for [[any]]
integer n [[and]] [[any]] non-zero integer d , if x is
( [[make-rat]] n d ), then

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p3 -->

## 2.1.3 · In fact, this

> [!summary] Takeaway
> In fact, this is the only condition make-rat , numer , and denom must fulfill in order to form a suitable basis for a rational-number representation.

**Key:** In fact, this is the only condition make-rat , numer , and denom must fulfill in order to form a suitable basis for a rational-number representation. In general, we can think of data as defined by some collection of selectors and constructors, together with specified conditions that these procedures must fulfill in order to be a valid representation.

<details><summary>Brief (verbatim)</summary>

- In fact, this is the only condition make-rat , numer , and denom must fulfill in order to form a suitable basis for a rational-number representation.
- In general, we can think of data as defined by some collection of selectors and constructors, together with specified conditions that these procedures must fulfill in order to be a valid representation.

</details>

<details><summary>Full source</summary>

In fact, this is the only condition [[make-rat]] , numer , [[and]] denom must fulfill in order to form a suitable basis for a
[[rational-number]] representation.  In general, we can [[think]] of [[data]] as
defined by some collection of selectors [[and]] constructors, together
with specified conditions that these [[procedures]] must fulfill in order
to be a valid representation. 5

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p4 -->

## 2.1.3 · This point of

> [!summary] Takeaway
> This point of view can serve to define not only “high-level” data objects, such as rational numbers, but lower-level objects as well.

**Key:** This point of view can serve to define not only “high-level” data objects, such as rational numbers, but lower-level objects as well. Consider the notion of a pair, which we used in order to define our rational numbers.

<details><summary>Brief (verbatim)</summary>

- This point of view can serve to define not only “high-level” data objects, such as rational numbers, but lower-level objects as well.
- Consider the notion of a pair, which we used in order to define our rational numbers.

</details>

<details><summary>Full source</summary>

This point of view can serve to define not only “[[high-level]]” [[data]]
[[objects]], such as rational [[numbers]], [[but]] lower-level [[objects]] as well. Consider the notion of a pair, which we used in order to define [[our]]
rational [[numbers]].  We never [[actually]] said what a pair was, only that
the language supplied [[procedures]] [[cons]] , car , [[and]] cdr for operating on [[pairs]].  [[But]] the only thing we need to know about
these three operations is that if we glue [[two]] [[objects]] together [[using]] [[cons]] we can retrieve the [[objects]] [[using]] car [[and]] cdr .
That is, the operations satisfy the condition that, for [[any]] [[objects]] x [[and]] y , if z is ([[cons]] x y) then (car z) is x [[and]] (cdr z) is y .  [[Indeed]], we mentioned that
these three [[procedures]] [[are]] included as primitives in [[our]] language.
However, [[any]] triple of [[procedures]] that satisfies the above condition
can be used as the basis for [[implementing]] [[pairs]].  This point is
illustrated strikingly by the fact that we could [[implement]] [[cons]] , car , [[and]] cdr without [[using]] [[any]] [[data]] structures at all [[but]]
only [[using]] [[procedures]].  [[Here]] [[are]] the [[definitions]]:

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p5 -->

## 2.1.3 · define (cons x

> [!summary] Takeaway
> (define (cons x y) (define (dispatch m) (cond ((= m 0) x) ((= m 1) y) (else (error "Argument not 0 or 1 -- CONS" m)))) dispatch) (define (car z) (z 0)) (define (cdr z) (z 1))

**Key:** (define (cons x y) (define (dispatch m) (cond ((= m 0) x) ((= m 1) y) (else (error "Argument not 0 or 1 -- CONS" m)))) dispatch) (define (car z) (z 0)) (define (cdr z) (z 1)) The source illustrates define (cons x.

<details><summary>Brief (verbatim)</summary>

- (define (cons x y) (define (dispatch m) (cond ((= m 0) x) ((= m 1) y) (else (error "Argument not 0 or 1 -- CONS" m)))) dispatch) (define (car z) (z 0)) (define (cdr z) (z 1))

</details>

<details><summary>Full source</summary>

(define ([[cons]] x y)

  (define (dispatch m)

    (cond ((= m 0) x)

          ((= m 1) y)

          ([[else]] ([[error]] "[[Argument]] not 0 or 1 -- [[CONS]]" m))))

  dispatch)

(define (car z) (z 0))

(define (cdr z) (z 1))

</details>

```scheme
(define (cons x y)

  (define (dispatch m)

    (cond ((= m 0) x)

          ((= m 1) y)

          (else (error "Argument not 0 or 1 -- CONS" m))))

  dispatch)

(define (car z) (z 0))

(define (cdr z) (z 1))
```

<!-- uri: book://sicp/ch2/sec2.1.3/p6 -->

## 2.1.3 · This use of

> [!summary] Takeaway
> This use of procedures corresponds to nothing like our intuitive notion of what data should be.

**Key:** This use of procedures corresponds to nothing like our intuitive notion of what data should be. Nevertheless, all we need to do to show that this is a valid way to represent pairs is to verify that these procedures satisfy the condition given above.

<details><summary>Brief (verbatim)</summary>

- This use of procedures corresponds to nothing like our intuitive notion of what data should be.
- Nevertheless, all we need to do to show that this is a valid way to represent pairs is to verify that these procedures satisfy the condition given above.

</details>

<details><summary>Full source</summary>

This [[use]] of [[procedures]] corresponds to nothing [[like]] [[our]] intuitive
notion of what [[data]] should be.  [[Nevertheless]], all we need to do to
[[show]] that this is a valid way to represent [[pairs]] is to verify that
these [[procedures]] satisfy the condition [[given]] above.

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p7 -->

## 2.1.3 · The subtle point

> [!summary] Takeaway
> The subtle point to notice is that the value returned by (cons x y) is a procedure – namely the internally defined procedure dispatch , which takes one argument and returns either x or y depending on whether the argument is 0 or 1.

**Key:** The subtle point to notice is that the value returned by (cons x y) is a procedure – namely the internally defined procedure dispatch , which takes one argument and returns either x or y depending on whether the argument is 0 or 1. Correspondingly, (car z) is defined to apply z to 0.

<details><summary>Brief (verbatim)</summary>

- The subtle point to notice is that the value returned by (cons x y) is a procedure – namely the internally defined procedure dispatch , which takes one argument and returns either x or y depending on whether the argument is 0 or 1.
- Correspondingly, (car z) is defined to apply z to 0.

</details>

<details><summary>Full source</summary>

The subtle point to notice is that the value returned by ([[cons]] x
y) is a procedure – [[namely]] the internally defined procedure dispatch , which takes [[one]] [[argument]] [[and]] returns [[either]] x or y [[depending]] on whether the [[argument]] is 0 or 1.  [[Correspondingly]], (car z) is defined to [[apply]] z to 0.  [[Hence]], if z is the
procedure formed by ([[cons]] x y) , then z applied to 0 will
yield x . Thus, we have shown that (car ([[cons]] x y)) yields x , as desired.  [[Similarly]], (cdr ([[cons]] x y)) applies the
procedure returned by ([[cons]] x y) to 1, which returns y .
[[Therefore]], this procedural implementation of [[pairs]] is a valid
implementation, [[and]] if we access [[pairs]] [[using]] only [[cons]] , car , [[and]] cdr we cannot distinguish this implementation from [[one]]
that uses “real” [[data]] structures.

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p8 -->

## 2.1.3 · The point of

> [!summary] Takeaway
> The point of exhibiting the procedural representation of pairs is not that our language works this way (Scheme, and Lisp systems in general, implement pairs directly, for efficiency reasons) but that it could work this way.

**Key:** The point of exhibiting the procedural representation of pairs is not that our language works this way (Scheme, and Lisp systems in general, implement pairs directly, for efficiency reasons) but that it could work this way. The procedural representation, although obscure, is a perfectly adequate way to represent pairs, since it fulfills the only conditions that pairs need to fulfill.

<details><summary>Brief (verbatim)</summary>

- The point of exhibiting the procedural representation of pairs is not that our language works this way (Scheme, and Lisp systems in general, implement pairs directly, for efficiency reasons) but that it could work this way.
- The procedural representation, although obscure, is a perfectly adequate way to represent pairs, since it fulfills the only conditions that pairs need to fulfill.

</details>

<details><summary>Full source</summary>

The point of exhibiting the procedural representation of [[pairs]] is not
that [[our]] language works this way ([[Scheme]], [[and]] [[Lisp]] systems in general,
[[implement]] [[pairs]] directly, for efficiency reasons) [[but]] that it could
work this way.  The procedural representation, [[although]] obscure, is a
perfectly adequate way to represent [[pairs]], [[since]] it fulfills the only
conditions that [[pairs]] need to fulfill.  This example also demonstrates
that the ability to manipulate [[procedures]] as [[objects]] automatically
provides the ability to represent [[compound]] [[data]].  This may seem a
curiosity now, [[but]] procedural representations of [[data]] will play a
central role in [[our]] programming repertoire.  This style of programming
is [[often]] called message passing , [[and]] we will be [[using]] it as a
basic tool in chapter 3 when we [[address]] the issues of [[modeling]] [[and]]
[[simulation]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p9 -->

## 2.1.3 · Exercise 2.4

> [!summary] Takeaway
> Exercise 2.4.

**Key:** Exercise 2.4. Here is an alternative procedural representation of pairs.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.4.
- Here is an alternative procedural representation of pairs.

</details>

<details><summary>Full source</summary>

Exercise 2.4. [[Here]] is an alternative procedural representation of [[pairs]].  For this
representation, verify that (car ([[cons]] x y)) yields x for
[[any]] [[objects]] x [[and]] y .

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p10 -->

## 2.1.3 · define (cons x

> [!summary] Takeaway
> (define (cons x y) (lambda (m) (m x y))) (define (car z) (z (lambda (p q) p)))

**Key:** (define (cons x y) (lambda (m) (m x y))) (define (car z) (z (lambda (p q) p))) The source illustrates define (cons x.

<details><summary>Brief (verbatim)</summary>

- (define (cons x y) (lambda (m) (m x y))) (define (car z) (z (lambda (p q) p)))

</details>

<details><summary>Full source</summary>

(define ([[cons]] x y)

  (lambda (m) (m x y)))

(define (car z)

  (z (lambda (p q) p)))

</details>

```scheme
(define (cons x y)

  (lambda (m) (m x y)))

(define (car z)

  (z (lambda (p q) p)))
```

<!-- uri: book://sicp/ch2/sec2.1.3/p11 -->

## 2.1.3 · What is the

> [!summary] Takeaway
> What is the corresponding definition of cdr ?

**Key:** What is the corresponding definition of cdr ? (Hint: To verify that this works, make use of the substitution model of section 1.1.5 .)

<details><summary>Brief (verbatim)</summary>

- What is the corresponding definition of cdr ?
- (Hint: To verify that this works, make use of the substitution model of section 1.1.5 .)

</details>

<details><summary>Full source</summary>

What is the corresponding definition of cdr ? ([[Hint]]: To verify
that this works, [[make]] [[use]] of the substitution model of
[[section]] 1.1.5 .)

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p12 -->

## 2.1.3 · Exercise 2.5

> [!summary] Takeaway
> Exercise 2.5.

**Key:** Exercise 2.5. Show that we can represent pairs of nonnegative integers using only numbers and arithmetic operations if we represent the pair a and b as the integer that is the product 2 a 3 b .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.5.
- Show that we can represent pairs of nonnegative integers using only numbers and arithmetic operations if we represent the pair a and b as the integer that is the product 2 a 3 b .

</details>

<details><summary>Full source</summary>

Exercise 2.5. [[Show]] that we can represent [[pairs]] of nonnegative integers [[using]] only
[[numbers]] [[and]] arithmetic operations if we represent the pair a [[and]] b as the integer that is the product 2 a 3 b .  [[Give]] the corresponding
[[definitions]] of the [[procedures]] [[cons]] , car , [[and]] cdr .

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p13 -->

## 2.1.3 · Exercise 2.6

> [!summary] Takeaway
> Exercise 2.6.

**Key:** Exercise 2.6. In case representing pairs as procedures wasn't mind-boggling enough, consider that, in a language that can manipulate procedures, we can get by without numbers (at least insofar as nonnegative integers are concerned) by implementing 0 and the operation of adding 1 as

<details><summary>Brief (verbatim)</summary>

- Exercise 2.6.
- In case representing pairs as procedures wasn't mind-boggling enough, consider that, in a language that can manipulate procedures, we can get by without numbers (at least insofar as nonnegative integers are concerned) by implementing 0 and the operation of adding 1 as

</details>

<details><summary>Full source</summary>

Exercise 2.6. In case [[representing]] [[pairs]] as [[procedures]] wasn't mind-boggling enough,
consider that, in a language that can manipulate [[procedures]], we can
[[get]] by without [[numbers]] (at least insofar as nonnegative integers [[are]]
concerned) by [[implementing]] 0 [[and]] the operation of adding 1 as

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p14 -->

## 2.1.3 · define zero (lambda

> [!summary] Takeaway
> (define zero (lambda (f) (lambda (x) x))) (define (add-1 n) (lambda (f) (lambda (x) (f ((n f) x)))))

**Key:** (define zero (lambda (f) (lambda (x) x))) (define (add-1 n) (lambda (f) (lambda (x) (f ((n f) x))))) The source illustrates define zero (lambda.

<details><summary>Brief (verbatim)</summary>

- (define zero (lambda (f) (lambda (x) x))) (define (add-1 n) (lambda (f) (lambda (x) (f ((n f) x)))))

</details>

<details><summary>Full source</summary>

(define zero (lambda (f) (lambda (x) x)))


(define ([[add]]-1 n)

  (lambda (f) (lambda (x) (f ((n f) x)))))

</details>

```scheme
(define zero (lambda (f) (lambda (x) x)))


(define (add-1 n)

  (lambda (f) (lambda (x) (f ((n f) x)))))
```

<!-- uri: book://sicp/ch2/sec2.1.3/p15 -->

## 2.1.3 · This representation is

> [!summary] Takeaway
> This representation is known as Church numerals , after its inventor, Alonzo Church, the logician who invented the λ calculus.

**Key:** This representation is known as Church numerals , after its inventor, Alonzo Church, the logician who invented the λ calculus. The source illustrates this representation is.

<details><summary>Brief (verbatim)</summary>

- This representation is known as Church numerals , after its inventor, Alonzo Church, the logician who invented the λ calculus.

</details>

<details><summary>Full source</summary>

This representation is known as [[Church]] numerals , after [[its]]
inventor, [[Alonzo Church]], the logician who invented the λ
calculus.

</details>

<!-- uri: book://sicp/ch2/sec2.1.3/p16 -->

## 2.1.3 · Define one and

> [!summary] Takeaway
> Define one and two directly (not in terms of zero and add-1 ).

**Key:** Define one and two directly (not in terms of zero and add-1 ). (Hint: Use substitution to evaluate (add-1 zero) ).

<details><summary>Brief (verbatim)</summary>

- Define one and two directly (not in terms of zero and add-1 ).
- (Hint: Use substitution to evaluate (add-1 zero) ).

</details>

<details><summary>Full source</summary>

Define [[one]] [[and]] [[two]] directly (not in [[terms]] of zero [[and]] [[add]]-1 ).  ([[Hint]]: [[Use]] substitution to [[evaluate]] ([[add]]-1 zero) ).
[[Give]] a direct definition of the [[addition]] procedure + (not in
[[terms]] of repeated [[application]] of [[add]]-1 ).

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p1 -->

## 2.1.4 · Alyssa P

> [!summary] Takeaway
> Alyssa P.

**Key:** Alyssa P. Hacker is designing a system to help people solve engineering problems.

<details><summary>Brief (verbatim)</summary>

- Alyssa P.
- Hacker is designing a system to help people solve engineering problems.

</details>

<details><summary>Full source</summary>

[[Alyssa]] P. [[Hacker]] is designing a system to [[help]] [[people]] solve
engineering problems.  [[One]] feature she wants to provide in her system
is the ability to manipulate inexact quantities (such as measured
parameters of physical devices) with known precision, so that when
computations [[are]] done with such approximate quantities the results
will be [[numbers]] of known precision.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p2 -->

## 2.1.4 · Electrical engineers will

> [!summary] Takeaway
> Electrical engineers will be using Alyssa's system to compute electrical quantities.

**Key:** Electrical engineers will be using Alyssa's system to compute electrical quantities. It is sometimes necessary for them to compute the value of a parallel equivalent resistance R p of two resistors R 1 and R 2 using the formula

<details><summary>Brief (verbatim)</summary>

- Electrical engineers will be using Alyssa's system to compute electrical quantities.
- It is sometimes necessary for them to compute the value of a parallel equivalent resistance R p of two resistors R 1 and R 2 using the formula

</details>

<details><summary>Full source</summary>

[[Electrical]] [[engineers]] will be [[using]] [[Alyssa]]'s system to [[compute]]
[[electrical]] quantities.  It is [[sometimes]] necessary for them to [[compute]]
the value of a parallel equivalent resistance R p of [[two]]
resistors R 1 [[and]] R 2 [[using]] the formula

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p3 -->

## 2.1.4 · Resistance values are

> [!summary] Takeaway
> Resistance values are usually known only up to some tolerance guaranteed by the manufacturer of the resistor.

**Key:** Resistance values are usually known only up to some tolerance guaranteed by the manufacturer of the resistor. For example, if you buy a resistor labeled “6.8 ohms with 10% tolerance” you can only be sure that the resistor has a resistance between 6.8 - 0.68 = 6.12 and 6.8 + 0.68 = 7.48 ohms.

<details><summary>Brief (verbatim)</summary>

- Resistance values are usually known only up to some tolerance guaranteed by the manufacturer of the resistor.
- For example, if you buy a resistor labeled “6.8 ohms with 10% tolerance” you can only be sure that the resistor has a resistance between 6.8 - 0.68 = 6.12 and 6.8 + 0.68 = 7.48 ohms.

</details>

<details><summary>Full source</summary>

Resistance values [[are]] [[usually]] known only up to some tolerance
guaranteed by the manufacturer of the resistor.  For example, if [[you]]
buy a resistor labeled “6.8 ohms with 10% tolerance” [[you]] can only
be sure that the resistor has a resistance between 6.8 - 0.68 = 6.12 [[and]]
6.8 + 0.68 = 7.48 ohms.  Thus, if [[you]] have a 6.8-ohm 10% resistor in
parallel with a 4.7-ohm 5% resistor, the resistance of the
combination can range from about 2.58 ohms (if the [[two]] resistors [[are]]
at the lower bounds) to about 2.97 ohms (if the [[two]] resistors [[are]] at
the upper bounds).

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p4 -->

## 2.1.4 · Alyssa's idea

> [!summary] Takeaway
> Alyssa's idea is to implement “interval arithmetic” as a set of arithmetic operations for combining “intervals” (objects that represent the range of possible values of an inexact quantity).

**Key:** Alyssa's idea is to implement “interval arithmetic” as a set of arithmetic operations for combining “intervals” (objects that represent the range of possible values of an inexact quantity). The result of adding, subtracting, multiplying, or dividing two intervals is itself an interval, representing the range of the result.

<details><summary>Brief (verbatim)</summary>

- Alyssa's idea is to implement “interval arithmetic” as a set of arithmetic operations for combining “intervals” (objects that represent the range of possible values of an inexact quantity).
- The result of adding, subtracting, multiplying, or dividing two intervals is itself an interval, representing the range of the result.

</details>

<details><summary>Full source</summary>

[[Alyssa]]'s idea is to [[implement]] “interval arithmetic” as a set of
arithmetic operations for [[combining]] “intervals” ([[objects]]
that represent the range of possible values of an inexact quantity).
The result of adding, subtracting, [[multiplying]], or dividing [[two]]
intervals is itself an interval, [[representing]] the range of the
result.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p5 -->

## 2.1.4 · Alyssa postulates the

> [!summary] Takeaway
> Alyssa postulates the existence of an abstract object called an “interval” that has two endpoints: a lower bound and an upper bound.

**Key:** Alyssa postulates the existence of an abstract object called an “interval” that has two endpoints: a lower bound and an upper bound. She also presumes that, given the endpoints of an interval, she can construct the interval using the data constructor make-interval .

<details><summary>Brief (verbatim)</summary>

- Alyssa postulates the existence of an abstract object called an “interval” that has two endpoints: a lower bound and an upper bound.
- She also presumes that, given the endpoints of an interval, she can construct the interval using the data constructor make-interval .

</details>

<details><summary>Full source</summary>

[[Alyssa]] postulates the existence of an [[abstract]] object called an
“interval” that has [[two]] endpoints: a lower bound [[and]] an upper bound.
She also presumes that, [[given]] the endpoints of an interval, she can
construct the interval [[using]] the [[data]] constructor [[make-interval]] .
[[Alyssa]] first writes a procedure for adding [[two]] intervals.  She
reasons that the minimum value the sum could be is the sum of the [[two]]
lower bounds [[and]] the maximum value it could be is the sum of the [[two]]
upper bounds:

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p6 -->

## 2.1.4 · define (add-interval x

> [!summary] Takeaway
> (define (add-interval x y) (make-interval (+ (lower-bound x) (lower-bound y)) (+ (upper-bound x) (upper-bound y))))

**Key:** (define (add-interval x y) (make-interval (+ (lower-bound x) (lower-bound y)) (+ (upper-bound x) (upper-bound y)))) The source illustrates define (add-interval x.

<details><summary>Brief (verbatim)</summary>

- (define (add-interval x y) (make-interval (+ (lower-bound x) (lower-bound y)) (+ (upper-bound x) (upper-bound y))))

</details>

<details><summary>Full source</summary>

(define ([[add-interval]] x y)

  ([[make-interval]] (+ ([[lower-bound]] x) ([[lower-bound]] y))

                 (+ ([[upper-bound]] x) ([[upper-bound]] y))))

</details>

```scheme
(define (add-interval x y)

  (make-interval (+ (lower-bound x) (lower-bound y))

                 (+ (upper-bound x) (upper-bound y))))
```

<!-- uri: book://sicp/ch2/sec2.1.4/p7 -->

## 2.1.4 · Alyssa also works

> [!summary] Takeaway
> Alyssa also works out the product of two intervals by finding the minimum and the maximum of the products of the bounds and using them as the bounds of the resulting interval. ( Min and max are primitives that find the minimum or maximum of any number of arguments.)

**Key:** Alyssa also works out the product of two intervals by finding the minimum and the maximum of the products of the bounds and using them as the bounds of the resulting interval. ( Min and max are primitives that find the minimum or maximum of any number of arguments.) The source illustrates alyssa also works.

<details><summary>Brief (verbatim)</summary>

- Alyssa also works out the product of two intervals by finding the minimum and the maximum of the products of the bounds and using them as the bounds of the resulting interval. ( Min and max are primitives that find the minimum or maximum of any number of arguments.)

</details>

<details><summary>Full source</summary>

[[Alyssa]] also works out the product of [[two]] intervals by finding the
minimum [[and]] the maximum of the products of the bounds [[and]] [[using]] them
as the bounds of the resulting interval.  ( [[Min]] [[and]] max [[are]] primitives that [[find]] the minimum or maximum of [[any]] number of
arguments.)

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p8 -->

## 2.1.4 · define (mul-interval x

> [!summary] Takeaway
> (define (mul-interval x y) (let ((p1 (* (lower-bound x) (lower-bound y))) (p2 (* (lower-bound x) (upper-bound y))) (p3 (* (upper-bound x) (lower-bound y))) (p4 (* (upper-bound x) (upper-bound y)))) (make-interval (min p1 p2 p3 p4) (max p1 p2 p3 p4))))

**Key:** (define (mul-interval x y) (let ((p1 (* (lower-bound x) (lower-bound y))) (p2 (* (lower-bound x) (upper-bound y))) (p3 (* (upper-bound x) (lower-bound y))) (p4 (* (upper-bound x) (upper-bound y)))) (make-interval (min p1 p2 p3 p4) (max p1 p2 p3 p4)))) The source illustrates define (mul-interval x.

<details><summary>Brief (verbatim)</summary>

- (define (mul-interval x y) (let ((p1 (* (lower-bound x) (lower-bound y))) (p2 (* (lower-bound x) (upper-bound y))) (p3 (* (upper-bound x) (lower-bound y))) (p4 (* (upper-bound x) (upper-bound y)))) (make-interval (min p1 p2 p3 p4) (max p1 p2 p3 p4))))

</details>

<details><summary>Full source</summary>

(define ([[mul-interval]] x y)

  ([[let]] ((p1 (* ([[lower-bound]] x) ([[lower-bound]] y)))

        (p2 (* ([[lower-bound]] x) ([[upper-bound]] y)))

        (p3 (* ([[upper-bound]] x) ([[lower-bound]] y)))

        (p4 (* ([[upper-bound]] x) ([[upper-bound]] y))))

    ([[make-interval]] ([[min]] p1 p2 p3 p4)

                   (max p1 p2 p3 p4))))

</details>

```scheme
(define (mul-interval x y)

  (let ((p1 (* (lower-bound x) (lower-bound y)))

        (p2 (* (lower-bound x) (upper-bound y)))

        (p3 (* (upper-bound x) (lower-bound y)))

        (p4 (* (upper-bound x) (upper-bound y))))

    (make-interval (min p1 p2 p3 p4)

                   (max p1 p2 p3 p4))))
```

<!-- uri: book://sicp/ch2/sec2.1.4/p9 -->

## 2.1.4 · To divide two

> [!summary] Takeaway
> To divide two intervals, Alyssa multiplies the first by the reciprocal of the second.

**Key:** To divide two intervals, Alyssa multiplies the first by the reciprocal of the second. Note that the bounds of the reciprocal interval are the reciprocal of the upper bound and the reciprocal of the lower bound, in that order.

<details><summary>Brief (verbatim)</summary>

- To divide two intervals, Alyssa multiplies the first by the reciprocal of the second.
- Note that the bounds of the reciprocal interval are the reciprocal of the upper bound and the reciprocal of the lower bound, in that order.

</details>

<details><summary>Full source</summary>

To divide [[two]] intervals, [[Alyssa]] multiplies the first by the reciprocal of
the second.  [[Note]] that the bounds of the reciprocal interval [[are]]
the reciprocal of the upper bound [[and]] the reciprocal of the lower bound, in
that order.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p10 -->

## 2.1.4 · define (div-interval x

> [!summary] Takeaway
> (define (div-interval x y) (mul-interval x (make-interval (/ 1.0 (upper-bound y)) (/ 1.0 (lower-bound y)))))

**Key:** (define (div-interval x y) (mul-interval x (make-interval (/ 1.0 (upper-bound y)) (/ 1.0 (lower-bound y))))) The source illustrates define (div-interval x.

<details><summary>Brief (verbatim)</summary>

- (define (div-interval x y) (mul-interval x (make-interval (/ 1.0 (upper-bound y)) (/ 1.0 (lower-bound y)))))

</details>

<details><summary>Full source</summary>

(define ([[div-interval]] x y)

  ([[mul-interval]] x

                ([[make-interval]] (/ 1.0 ([[upper-bound]] y))

                               (/ 1.0 ([[lower-bound]] y)))))

</details>

```scheme
(define (div-interval x y)

  (mul-interval x

                (make-interval (/ 1.0 (upper-bound y))

                               (/ 1.0 (lower-bound y)))))
```

<!-- uri: book://sicp/ch2/sec2.1.4/p11 -->

## 2.1.4 · Exercise 2.7

> [!summary] Takeaway
> Exercise 2.7.

**Key:** Exercise 2.7. Alyssa's program is incomplete because she has not specified the implementation of the interval abstraction.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.7.
- Alyssa's program is incomplete because she has not specified the implementation of the interval abstraction.

</details>

<details><summary>Full source</summary>

Exercise 2.7. [[Alyssa]]'s program is incomplete because she has not specified the
implementation of the interval abstraction.  [[Here]] is a definition of
the interval constructor:

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p12 -->

## 2.1.4 · define (make-interval a

> [!summary] Takeaway
> (define (make-interval a b) (cons a b))

**Key:** (define (make-interval a b) (cons a b)) The source illustrates define (make-interval a.

<details><summary>Brief (verbatim)</summary>

- (define (make-interval a b) (cons a b))

</details>

<details><summary>Full source</summary>

(define ([[make-interval]] a b) ([[cons]] a b))

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p13 -->

## 2.1.4 · Define selectors upper-bound

> [!summary] Takeaway
> Define selectors upper-bound and lower-bound to complete the implementation.

**Key:** Define selectors upper-bound and lower-bound to complete the implementation. The source illustrates define selectors upper-bound.

<details><summary>Brief (verbatim)</summary>

- Define selectors upper-bound and lower-bound to complete the implementation.

</details>

<details><summary>Full source</summary>

Define selectors [[upper-bound]] [[and]] [[lower-bound]] to [[complete]]
the implementation.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p14 -->

## 2.1.4 · Exercise 2.8

> [!summary] Takeaway
> Exercise 2.8.

**Key:** Exercise 2.8. Using reasoning analogous to Alyssa's, describe how the difference of two intervals may be computed.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.8.
- Using reasoning analogous to Alyssa's, describe how the difference of two intervals may be computed.

</details>

<details><summary>Full source</summary>

Exercise 2.8. [[Using]] reasoning analogous to [[Alyssa]]'s, [[describe]] [[how]] the difference
of [[two]] intervals may be computed.  Define a corresponding subtraction
procedure, called [[sub-interval]] .

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p15 -->

## 2.1.4 · Exercise 2.9

> [!summary] Takeaway
> Exercise 2.9.

**Key:** Exercise 2.9. The width of an interval is half of the difference between its upper and lower bounds.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.9.
- The width of an interval is half of the difference between its upper and lower bounds.

</details>

<details><summary>Full source</summary>

Exercise 2.9. The width of an interval is half of the difference between [[its]]
upper [[and]] lower bounds.  The width is a measure of the uncertainty of
the number specified by the interval.  For some arithmetic operations
the width of the result of [[combining]] [[two]] intervals is a function only
of the widths of the [[argument]] intervals, [[whereas]] for others the width
of the combination is not a function of the widths of the [[argument]]
intervals.  [[Show]] that the width of the sum (or difference) of [[two]]
intervals is a function only of the widths of the intervals being
added (or subtracted).  [[Give]] examples to [[show]] that this is not true
for multiplication or [[division]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p16 -->

## 2.1.4 · Exercise 2.10

> [!summary] Takeaway
> Exercise 2.10.

**Key:** Exercise 2.10. Ben Bitdiddle, an expert systems programmer, looks over Alyssa's shoulder and comments that it is not clear what it means to divide by an interval that spans zero.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.10.
- Ben Bitdiddle, an expert systems programmer, looks over Alyssa's shoulder and comments that it is not clear what it means to divide by an interval that spans zero.

</details>

<details><summary>Full source</summary>

Exercise 2.10. [[Ben Bitdiddle]], an expert systems programmer, looks over [[Alyssa]]'s
shoulder [[and]] comments that it is not clear what it means to
divide by an interval that spans zero.  [[Modify]] [[Alyssa]]'s code to
[[check]] for this condition [[and]] to signal an [[error]] if it occurs.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p17 -->

## 2.1.4 · Exercise 2.11

> [!summary] Takeaway
> Exercise 2.11.

**Key:** Exercise 2.11. In passing, Ben also cryptically comments: “By testing the signs of the endpoints of the intervals, it is possible to break mul-interval into nine cases, only one of which requires more than two multiplications.” Rewrite this procedure using Ben's suggestion.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.11.
- In passing, Ben also cryptically comments: “By testing the signs of the endpoints of the intervals, it is possible to break mul-interval into nine cases, only one of which requires more than two multiplications.” Rewrite this procedure using Ben's suggestion.

</details>

<details><summary>Full source</summary>

Exercise 2.11. In passing, [[Ben]] also cryptically comments: “By testing the signs of
the endpoints of the intervals, it is possible to break [[mul-interval]] into nine cases, only [[one]] of which requires more than
[[two]] multiplications.”  Rewrite this procedure [[using]] [[Ben]]'s
suggestion.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p18 -->

## 2.1.4 · After debugging her

> [!summary] Takeaway
> After debugging her program, Alyssa shows it to a potential user, who complains that her program solves the wrong problem.

**Key:** After debugging her program, Alyssa shows it to a potential user, who complains that her program solves the wrong problem. He wants a program that can deal with numbers represented as a center value and an additive tolerance; for example, he wants to work with intervals such as 3.5± 0.15 rather than [3.35, 3.65].

<details><summary>Brief (verbatim)</summary>

- After debugging her program, Alyssa shows it to a potential user, who complains that her program solves the wrong problem.
- He wants a program that can deal with numbers represented as a center value and an additive tolerance; for example, he wants to work with intervals such as 3.5± 0.15 rather than [3.35, 3.65].

</details>

<details><summary>Full source</summary>

After debugging her program, [[Alyssa]] shows it to a potential user,
who complains that her program solves the wrong problem.  He
wants a program that can deal with [[numbers]] represented as a center
value [[and]] an additive tolerance; for example, he wants to work with
intervals such as 3.5± 0.15 [[rather]] than [3.35, 3.65].  [[Alyssa]]
returns to her desk [[and]] fixes this problem by supplying an alternate
constructor [[and]] alternate selectors:

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p19 -->

## 2.1.4 · define (make-center-width c

> [!summary] Takeaway
> (define (make-center-width c w) (make-interval (- c w) (+ c w))) (define (center i) (/ (+ (lower-bound i) (upper-bound i)) 2)) (define (width i) (/ (- (upper-bound i) (lower-bound i)) 2))

**Key:** (define (make-center-width c w) (make-interval (- c w) (+ c w))) (define (center i) (/ (+ (lower-bound i) (upper-bound i)) 2)) (define (width i) (/ (- (upper-bound i) (lower-bound i)) 2)) The source illustrates define (make-center-width c.

<details><summary>Brief (verbatim)</summary>

- (define (make-center-width c w) (make-interval (- c w) (+ c w))) (define (center i) (/ (+ (lower-bound i) (upper-bound i)) 2)) (define (width i) (/ (- (upper-bound i) (lower-bound i)) 2))

</details>

<details><summary>Full source</summary>

(define ([[make-center-width]] c w)

  ([[make-interval]] (- c w) (+ c w)))
(define (center i)

  (/ (+ ([[lower-bound]] i) ([[upper-bound]] i)) 2))
(define (width i)

  (/ (- ([[upper-bound]] i) ([[lower-bound]] i)) 2))

</details>

```scheme
(define (make-center-width c w)

  (make-interval (- c w) (+ c w)))
(define (center i)

  (/ (+ (lower-bound i) (upper-bound i)) 2))
(define (width i)

  (/ (- (upper-bound i) (lower-bound i)) 2))
```

<!-- uri: book://sicp/ch2/sec2.1.4/p20 -->

## 2.1.4 · Unfortunately, most of

> [!summary] Takeaway
> Unfortunately, most of Alyssa's users are engineers.

**Key:** Unfortunately, most of Alyssa's users are engineers. Real engineering situations usually involve measurements with only a small uncertainty, measured as the ratio of the width of the interval to the midpoint of the interval.

<details><summary>Brief (verbatim)</summary>

- Unfortunately, most of Alyssa's users are engineers.
- Real engineering situations usually involve measurements with only a small uncertainty, measured as the ratio of the width of the interval to the midpoint of the interval.

</details>

<details><summary>Full source</summary>

[[Unfortunately]], most of [[Alyssa]]'s [[users]] [[are]] [[engineers]].  Real engineering
situations [[usually]] involve measurements with only a small uncertainty,
measured as the ratio of the width of the interval to the midpoint of
the interval.  [[Engineers]] [[usually]] specify percentage tolerances on the
parameters of devices, as in the resistor specifications [[given]]
[[earlier]].

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p21 -->

## 2.1.4 · Exercise 2.12

> [!summary] Takeaway
> Exercise 2.12.

**Key:** Exercise 2.12. Define a constructor make-center-percent that takes a center and a percentage tolerance and produces the desired interval.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.12.
- Define a constructor make-center-percent that takes a center and a percentage tolerance and produces the desired interval.

</details>

<details><summary>Full source</summary>

Exercise 2.12. Define a constructor [[make-center-percent]] that takes a center [[and]]
a percentage tolerance [[and]] produces the desired interval.  [[You]] must
also define a selector percent that produces the
percentage tolerance for a [[given]] interval.  The center selector
is the same as the [[one]] shown above.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p22 -->

## 2.1.4 · Exercise 2.13

> [!summary] Takeaway
> Exercise 2.13.

**Key:** Exercise 2.13. Show that under the assumption of small percentage tolerances there is a simple formula for the approximate percentage tolerance of the product of two intervals in terms of the tolerances of the factors.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.13.
- Show that under the assumption of small percentage tolerances there is a simple formula for the approximate percentage tolerance of the product of two intervals in terms of the tolerances of the factors.

</details>

<details><summary>Full source</summary>

Exercise 2.13. [[Show]] that under the assumption of small percentage tolerances there is
a simple formula for the approximate percentage tolerance of the
product of [[two]] intervals in [[terms]] of the tolerances of the factors.
[[You]] may simplify the problem by assuming that all [[numbers]] [[are]]
positive.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p23 -->

## 2.1.4 · After considerable work

> [!summary] Takeaway
> After considerable work, Alyssa P.

**Key:** After considerable work, Alyssa P. Hacker delivers her finished system.

<details><summary>Brief (verbatim)</summary>

- After considerable work, Alyssa P.
- Hacker delivers her finished system.

</details>

<details><summary>Full source</summary>

After considerable work, [[Alyssa]] P. [[Hacker]] delivers her finished
system.  Several years later, after she has forgotten all about it, she
gets a frenzied [[call]] from an irate user,  [[Lem]] E. Tweakit.
It seems that [[Lem]] has
noticed that the formula for parallel resistors can be written in [[two]] algebraically equivalent ways:

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p24 -->

## 2.1.4 · and

> [!summary] Takeaway
> and

**Key:** and The source illustrates and.

<details><summary>Brief (verbatim)</summary>

- and

</details>

<details><summary>Full source</summary>

[[and]]

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p25 -->

## 2.1.4 · He has written

> [!summary] Takeaway
> He has written the following two programs, each of which computes the parallel-resistors formula differently:

**Key:** He has written the following two programs, each of which computes the parallel-resistors formula differently: The source illustrates he has written.

<details><summary>Brief (verbatim)</summary>

- He has written the following two programs, each of which computes the parallel-resistors formula differently:

</details>

<details><summary>Full source</summary>

He has written the following [[two]] [[programs]], each of which computes the
parallel-resistors formula differently:

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p26 -->

## 2.1.4 · define (par1 r1

> [!summary] Takeaway
> (define (par1 r1 r2) (div-interval (mul-interval r1 r2) (add-interval r1 r2))) (define (par2 r1 r2) (let ((one (make-interval 1 1))) (div-interval one (add-interval (div-interval one r1) (div-interval one r2)))))

**Key:** (define (par1 r1 r2) (div-interval (mul-interval r1 r2) (add-interval r1 r2))) (define (par2 r1 r2) (let ((one (make-interval 1 1))) (div-interval one (add-interval (div-interval one r1) (div-interval one r2))))) The source illustrates define (par1 r1.

<details><summary>Brief (verbatim)</summary>

- (define (par1 r1 r2) (div-interval (mul-interval r1 r2) (add-interval r1 r2))) (define (par2 r1 r2) (let ((one (make-interval 1 1))) (div-interval one (add-interval (div-interval one r1) (div-interval one r2)))))

</details>

<details><summary>Full source</summary>

(define (par1 r1 r2)

  ([[div-interval]] ([[mul-interval]] r1 r2)

                ([[add-interval]] r1 r2)))

(define (par2 r1 r2)

  ([[let]] (([[one]] ([[make-interval]] 1 1)))

    ([[div-interval]] [[one]]

                  ([[add-interval]] ([[div-interval]] [[one]] r1)

                                ([[div-interval]] [[one]] r2)))))

</details>

```scheme
(define (par1 r1 r2)

  (div-interval (mul-interval r1 r2)

                (add-interval r1 r2)))

(define (par2 r1 r2)

  (let ((one (make-interval 1 1)))

    (div-interval one

                  (add-interval (div-interval one r1)

                                (div-interval one r2)))))
```

<!-- uri: book://sicp/ch2/sec2.1.4/p27 -->

## 2.1.4 · Lem complains that

> [!summary] Takeaway
> Lem complains that Alyssa's program gives different answers for the two ways of computing.

**Key:** Lem complains that Alyssa's program gives different answers for the two ways of computing. This is a serious complaint.

<details><summary>Brief (verbatim)</summary>

- Lem complains that Alyssa's program gives different answers for the two ways of computing.
- This is a serious complaint.

</details>

<details><summary>Full source</summary>

[[Lem]] complains that [[Alyssa]]'s program gives different answers for
the [[two]] ways of [[computing]]. This is a serious complaint.

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p28 -->

## 2.1.4 · Exercise 2.14

> [!summary] Takeaway
> Exercise 2.14.

**Key:** Exercise 2.14. Demonstrate that Lem is right.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.14.
- Demonstrate that Lem is right.

</details>

<details><summary>Full source</summary>

Exercise 2.14. [[Demonstrate]] that [[Lem]] is right. Investigate the behavior of the
system on a variety of arithmetic expressions. [[Make]] some intervals A [[and]] B ,
[[and]] [[use]] them in [[computing]] the expressions A / A [[and]] A / B .  [[You]] will
[[get]] the most insight by [[using]] intervals whose width is a small
percentage of the center value. [[Examine]] the results of the [[computation]]
in [[center-percent]] form ([[see]] exercise 2.12 ).

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p29 -->

## 2.1.4 · Exercise 2.15

> [!summary] Takeaway
> Exercise 2.15.

**Key:** Exercise 2.15. Eva Lu Ator, another user, has also noticed the different intervals computed by different but algebraically equivalent expressions.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.15.
- Eva Lu Ator, another user, has also noticed the different intervals computed by different but algebraically equivalent expressions.

</details>

<details><summary>Full source</summary>

Exercise 2.15. [[Eva Lu Ator]], [[another]] user, has also noticed the different intervals
computed by different [[but]] algebraically equivalent expressions. She
says that a formula to [[compute]] with intervals [[using]] [[Alyssa]]'s system
will [[produce]] tighter [[error]] bounds if it can be written in such a form
that no variable that represents an uncertain number is repeated.
Thus, she says, par2 is a “[[better]]” program for parallel
resistances than par1 .  Is she right?  [[Why]]?

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p30 -->

## 2.1.4 · Exercise 2.16

> [!summary] Takeaway
> Exercise 2.16.

**Key:** Exercise 2.16. Explain, in general, why equivalent algebraic expressions may lead to different answers.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.16.
- Explain, in general, why equivalent algebraic expressions may lead to different answers.

</details>

<details><summary>Full source</summary>

Exercise 2.16. [[Explain]], in general, [[why]] equivalent [[algebraic]] expressions may lead to
different answers.  Can [[you]] [[devise]] an [[interval-arithmetic]] package that
[[does]] not have this shortcoming, or is this task impossible?  (Warning:
This problem is very difficult.)

</details>

<!-- uri: book://sicp/ch2/sec2.1.4/p31 -->

## 2.1.4 · 2 The name

> [!summary] Takeaway
> 2 The name cons stands for “construct.” The names car and cdr derive from the original implementation of Lisp on the IBM 704.

**Key:** 2 The name cons stands for “construct.” The names car and cdr derive from the original implementation of Lisp on the IBM 704. That machine had an addressing scheme that allowed one to reference the “address” and “decrement” parts of a memory location.

<details><summary>Brief (verbatim)</summary>

- 2 The name cons stands for “construct.” The names car and cdr derive from the original implementation of Lisp on the IBM 704.
- That machine had an addressing scheme that allowed one to reference the “address” and “decrement” parts of a memory location.

</details>

<details><summary>Full source</summary>

2 The name [[cons]] stands for “construct.”  The
names car [[and]] cdr derive from the original implementation of
[[Lisp]] on the IBM 704.  That machine had an addressing [[scheme]] that
allowed [[one]] to reference the “[[address]]” [[and]] “decrement” parts of a
[[memory]] location. Car stands for “[[Contents]] of [[Address]] [[part]] of
[[Register]]” [[and]] cdr (pronounced “could-er”) stands for
“[[Contents]] of Decrement [[part]] of [[Register]].” 3 [[Another]] way to define the selectors [[and]] constructor is (define [[make-rat]] [[cons]]) (define numer car) (define denom cdr) The first definition associates the name [[make-rat]] with the value of the expression [[cons]] , which is the primitive
procedure that constructs [[pairs]].  Thus [[make-rat]] [[and]] [[cons]] [[are]] names for the same primitive constructor. [[Defining]] selectors [[and]] constructors in this way is efficient:
[[Instead]] of [[make-rat]] [[calling]] [[cons]] , [[make-rat]] is [[cons]] , so there is only [[one]] procedure called, not [[two]],
when [[make-rat]] is called.  On the other hand, doing this defeats debugging
aids that trace procedure [[calls]] or put breakpoints on procedure [[calls]]:
[[You]] may want to watch [[make-rat]] being called, [[but]] [[you]] certainly
[[don]]'t want to watch every [[call]] to [[cons]] . We have chosen not to [[use]] this style of definition in this [[book]]. 4 Display is
the [[Scheme]] primitive for printing [[data]].  The [[Scheme]] primitive newline starts a new line for printing. [[Neither]] of these [[procedures]] returns a useful value, so in the uses of print-rat below, we [[show]] only what print-rat prints,
not what the interpreter prints as the value returned by print-rat . 5 Surprisingly, this idea is very
difficult to [[formulate]] rigorously. There [[are]] [[two]] approaches to giving
such a formulation.  [[One]], pioneered by C. A. R. [[Hoare]] (1972), is known
as the method of [[abstract]] models .  It formalizes the
“[[procedures]] plus conditions” specification as outlined in the
[[rational-number]] example above.  [[Note]] that the condition on the
[[rational-number]] representation was stated in [[terms]] of facts about
integers (equality [[and]] [[division]]).  In general, [[abstract]] models define
new kinds of [[data]] [[objects]] in [[terms]] of previously defined types of [[data]]
[[objects]].  Assertions about [[data]] [[objects]] can [[therefore]] be checked by
reducing them to assertions about previously defined [[data]] [[objects]].
[[Another]] approach, introduced by Zilles at [[MIT]], by Goguen, Thatcher, Wagner, [[and]] Wright at IBM ([[see]] Thatcher, Wagner, [[and]] Wright 1978), [[and]] by Guttag at Toronto ([[see]] Guttag 1977),
is called [[algebraic]] specification .  It regards the “[[procedures]]”
as [[elements]] of an [[abstract]] [[algebraic]] system whose behavior is
specified by axioms that correspond to [[our]] “conditions,” [[and]] uses
the techniques of [[abstract]] algebra to [[check]] assertions about [[data]]
[[objects]].  [[Both]] methods [[are]] surveyed in the paper by Liskov [[and]] Zilles
(1975).

</details>

<!-- uri: book://sicp/ch2/sec2.2/p1 -->

## 2.2 · As we have

> [!summary] Takeaway
> As we have seen, pairs provide a primitive “glue” that we can use to construct compound data objects.

**Key:** As we have seen, pairs provide a primitive “glue” that we can use to construct compound data objects. Figure 2.2 shows a standard way to visualize a pair – in this case, the pair formed by (cons 1 2) .

<details><summary>Brief (verbatim)</summary>

- As we have seen, pairs provide a primitive “glue” that we can use to construct compound data objects.
- Figure 2.2 shows a standard way to visualize a pair – in this case, the pair formed by (cons 1 2) .

</details>

<details><summary>Full source</summary>

As we have seen, [[pairs]] provide a primitive “glue” that we can [[use]] to
construct [[compound]] [[data]] [[objects]].
[[Figure]] 2.2 shows a standard way to
visualize a pair – in this case, the pair formed by ([[cons]] 1 2) .
In this representation, which is called [[box-and-pointer]]
notation , each object is shown as a pointer to a box.  The box
for a primitive object contains a representation of the object.  For
example, the box for a number contains a numeral.  The box for a pair
is [[actually]] a double box, the left [[part]] containing (a pointer to) the car of the pair [[and]] the right [[part]] containing the cdr .

</details>

<!-- uri: book://sicp/ch2/sec2.2/p2 -->

## 2.2 · We have already

> [!summary] Takeaway
> We have already seen that cons can be used to combine not only numbers but pairs as well.

**Key:** We have already seen that cons can be used to combine not only numbers but pairs as well. (You made use of this fact, or should have, in doing exercises 2.2 and 2.3 .) As a consequence, pairs provide a universal building block from which we can construct all sorts of data structures.

<details><summary>Brief (verbatim)</summary>

- We have already seen that cons can be used to combine not only numbers but pairs as well.
- (You made use of this fact, or should have, in doing exercises 2.2 and 2.3 .) As a consequence, pairs provide a universal building block from which we can construct all sorts of data structures.

</details>

<details><summary>Full source</summary>

We have [[already]] seen that [[cons]] can be used to combine not
only [[numbers]] [[but]] [[pairs]] as well.  ([[You]] made [[use]] of this fact, or
should have, in doing [[exercises]] 2.2 [[and]] 2.3 .)  As a consequence, [[pairs]] provide a universal
[[building]] block from which we can construct all sorts of [[data]]
structures.  [[Figure]] 2.3 shows [[two]] ways
to [[use]] [[pairs]] to combine the [[numbers]] 1, 2, 3, [[and]] 4.

</details>

<!-- uri: book://sicp/ch2/sec2.2/p3 -->

## 2.2 · The ability to

> [!summary] Takeaway
> The ability to create pairs whose elements are pairs is the essence of list structure's importance as a representational tool.

**Key:** The ability to create pairs whose elements are pairs is the essence of list structure's importance as a representational tool. We refer to this ability as the closure property of cons .

<details><summary>Brief (verbatim)</summary>

- The ability to create pairs whose elements are pairs is the essence of list structure's importance as a representational tool.
- We refer to this ability as the closure property of cons .

</details>

<details><summary>Full source</summary>

The ability to create [[pairs]] whose [[elements]] [[are]] [[pairs]] is the essence of
[[list]] structure's importance as a representational tool.  We refer to
this ability as the closure property of [[cons]] .  In general,
an operation for [[combining]] [[data]] [[objects]] satisfies the closure property
if the results of [[combining]] things with that operation can themselves
be combined [[using]] the same operation. 6 Closure is the key to power in
[[any]] means of combination because it permits us to create hierarchical structures – structures made up of parts, which
themselves [[are]] made up of parts, [[and]] so on.

</details>

<!-- uri: book://sicp/ch2/sec2.2/p4 -->

## 2.2 · From the outset

> [!summary] Takeaway
> From the outset of chapter 1, we've made essential use of closure in dealing with procedures, because all but the very simplest programs rely on the fact that the elements of a combination can themselves be combinations.

**Key:** From the outset of chapter 1, we've made essential use of closure in dealing with procedures, because all but the very simplest programs rely on the fact that the elements of a combination can themselves be combinations. In this section, we take up the consequences of closure for compound data.

<details><summary>Brief (verbatim)</summary>

- From the outset of chapter 1, we've made essential use of closure in dealing with procedures, because all but the very simplest programs rely on the fact that the elements of a combination can themselves be combinations.
- In this section, we take up the consequences of closure for compound data.

</details>

<details><summary>Full source</summary>

From the outset of chapter 1, we've made essential [[use]] of closure in
[[dealing]] with [[procedures]], because all [[but]] the very simplest [[programs]]
rely on the fact that the [[elements]] of a combination can themselves be
combinations.  In this [[section]], we take up the consequences of closure
for [[compound]] [[data]].  We [[describe]] some conventional techniques for [[using]]
[[pairs]] to represent [[sequences]] [[and]] trees, [[and]] we exhibit a graphics
language that illustrates closure in a vivid way. 7

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p1 -->

## 2.2.1 · One of the

> [!summary] Takeaway
> One of the useful structures we can build with pairs is a sequence – an ordered collection of data objects.

**Key:** One of the useful structures we can build with pairs is a sequence – an ordered collection of data objects. There are, of course, many ways to represent sequences in terms of pairs.

<details><summary>Brief (verbatim)</summary>

- One of the useful structures we can build with pairs is a sequence – an ordered collection of data objects.
- There are, of course, many ways to represent sequences in terms of pairs.

</details>

<details><summary>Full source</summary>

[[One]] of the useful structures we can [[build]] with [[pairs]] is a sequence – an [[ordered]] collection of [[data]] [[objects]].  There [[are]], of
course, many ways to represent [[sequences]] in [[terms]] of [[pairs]].  [[One]]
particularly straightforward representation is illustrated in
[[figure]] 2.4 , where the sequence 1, 2, 3, 4 is
represented as a chain of [[pairs]].  The car of each pair is the
corresponding item in the chain, [[and]] the cdr of the pair is
the [[next]] pair in the chain.  The cdr of the final pair
signals the end of the sequence by pointing to a distinguished
value that is not a pair,
represented in [[box-and-pointer]] diagrams as a diagonal line [[and]] in [[programs]] as the value of the variable nil .
The entire sequence is constructed by nested [[cons]] operations:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p2 -->

## 2.2.1 · cons 1 (cons

> [!summary] Takeaway
> (cons 1 (cons 2 (cons 3 (cons 4 nil))))

**Key:** (cons 1 (cons 2 (cons 3 (cons 4 nil)))) The source illustrates cons 1 (cons.

<details><summary>Brief (verbatim)</summary>

- (cons 1 (cons 2 (cons 3 (cons 4 nil))))

</details>

<details><summary>Full source</summary>

([[cons]] 1

      ([[cons]] 2

            ([[cons]] 3

                  ([[cons]] 4 nil))))

</details>

```scheme
(cons 1

      (cons 2

            (cons 3

                  (cons 4 nil))))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p3 -->

## 2.2.1 · Such a sequence

> [!summary] Takeaway
> Such a sequence of pairs, formed by nested cons es, is called a list , and Scheme provides a primitive called list to help in constructing lists.

**Key:** Such a sequence of pairs, formed by nested cons es, is called a list , and Scheme provides a primitive called list to help in constructing lists. 8 The above sequence could be produced by (list 1 2 3 4) .

<details><summary>Brief (verbatim)</summary>

- Such a sequence of pairs, formed by nested cons es, is called a list , and Scheme provides a primitive called list to help in constructing lists.
- 8 The above sequence could be produced by (list 1 2 3 4) .

</details>

<details><summary>Full source</summary>

Such a sequence of [[pairs]], formed by nested [[cons]] es, is called a [[list]] , [[and]] [[Scheme]] provides a
primitive called [[list]] to [[help]] in [[constructing]] lists. 8 The above sequence could be produced by ([[list]] 1 2 3 4) .  In
general,

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p4 -->

## 2.2.1 · list < a 1

> [!summary] Takeaway
> (list < a 1 > < a 2 > ... < a n >)

**Key:** (list < a 1 > < a 2 > ... < a n >) The source illustrates list < a 1.

<details><summary>Brief (verbatim)</summary>

- (list < a 1 > < a 2 > ... < a n >)

</details>

<details><summary>Full source</summary>

([[list]] < a 1 > < a 2 > ... < a n >)

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p5 -->

## 2.2.1 · is equivalent to

> [!summary] Takeaway
> is equivalent to

**Key:** is equivalent to The source illustrates is equivalent to.

<details><summary>Brief (verbatim)</summary>

- is equivalent to

</details>

<details><summary>Full source</summary>

is equivalent to

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p6 -->

## 2.2.1 · cons < a 1

> [!summary] Takeaway
> (cons < a 1 > (cons < a 2 > (cons ... (cons < a n > nil) ... )))

**Key:** (cons < a 1 > (cons < a 2 > (cons ... (cons < a n > nil) ... ))) The source illustrates cons < a 1.

<details><summary>Brief (verbatim)</summary>

- (cons < a 1 > (cons < a 2 > (cons ... (cons < a n > nil) ... )))

</details>

<details><summary>Full source</summary>

([[cons]] < a 1 > ([[cons]] < a 2 > ([[cons]] ... ([[cons]] < a n > nil) ... )))

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p7 -->

## 2.2.1 · Lisp systems conventionally

> [!summary] Takeaway
> Lisp systems conventionally print lists by printing the sequence of elements, enclosed in parentheses.

**Key:** Lisp systems conventionally print lists by printing the sequence of elements, enclosed in parentheses. Thus, the data object in figure 2.4 is printed as (1 2 3 4) :

<details><summary>Brief (verbatim)</summary>

- Lisp systems conventionally print lists by printing the sequence of elements, enclosed in parentheses.
- Thus, the data object in figure 2.4 is printed as (1 2 3 4) :

</details>

<details><summary>Full source</summary>

[[Lisp]] systems conventionally print lists by printing the sequence of [[elements]], enclosed in parentheses.  Thus, the [[data]] object in
[[figure]] 2.4 is printed as (1 2 3 4) :

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p8 -->

## 2.2.1 · define one-through-four (list

> [!summary] Takeaway
> (define one-through-four (list 1 2 3 4)) one-through-four (1 2 3 4)

**Key:** (define one-through-four (list 1 2 3 4)) one-through-four (1 2 3 4) The source illustrates define one-through-four (list.

<details><summary>Brief (verbatim)</summary>

- (define one-through-four (list 1 2 3 4)) one-through-four (1 2 3 4)

</details>

<details><summary>Full source</summary>

(define [[one]]-through-four ([[list]] 1 2 3 4))


[[one]]-through-four
(1 2 3 4)

</details>

```scheme
(define one-through-four (list 1 2 3 4))


one-through-four
(1 2 3 4)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p9 -->

## 2.2.1 · Be careful not

> [!summary] Takeaway
> Be careful not to confuse the expression (list 1 2 3 4) with the list (1 2 3 4) , which is the result obtained when the expression is evaluated.

**Key:** Be careful not to confuse the expression (list 1 2 3 4) with the list (1 2 3 4) , which is the result obtained when the expression is evaluated. Attempting to evaluate the expression (1 2 3 4) will signal an error when the interpreter tries to apply the procedure 1 to arguments 2 , 3 , and 4 .

<details><summary>Brief (verbatim)</summary>

- Be careful not to confuse the expression (list 1 2 3 4) with the list (1 2 3 4) , which is the result obtained when the expression is evaluated.
- Attempting to evaluate the expression (1 2 3 4) will signal an error when the interpreter tries to apply the procedure 1 to arguments 2 , 3 , and 4 .

</details>

<details><summary>Full source</summary>

Be careful not to confuse the expression ([[list]] 1 2 3 4) with the
[[list]] (1 2 3 4) , which is the result obtained when the expression
is evaluated.  Attempting to [[evaluate]] the expression (1 2 3 4) will
signal an [[error]] when the interpreter tries to [[apply]] the procedure 1 to arguments 2 , 3 , [[and]] 4 .

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p10 -->

## 2.2.1 · We can think

> [!summary] Takeaway
> We can think of car as selecting the first item in the list, and of cdr as selecting the sublist consisting of all but the first item.

**Key:** We can think of car as selecting the first item in the list, and of cdr as selecting the sublist consisting of all but the first item. Nested applications of car and cdr can be used to extract the second, third, and subsequent items in the list.

<details><summary>Brief (verbatim)</summary>

- We can think of car as selecting the first item in the list, and of cdr as selecting the sublist consisting of all but the first item.
- Nested applications of car and cdr can be used to extract the second, third, and subsequent items in the list.

</details>

<details><summary>Full source</summary>

We can [[think]] of car as selecting the first item in the [[list]], [[and]]
of cdr as selecting the sublist consisting of all [[but]] the first
item.  Nested applications of car [[and]] cdr can be used to
extract the second, third, [[and]] [[subsequent]] items in the
[[list]]. 9 The constructor [[cons]] makes a [[list]] [[like]] the original [[one]],
[[but]] with an [[additional]] item at the beginning.

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p11 -->

## 2.2.1 · car one-through-four) 1

> [!summary] Takeaway
> (car one-through-four) 1 (cdr one-through-four) (2 3 4) (car (cdr one-through-four)) 2 (cons 10 one-through-four) (10 1 2 3 4) (cons 5 one-through-four) (5 1 2 3 4)

**Key:** (car one-through-four) 1 (cdr one-through-four) (2 3 4) (car (cdr one-through-four)) 2 (cons 10 one-through-four) (10 1 2 3 4) (cons 5 one-through-four) (5 1 2 3 4) The source illustrates car one-through-four) 1.

<details><summary>Brief (verbatim)</summary>

- (car one-through-four) 1 (cdr one-through-four) (2 3 4) (car (cdr one-through-four)) 2 (cons 10 one-through-four) (10 1 2 3 4) (cons 5 one-through-four) (5 1 2 3 4)

</details>

<details><summary>Full source</summary>

(car [[one]]-through-four)
1


(cdr [[one]]-through-four)
(2 3 4)

(car (cdr [[one]]-through-four))
2


([[cons]] 10 [[one]]-through-four)
(10 1 2 3 4)


([[cons]] 5 [[one]]-through-four)
(5 1 2 3 4)

</details>

```scheme
(car one-through-four)
1


(cdr one-through-four)
(2 3 4)

(car (cdr one-through-four))
2


(cons 10 one-through-four)
(10 1 2 3 4)


(cons 5 one-through-four)
(5 1 2 3 4)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p12 -->

## 2.2.1 · The value of

> [!summary] Takeaway
> The value of nil , used to terminate the chain of pairs, can be thought of as a sequence of no elements, the empty list .

**Key:** The value of nil , used to terminate the chain of pairs, can be thought of as a sequence of no elements, the empty list . The word nil is a contraction of the Latin word nihil , which means “nothing.” 10

<details><summary>Brief (verbatim)</summary>

- The value of nil , used to terminate the chain of pairs, can be thought of as a sequence of no elements, the empty list .
- The word nil is a contraction of the Latin word nihil , which means “nothing.” 10

</details>

<details><summary>Full source</summary>

The value of nil , used to terminate the chain of [[pairs]], can be
thought of as a sequence of no [[elements]], the [[empty]] [[list]] .  The
word nil is a contraction of the Latin word nihil , which
means “nothing.” 10

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p13 -->

## 2.2.1 · The use of

> [!summary] Takeaway
> The use of pairs to represent sequences of elements as lists is accompanied by conventional programming techniques for manipulating lists by successively “ cdr ing down” the lists.

**Key:** The use of pairs to represent sequences of elements as lists is accompanied by conventional programming techniques for manipulating lists by successively “ cdr ing down” the lists. For example, the procedure list-ref takes as arguments a list and a number n and returns the n th item of the list.

<details><summary>Brief (verbatim)</summary>

- The use of pairs to represent sequences of elements as lists is accompanied by conventional programming techniques for manipulating lists by successively “ cdr ing down” the lists.
- For example, the procedure list-ref takes as arguments a list and a number n and returns the n th item of the list.

</details>

<details><summary>Full source</summary>

The [[use]] of [[pairs]] to represent [[sequences]] of [[elements]] as lists is
accompanied by conventional programming techniques for manipulating
lists by successively “ cdr ing down” the lists.  For example,
the procedure [[list-ref]] takes as arguments a [[list]] [[and]] a number n [[and]] returns the n th item of the [[list]].  It is customary to
number the [[elements]] of the [[list]] beginning with 0.  The method for
[[computing]] [[list-ref]] is the following:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p14 -->

## 2.2.1 · For n = 0

> [!summary] Takeaway
> For n = 0, list-ref should return the car of the list.

**Key:** For n = 0, list-ref should return the car of the list. The source illustrates for n = 0.

<details><summary>Brief (verbatim)</summary>

- For n = 0, list-ref should return the car of the list.

</details>

<details><summary>Full source</summary>

For n = 0, [[list-ref]] should return the car of the [[list]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p15 -->

## 2.2.1 · Otherwise, list-ref should

> [!summary] Takeaway
> Otherwise, list-ref should return the ( n - 1)st item of the cdr of the list.

**Key:** Otherwise, list-ref should return the ( n - 1)st item of the cdr of the list. The source illustrates otherwise, list-ref should.

<details><summary>Brief (verbatim)</summary>

- Otherwise, list-ref should return the ( n - 1)st item of the cdr of the list.

</details>

<details><summary>Full source</summary>

[[Otherwise]], [[list-ref]] should return  the ( n - 1)st item of the cdr of the [[list]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p16 -->

## 2.2.1 · define (list-ref items

> [!summary] Takeaway
> (define (list-ref items n) (if (= n 0) (car items) (list-ref (cdr items) (- n 1)))) (define squares (list 1 4 9 16 25)) (list-ref squares 3) 16

**Key:** (define (list-ref items n) (if (= n 0) (car items) (list-ref (cdr items) (- n 1)))) (define squares (list 1 4 9 16 25)) (list-ref squares 3) 16 The source illustrates define (list-ref items.

<details><summary>Brief (verbatim)</summary>

- (define (list-ref items n) (if (= n 0) (car items) (list-ref (cdr items) (- n 1)))) (define squares (list 1 4 9 16 25)) (list-ref squares 3) 16

</details>

<details><summary>Full source</summary>

(define ([[list-ref]] items n)

  (if (= n 0)

      (car items)

      ([[list-ref]] (cdr items) (- n 1))))

(define squares ([[list]] 1 4 9 16 25))


([[list-ref]] squares 3)
16

</details>

```scheme
(define (list-ref items n)

  (if (= n 0)

      (car items)

      (list-ref (cdr items) (- n 1))))

(define squares (list 1 4 9 16 25))


(list-ref squares 3)
16
```

<!-- uri: book://sicp/ch2/sec2.2.1/p17 -->

## 2.2.1 · Often we cdr

> [!summary] Takeaway
> Often we cdr down the whole list.

**Key:** Often we cdr down the whole list. To aid in this, Scheme includes a primitive predicate null? , which tests whether its argument is the empty list.

<details><summary>Brief (verbatim)</summary>

- Often we cdr down the whole list.
- To aid in this, Scheme includes a primitive predicate null? , which tests whether its argument is the empty list.

</details>

<details><summary>Full source</summary>

[[Often]] we cdr down the whole [[list]].  To aid in this, [[Scheme]] includes
a primitive predicate null? , which tests whether [[its]] [[argument]] is
the [[empty]] [[list]].  The procedure length , which
returns the number of items in a [[list]], illustrates this [[typical]]
pattern of [[use]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p18 -->

## 2.2.1 · define (length items

> [!summary] Takeaway
> (define (length items) (if (null? items) 0 (+ 1 (length (cdr items))))) (define odds (list 1 3 5 7)) (length odds) 4

**Key:** (define (length items) (if (null? items) 0 (+ 1 (length (cdr items))))) (define odds (list 1 3 5 7)) (length odds) 4 The source illustrates define (length items.

<details><summary>Brief (verbatim)</summary>

- (define (length items) (if (null? items) 0 (+ 1 (length (cdr items))))) (define odds (list 1 3 5 7)) (length odds) 4

</details>

<details><summary>Full source</summary>

(define (length items)

  (if (null? items)

      0

      (+ 1 (length (cdr items)))))

(define odds ([[list]] 1 3 5 7))


(length odds)
4

</details>

```scheme
(define (length items)

  (if (null? items)

      0

      (+ 1 (length (cdr items)))))

(define odds (list 1 3 5 7))


(length odds)
4
```

<!-- uri: book://sicp/ch2/sec2.2.1/p19 -->

## 2.2.1 · The length procedure

> [!summary] Takeaway
> The length procedure implements a simple recursive plan.

**Key:** The length procedure implements a simple recursive plan. The reduction step is:

<details><summary>Brief (verbatim)</summary>

- The length procedure implements a simple recursive plan.
- The reduction step is:

</details>

<details><summary>Full source</summary>

The length procedure implements a simple [[recursive]] plan. The
reduction step is:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p20 -->

## 2.2.1 · The length of

> [!summary] Takeaway
> The length of any list is 1 plus the length of the cdr of the list.

**Key:** The length of any list is 1 plus the length of the cdr of the list. The source illustrates the length of.

<details><summary>Brief (verbatim)</summary>

- The length of any list is 1 plus the length of the cdr of the list.

</details>

<details><summary>Full source</summary>

The length of [[any]] [[list]] is 1 plus the length of the cdr of the [[list]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p21 -->

## 2.2.1 · This is applied

> [!summary] Takeaway
> This is applied successively until we reach the base case:

**Key:** This is applied successively until we reach the base case: The source illustrates this is applied.

<details><summary>Brief (verbatim)</summary>

- This is applied successively until we reach the base case:

</details>

<details><summary>Full source</summary>

This is applied successively until we reach the base case:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p22 -->

## 2.2.1 · The length of

> [!summary] Takeaway
> The length of the empty list is 0.

**Key:** The length of the empty list is 0. The source illustrates the length of.

<details><summary>Brief (verbatim)</summary>

- The length of the empty list is 0.

</details>

<details><summary>Full source</summary>

The length of the [[empty]] [[list]] is 0.

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p23 -->

## 2.2.1 · We could also

> [!summary] Takeaway
> We could also compute length in an iterative style:

**Key:** We could also compute length in an iterative style: The source illustrates we could also.

<details><summary>Brief (verbatim)</summary>

- We could also compute length in an iterative style:

</details>

<details><summary>Full source</summary>

We could also [[compute]] length in an [[iterative]] style:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p24 -->

## 2.2.1 · define (length items

> [!summary] Takeaway
> (define (length items) (define (length-iter a count) (if (null? a) count (length-iter (cdr a) (+ 1 count)))) (length-iter items 0))

**Key:** (define (length items) (define (length-iter a count) (if (null? a) count (length-iter (cdr a) (+ 1 count)))) (length-iter items 0)) The source illustrates define (length items.

<details><summary>Brief (verbatim)</summary>

- (define (length items) (define (length-iter a count) (if (null? a) count (length-iter (cdr a) (+ 1 count)))) (length-iter items 0))

</details>

<details><summary>Full source</summary>

(define (length items)

  (define (length-iter a count)

    (if (null? a)

        count

        (length-iter (cdr a) (+ 1 count))))

  (length-iter items 0))

</details>

```scheme
(define (length items)

  (define (length-iter a count)

    (if (null? a)

        count

        (length-iter (cdr a) (+ 1 count))))

  (length-iter items 0))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p25 -->

## 2.2.1 · Another conventional programming

> [!summary] Takeaway
> Another conventional programming technique is to “ cons up” an answer list while cdr ing down a list, as in the procedure append , which takes two lists as arguments and combines their elements to make a new list:

**Key:** Another conventional programming technique is to “ cons up” an answer list while cdr ing down a list, as in the procedure append , which takes two lists as arguments and combines their elements to make a new list: The source illustrates another conventional programming.

<details><summary>Brief (verbatim)</summary>

- Another conventional programming technique is to “ cons up” an answer list while cdr ing down a list, as in the procedure append , which takes two lists as arguments and combines their elements to make a new list:

</details>

<details><summary>Full source</summary>

[[Another]] conventional programming technique is to “ [[cons]] up” an
answer [[list]] while cdr ing down a [[list]], as in the procedure append , which takes [[two]] lists as arguments [[and]] combines [[their]]
[[elements]] to [[make]] a new [[list]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p26 -->

## 2.2.1 · append squares odds

> [!summary] Takeaway
> (append squares odds) (1 4 9 16 25 1 3 5 7) (append odds squares) (1 3 5 7 1 4 9 16 25)

**Key:** (append squares odds) (1 4 9 16 25 1 3 5 7) (append odds squares) (1 3 5 7 1 4 9 16 25) The source illustrates append squares odds.

<details><summary>Brief (verbatim)</summary>

- (append squares odds) (1 4 9 16 25 1 3 5 7) (append odds squares) (1 3 5 7 1 4 9 16 25)

</details>

<details><summary>Full source</summary>

(append squares odds)
(1 4 9 16 25 1 3 5 7)


(append odds squares)
(1 3 5 7 1 4 9 16 25)

</details>

```scheme
(append squares odds)
(1 4 9 16 25 1 3 5 7)


(append odds squares)
(1 3 5 7 1 4 9 16 25)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p27 -->

## 2.2.1 · Append is also

> [!summary] Takeaway
> Append is also implemented using a recursive plan.

**Key:** Append is also implemented using a recursive plan. To append lists list1 and list2 , do the following:

<details><summary>Brief (verbatim)</summary>

- Append is also implemented using a recursive plan.
- To append lists list1 and list2 , do the following:

</details>

<details><summary>Full source</summary>

Append is also implemented [[using]] a [[recursive]] plan.  To append lists list1 [[and]] list2 , do the following:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p28 -->

## 2.2.1 · If list1 is

> [!summary] Takeaway
> If list1 is the empty list, then the result is just list2 .

**Key:** If list1 is the empty list, then the result is just list2 . The source illustrates if list1 is.

<details><summary>Brief (verbatim)</summary>

- If list1 is the empty list, then the result is just list2 .

</details>

<details><summary>Full source</summary>

If list1 is the [[empty]] [[list]], then the result is [[just]] list2 .

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p29 -->

## 2.2.1 · Otherwise, append the

> [!summary] Takeaway
> Otherwise, append the cdr of list1 and list2 , and cons the car of list1 onto the result:

**Key:** Otherwise, append the cdr of list1 and list2 , and cons the car of list1 onto the result: The source illustrates otherwise, append the.

<details><summary>Brief (verbatim)</summary>

- Otherwise, append the cdr of list1 and list2 , and cons the car of list1 onto the result:

</details>

<details><summary>Full source</summary>

[[Otherwise]], append the cdr of list1 [[and]] list2 , [[and]] [[cons]] the car of list1 onto the result:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p30 -->

## 2.2.1 · define (append list1

> [!summary] Takeaway
> (define (append list1 list2) (if (null? list1) list2 (cons (car list1) (append (cdr list1) list2))))

**Key:** (define (append list1 list2) (if (null? list1) list2 (cons (car list1) (append (cdr list1) list2)))) The source illustrates define (append list1.

<details><summary>Brief (verbatim)</summary>

- (define (append list1 list2) (if (null? list1) list2 (cons (car list1) (append (cdr list1) list2))))

</details>

<details><summary>Full source</summary>

(define (append list1 list2)

  (if (null? list1)

      list2

      ([[cons]] (car list1) (append (cdr list1) list2))))

</details>

```scheme
(define (append list1 list2)

  (if (null? list1)

      list2

      (cons (car list1) (append (cdr list1) list2))))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p31 -->

## 2.2.1 · Exercise 2.17

> [!summary] Takeaway
> Exercise 2.17.

**Key:** Exercise 2.17. Define a procedure last-pair that returns the list that contains only the last element of a given (nonempty) list:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.17.
- Define a procedure last-pair that returns the list that contains only the last element of a given (nonempty) list:

</details>

<details><summary>Full source</summary>

Exercise 2.17. Define a procedure [[last-pair]] that returns the [[list]] that contains only
the last element of a [[given]] (nonempty) [[list]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p32 -->

## 2.2.1 · last-pair (list 23

> [!summary] Takeaway
> (last-pair (list 23 72 149 34)) (34)

**Key:** (last-pair (list 23 72 149 34)) (34) The source illustrates last-pair (list 23.

<details><summary>Brief (verbatim)</summary>

- (last-pair (list 23 72 149 34)) (34)

</details>

<details><summary>Full source</summary>

([[last-pair]] ([[list]] 23 72 149 34))
(34)

</details>

```scheme
(last-pair (list 23 72 149 34))
(34)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p33 -->

## 2.2.1 · Exercise 2.18

> [!summary] Takeaway
> Exercise 2.18.

**Key:** Exercise 2.18. Define a procedure reverse that takes a list as argument and returns a list of the same elements in reverse order:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.18.
- Define a procedure reverse that takes a list as argument and returns a list of the same elements in reverse order:

</details>

<details><summary>Full source</summary>

Exercise 2.18. Define a procedure reverse that takes a [[list]] as [[argument]] [[and]]
returns a [[list]] of the same [[elements]] in reverse order:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p34 -->

## 2.2.1 · reverse (list 1

> [!summary] Takeaway
> (reverse (list 1 4 9 16 25)) (25 16 9 4 1)

**Key:** (reverse (list 1 4 9 16 25)) (25 16 9 4 1) The source illustrates reverse (list 1.

<details><summary>Brief (verbatim)</summary>

- (reverse (list 1 4 9 16 25)) (25 16 9 4 1)

</details>

<details><summary>Full source</summary>

(reverse ([[list]] 1 4 9 16 25))
(25 16 9 4 1)

</details>

```scheme
(reverse (list 1 4 9 16 25))
(25 16 9 4 1)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p35 -->

## 2.2.1 · Exercise 2.19

> [!summary] Takeaway
> Exercise 2.19.

**Key:** Exercise 2.19. Consider the change-counting program of section 1.2.2 .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.19.
- Consider the change-counting program of section 1.2.2 .

</details>

<details><summary>Full source</summary>

Exercise 2.19. Consider the [[change-counting]] program of
[[section]] 1.2.2 .  It would be nice to be able to
easily [[change]] the currency used by the program, so that we could
[[compute]] the number of ways to [[change]] a [[British]] pound, for example.  As
the program is written, the knowledge of the currency is distributed
partly into the procedure [[first-denomination]] [[and]] partly into the
procedure [[count-change]] (which knows that there [[are]] five
kinds of U.S. coins).  It would be nicer to be able to
supply a [[list]] of coins to be used for making [[change]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p36 -->

## 2.2.1 · We want to

> [!summary] Takeaway
> We want to rewrite the procedure cc so that its second argument is a list of the values of the coins to use rather than an integer specifying which coins to use.

**Key:** We want to rewrite the procedure cc so that its second argument is a list of the values of the coins to use rather than an integer specifying which coins to use. We could then have lists that defined each kind of currency:

<details><summary>Brief (verbatim)</summary>

- We want to rewrite the procedure cc so that its second argument is a list of the values of the coins to use rather than an integer specifying which coins to use.
- We could then have lists that defined each kind of currency:

</details>

<details><summary>Full source</summary>

We want to rewrite the procedure cc so that [[its]]
second [[argument]] is a [[list]] of the values of the
coins to [[use]] [[rather]] than an integer specifying which coins to [[use]].  We
could then have lists that defined each kind of currency:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p37 -->

## 2.2.1 · define us-coins (list

> [!summary] Takeaway
> (define us-coins (list 50 25 10 5 1)) (define uk-coins (list 100 50 20 10 5 2 1 0.5))

**Key:** (define us-coins (list 50 25 10 5 1)) (define uk-coins (list 100 50 20 10 5 2 1 0.5)) The source illustrates define us-coins (list.

<details><summary>Brief (verbatim)</summary>

- (define us-coins (list 50 25 10 5 1)) (define uk-coins (list 100 50 20 10 5 2 1 0.5))

</details>

<details><summary>Full source</summary>

(define [[us-coins]] ([[list]] 50 25 10 5 1))

(define [[uk-coins]] ([[list]] 100 50 20 10 5 2 1 0.5))

</details>

```scheme
(define us-coins (list 50 25 10 5 1))

(define uk-coins (list 100 50 20 10 5 2 1 0.5))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p38 -->

## 2.2.1 · We could then

> [!summary] Takeaway
> We could then call cc as follows:

**Key:** We could then call cc as follows: The source illustrates we could then.

<details><summary>Brief (verbatim)</summary>

- We could then call cc as follows:

</details>

<details><summary>Full source</summary>

We could then [[call]] cc as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p39 -->

## 2.2.1 · cc 100 us-coins

> [!summary] Takeaway
> (cc 100 us-coins) 292

**Key:** (cc 100 us-coins) 292 The source illustrates cc 100 us-coins.

<details><summary>Brief (verbatim)</summary>

- (cc 100 us-coins) 292

</details>

<details><summary>Full source</summary>

(cc 100 [[us-coins]])
292

</details>

```scheme
(cc 100 us-coins)
292
```

<!-- uri: book://sicp/ch2/sec2.2.1/p40 -->

## 2.2.1 · To do this

> [!summary] Takeaway
> To do this will require changing the program cc somewhat.

**Key:** To do this will require changing the program cc somewhat. It will still have the same form, but it will access its second argument differently, as follows:

<details><summary>Brief (verbatim)</summary>

- To do this will require changing the program cc somewhat.
- It will still have the same form, but it will access its second argument differently, as follows:

</details>

<details><summary>Full source</summary>

To do this will require changing the program cc somewhat.  It will
still have the same form, [[but]] it will access [[its]] second [[argument]]
differently, as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p41 -->

## 2.2.1 · define (cc amount

> [!summary] Takeaway
> (define (cc amount coin-values) (cond ((= amount 0) 1) ((or (< amount 0) (no-more? coin-values)) 0) (else (+ (cc amount (except-first-denomination coin-values)) (cc (- amount (first-denomination coin-values)) coin-values)))))

**Key:** (define (cc amount coin-values) (cond ((= amount 0) 1) ((or (< amount 0) (no-more? coin-values)) 0) (else (+ (cc amount (except-first-denomination coin-values)) (cc (- amount (first-denomination coin-values)) coin-values))))) The source illustrates define (cc amount.

<details><summary>Brief (verbatim)</summary>

- (define (cc amount coin-values) (cond ((= amount 0) 1) ((or (< amount 0) (no-more? coin-values)) 0) (else (+ (cc amount (except-first-denomination coin-values)) (cc (- amount (first-denomination coin-values)) coin-values)))))

</details>

<details><summary>Full source</summary>

(define (cc [[amount]] [[coin-values]])

  (cond ((= [[amount]] 0) 1)

        ((or (< [[amount]] 0) (no-more? [[coin-values]])) 0)

        ([[else]]

         (+ (cc [[amount]]

                ([[except-first-denomination]] [[coin-values]]))

            (cc (- [[amount]]

                   ([[first-denomination]] [[coin-values]]))

                [[coin-values]])))))

</details>

```scheme
(define (cc amount coin-values)

  (cond ((= amount 0) 1)

        ((or (< amount 0) (no-more? coin-values)) 0)

        (else

         (+ (cc amount

                (except-first-denomination coin-values))

            (cc (- amount

                   (first-denomination coin-values))

                coin-values)))))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p42 -->

## 2.2.1 · Define the procedures

> [!summary] Takeaway
> Define the procedures first-denomination , except-first-denomination , and no-more? in terms of primitive operations on list structures.

**Key:** Define the procedures first-denomination , except-first-denomination , and no-more? in terms of primitive operations on list structures. Does the order of the list coin-values affect the answer produced by cc ?

<details><summary>Brief (verbatim)</summary>

- Define the procedures first-denomination , except-first-denomination , and no-more? in terms of primitive operations on list structures.
- Does the order of the list coin-values affect the answer produced by cc ?

</details>

<details><summary>Full source</summary>

Define the [[procedures]] [[first-denomination]] , [[except-first-denomination]] , [[and]] no-more? in [[terms]] of primitive
operations on [[list]] structures.  [[Does]] the order of the [[list]] [[coin-values]] affect the answer produced by cc ?  [[Why]] or [[why]] not?

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p43 -->

## 2.2.1 · Exercise 2.20

> [!summary] Takeaway
> Exercise 2.20.

**Key:** Exercise 2.20. The procedures + , * , and list take arbitrary numbers of arguments.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.20.
- The procedures + , * , and list take arbitrary numbers of arguments.

</details>

<details><summary>Full source</summary>

Exercise 2.20. The [[procedures]] + , * , [[and]] [[list]] take arbitrary [[numbers]]
of arguments. [[One]] way to define such [[procedures]] is to [[use]] define with [[dotted-tail]] notation .  In a procedure definition, a parameter
[[list]] that has a dot [[before]] the last parameter name indicates that, when the
procedure is called, the initial parameters (if [[any]]) will have as values
the initial arguments,
as usual, [[but]] the final parameter's value will be a [[list]] of
[[any]] remaining arguments.
For instance, [[given]] the definition

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p44 -->

## 2.2.1 · define (f x

> [!summary] Takeaway
> (define (f x y . z) <body> )

**Key:** (define (f x y . z) <body> ) The source illustrates define (f x.

<details><summary>Brief (verbatim)</summary>

- (define (f x y . z) <body> )

</details>

<details><summary>Full source</summary>

(define (f x y . z) <body> )

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p45 -->

## 2.2.1 · the procedure f

> [!summary] Takeaway
> the procedure f can be called with two or more arguments.

**Key:** the procedure f can be called with two or more arguments. If we evaluate

<details><summary>Brief (verbatim)</summary>

- the procedure f can be called with two or more arguments.
- If we evaluate

</details>

<details><summary>Full source</summary>

the procedure f can be called with [[two]] or more arguments.
If we [[evaluate]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p46 -->

## 2.2.1 · f 1 2

> [!summary] Takeaway
> (f 1 2 3 4 5 6)

**Key:** (f 1 2 3 4 5 6) The source illustrates f 1 2.

<details><summary>Brief (verbatim)</summary>

- (f 1 2 3 4 5 6)

</details>

<details><summary>Full source</summary>

(f 1 2 3 4 5 6)

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p47 -->

## 2.2.1 · then in the

> [!summary] Takeaway
> then in the body of f , x will be 1, y will be 2, and z will be the list (3 4 5 6) .

**Key:** then in the body of f , x will be 1, y will be 2, and z will be the list (3 4 5 6) . Given the definition

<details><summary>Brief (verbatim)</summary>

- then in the body of f , x will be 1, y will be 2, and z will be the list (3 4 5 6) .
- Given the definition

</details>

<details><summary>Full source</summary>

then in the body of f , x will be 1, y will be
2, [[and]] z will be the [[list]] (3 4 5 6) .
[[Given]] the definition

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p48 -->

## 2.2.1 · define (g . w

> [!summary] Takeaway
> (define (g . w) <body> )

**Key:** (define (g . w) <body> ) The source illustrates define (g . w.

<details><summary>Brief (verbatim)</summary>

- (define (g . w) <body> )

</details>

<details><summary>Full source</summary>

(define (g . w) <body> )

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p49 -->

## 2.2.1 · the procedure g

> [!summary] Takeaway
> the procedure g can be called with zero or more arguments.

**Key:** the procedure g can be called with zero or more arguments. If we evaluate

<details><summary>Brief (verbatim)</summary>

- the procedure g can be called with zero or more arguments.
- If we evaluate

</details>

<details><summary>Full source</summary>

the procedure g can be called with zero or more arguments.
If we [[evaluate]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p50 -->

## 2.2.1 · g 1 2

> [!summary] Takeaway
> (g 1 2 3 4 5 6)

**Key:** (g 1 2 3 4 5 6) The source illustrates g 1 2.

<details><summary>Brief (verbatim)</summary>

- (g 1 2 3 4 5 6)

</details>

<details><summary>Full source</summary>

(g 1 2 3 4 5 6)

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p51 -->

## 2.2.1 · then in the

> [!summary] Takeaway
> then in the body of g , w will be the list (1 2 3 4 5 6) .

**Key:** then in the body of g , w will be the list (1 2 3 4 5 6) . 11

<details><summary>Brief (verbatim)</summary>

- then in the body of g , w will be the list (1 2 3 4 5 6) .
- 11

</details>

<details><summary>Full source</summary>

then in the body of g , w will be the
[[list]] (1 2 3 4 5 6) . 11

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p52 -->

## 2.2.1 · Use this notation

> [!summary] Takeaway
> Use this notation to write a procedure same-parity that takes one or more integers and returns a list of all the arguments that have the same even-odd parity as the first argument.

**Key:** Use this notation to write a procedure same-parity that takes one or more integers and returns a list of all the arguments that have the same even-odd parity as the first argument. For example,

<details><summary>Brief (verbatim)</summary>

- Use this notation to write a procedure same-parity that takes one or more integers and returns a list of all the arguments that have the same even-odd parity as the first argument.
- For example,

</details>

<details><summary>Full source</summary>

[[Use]] this notation
to [[write]] a procedure [[same-parity]] that takes [[one]] or more integers
[[and]] returns a [[list]] of all the arguments that have the same [[even-odd]]
parity as the first [[argument]].  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p53 -->

## 2.2.1 · same-parity 1 2

> [!summary] Takeaway
> (same-parity 1 2 3 4 5 6 7) (1 3 5 7) (same-parity 2 3 4 5 6 7) (2 4 6)

**Key:** (same-parity 1 2 3 4 5 6 7) (1 3 5 7) (same-parity 2 3 4 5 6 7) (2 4 6) The source illustrates same-parity 1 2.

<details><summary>Brief (verbatim)</summary>

- (same-parity 1 2 3 4 5 6 7) (1 3 5 7) (same-parity 2 3 4 5 6 7) (2 4 6)

</details>

<details><summary>Full source</summary>

([[same-parity]] 1 2 3 4 5 6 7)
(1 3 5 7)


([[same-parity]] 2 3 4 5 6 7)
(2 4 6)

</details>

```scheme
(same-parity 1 2 3 4 5 6 7)
(1 3 5 7)


(same-parity 2 3 4 5 6 7)
(2 4 6)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p54 -->

## 2.2.1 · One extremely useful

> [!summary] Takeaway
> One extremely useful operation is to apply some transformation to each element in a list and generate the list of results.

**Key:** One extremely useful operation is to apply some transformation to each element in a list and generate the list of results. For instance, the following procedure scales each number in a list by a given factor:

<details><summary>Brief (verbatim)</summary>

- One extremely useful operation is to apply some transformation to each element in a list and generate the list of results.
- For instance, the following procedure scales each number in a list by a given factor:

</details>

<details><summary>Full source</summary>

[[One]] extremely useful operation is to [[apply]] some transformation
to each element in a [[list]] [[and]] generate the [[list]] of results.
For instance, the following procedure scales each number in a [[list]] by
a [[given]] factor:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p55 -->

## 2.2.1 · define (scale-list items

> [!summary] Takeaway
> (define (scale-list items factor) (if (null? items) nil (cons (* (car items) factor) (scale-list (cdr items) factor)))) (scale-list (list 1 2 3 4 5) 10) (10 20 30 40 50)

**Key:** (define (scale-list items factor) (if (null? items) nil (cons (* (car items) factor) (scale-list (cdr items) factor)))) (scale-list (list 1 2 3 4 5) 10) (10 20 30 40 50) The source illustrates define (scale-list items.

<details><summary>Brief (verbatim)</summary>

- (define (scale-list items factor) (if (null? items) nil (cons (* (car items) factor) (scale-list (cdr items) factor)))) (scale-list (list 1 2 3 4 5) 10) (10 20 30 40 50)

</details>

<details><summary>Full source</summary>

(define (scale-[[list]] items factor)

  (if (null? items)

      nil

      ([[cons]] (* (car items) factor)

            (scale-[[list]] (cdr items) factor))))

(scale-[[list]] ([[list]] 1 2 3 4 5) 10)
(10 20 30 40 50)

</details>

```scheme
(define (scale-list items factor)

  (if (null? items)

      nil

      (cons (* (car items) factor)

            (scale-list (cdr items) factor))))

(scale-list (list 1 2 3 4 5) 10)
(10 20 30 40 50)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p56 -->

## 2.2.1 · We can abstract

> [!summary] Takeaway
> We can abstract this general idea and capture it as a common pattern expressed as a higher-order procedure, just as in section 1.3 .

**Key:** We can abstract this general idea and capture it as a common pattern expressed as a higher-order procedure, just as in section 1.3 . The higher-order procedure here is called map .

<details><summary>Brief (verbatim)</summary>

- We can abstract this general idea and capture it as a common pattern expressed as a higher-order procedure, just as in section 1.3 .
- The higher-order procedure here is called map .

</details>

<details><summary>Full source</summary>

We can [[abstract]] this general idea [[and]] capture it as a common pattern
expressed as a [[higher-order]] procedure, [[just]] as in
[[section]] 1.3 .  The [[higher-order]] procedure
[[here]] is called [[map]] . [[Map]] takes as arguments a procedure
of [[one]] [[argument]]
[[and]] a [[list]], [[and]] returns a [[list]] of the results produced by
[[applying]] the procedure to each element in the [[list]]: 12

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p57 -->

## 2.2.1 · define (map proc

> [!summary] Takeaway
> (define (map proc items) (if (null? items) nil (cons (proc (car items)) (map proc (cdr items))))) (map abs (list -10 2.5 -11.6 17)) (10 2.5 11.6 17) (map (lambda (x) (* x x)) (list 1 2 3 4)) (1 4 9 16)

**Key:** (define (map proc items) (if (null? items) nil (cons (proc (car items)) (map proc (cdr items))))) (map abs (list -10 2.5 -11.6 17)) (10 2.5 11.6 17) (map (lambda (x) (* x x)) (list 1 2 3 4)) (1 4 9 16) The source illustrates define (map proc.

<details><summary>Brief (verbatim)</summary>

- (define (map proc items) (if (null? items) nil (cons (proc (car items)) (map proc (cdr items))))) (map abs (list -10 2.5 -11.6 17)) (10 2.5 11.6 17) (map (lambda (x) (* x x)) (list 1 2 3 4)) (1 4 9 16)

</details>

<details><summary>Full source</summary>

(define ([[map]] proc items)

  (if (null? items)

      nil

      ([[cons]] (proc (car items))

            ([[map]] proc (cdr items)))))

([[map]] [[abs]] ([[list]] -10 2.5 -11.6 17))
(10 2.5 11.6 17)

([[map]] (lambda (x) (* x x))

     ([[list]] 1 2 3 4))
(1 4 9 16)

</details>

```scheme
(define (map proc items)

  (if (null? items)

      nil

      (cons (proc (car items))

            (map proc (cdr items)))))

(map abs (list -10 2.5 -11.6 17))
(10 2.5 11.6 17)

(map (lambda (x) (* x x))

     (list 1 2 3 4))
(1 4 9 16)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p58 -->

## 2.2.1 · Now we can

> [!summary] Takeaway
> Now we can give a new definition of scale-list in terms of map :

**Key:** Now we can give a new definition of scale-list in terms of map : The source illustrates now we can.

<details><summary>Brief (verbatim)</summary>

- Now we can give a new definition of scale-list in terms of map :

</details>

<details><summary>Full source</summary>

Now we can [[give]] a new definition of scale-[[list]] in [[terms]] of [[map]] :

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p59 -->

## 2.2.1 · define (scale-list items

> [!summary] Takeaway
> (define (scale-list items factor) (map (lambda (x) (* x factor)) items))

**Key:** (define (scale-list items factor) (map (lambda (x) (* x factor)) items)) The source illustrates define (scale-list items.

<details><summary>Brief (verbatim)</summary>

- (define (scale-list items factor) (map (lambda (x) (* x factor)) items))

</details>

<details><summary>Full source</summary>

(define (scale-[[list]] items factor)

  ([[map]] (lambda (x) (* x factor))

       items))

</details>

```scheme
(define (scale-list items factor)

  (map (lambda (x) (* x factor))

       items))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p60 -->

## 2.2.1 · Map is an

> [!summary] Takeaway
> Map is an important construct, not only because it captures a common pattern, but because it establishes a higher level of abstraction in dealing with lists.

**Key:** Map is an important construct, not only because it captures a common pattern, but because it establishes a higher level of abstraction in dealing with lists. In the original definition of scale-list , the recursive structure of the program draws attention to the element-by-element processing of the list.

<details><summary>Brief (verbatim)</summary>

- Map is an important construct, not only because it captures a common pattern, but because it establishes a higher level of abstraction in dealing with lists.
- In the original definition of scale-list , the recursive structure of the program draws attention to the element-by-element processing of the list.

</details>

<details><summary>Full source</summary>

[[Map]] is an important construct, not only because it captures a
common pattern, [[but]] because it establishes a higher level of
abstraction in [[dealing]] with lists.  In the original definition of scale-[[list]] , the [[recursive]] structure of the program draws attention to
the [[element-by-element]] processing of the [[list]].  [[Defining]] scale-[[list]] in [[terms]] of [[map]] suppresses that level of detail [[and]]
emphasizes that scaling transforms a [[list]] of [[elements]] to a [[list]] of
results.  The difference between the [[two]] [[definitions]] is not that the
[[computer]] is performing a different process (it isn't) [[but]] that we
[[think]] about the process differently.  In effect, [[map]] helps
establish an abstraction barrier that isolates the implementation of
[[procedures]] that transform lists from the details of [[how]] the
[[elements]] of the [[list]] [[are]] extracted [[and]] combined.  [[Like]] the barriers
shown in [[figure]] 2.1 , this abstraction gives
us the flexibility to [[change]] the [[low-level]] details of [[how]] [[sequences]]
[[are]] implemented, while [[preserving]] the conceptual framework of
operations that transform [[sequences]] to [[sequences]].
[[Section]] 2.2.3 expands on this [[use]]
of [[sequences]] as a framework for organizing [[programs]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p61 -->

## 2.2.1 · Exercise 2.21

> [!summary] Takeaway
> Exercise 2.21.

**Key:** Exercise 2.21. The procedure square-list takes a list of numbers as argument and returns a list of the squares of those numbers.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.21.
- The procedure square-list takes a list of numbers as argument and returns a list of the squares of those numbers.

</details>

<details><summary>Full source</summary>

Exercise 2.21. The procedure [[square-list]] takes a [[list]] of
[[numbers]] as [[argument]] [[and]] returns a [[list]] of the squares of those
[[numbers]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p62 -->

## 2.2.1 · square-list (list 1

> [!summary] Takeaway
> (square-list (list 1 2 3 4)) (1 4 9 16)

**Key:** (square-list (list 1 2 3 4)) (1 4 9 16) The source illustrates square-list (list 1.

<details><summary>Brief (verbatim)</summary>

- (square-list (list 1 2 3 4)) (1 4 9 16)

</details>

<details><summary>Full source</summary>

([[square-list]] ([[list]] 1 2 3 4))
(1 4 9 16)

</details>

```scheme
(square-list (list 1 2 3 4))
(1 4 9 16)
```

<!-- uri: book://sicp/ch2/sec2.2.1/p63 -->

## 2.2.1 · Here are two

> [!summary] Takeaway
> Here are two different definitions of square-list .

**Key:** Here are two different definitions of square-list . Complete both of them by filling in the missing expressions:

<details><summary>Brief (verbatim)</summary>

- Here are two different definitions of square-list .
- Complete both of them by filling in the missing expressions:

</details>

<details><summary>Full source</summary>

[[Here]] [[are]] [[two]] different [[definitions]] of [[square-list]] .  [[Complete]]
[[both]] of them by filling in the missing expressions:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p64 -->

## 2.2.1 · define (square-list items

> [!summary] Takeaway
> (define (square-list items) (if (null? items) nil (cons <??> <??>))) (define (square-list items) (map <??> <??>))

**Key:** (define (square-list items) (if (null? items) nil (cons <??> <??>))) (define (square-list items) (map <??> <??>)) The source illustrates define (square-list items.

<details><summary>Brief (verbatim)</summary>

- (define (square-list items) (if (null? items) nil (cons <??> <??>))) (define (square-list items) (map <??> <??>))

</details>

<details><summary>Full source</summary>

(define ([[square-list]] items)

  (if (null? items)

      nil

      ([[cons]] <??> <??>)))

(define ([[square-list]] items)

  ([[map]] <??> <??>))

</details>

```scheme
(define (square-list items)

  (if (null? items)

      nil

      (cons <??> <??>)))

(define (square-list items)

  (map <??> <??>))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p65 -->

## 2.2.1 · Exercise 2.22

> [!summary] Takeaway
> Exercise 2.22.

**Key:** Exercise 2.22. Louis Reasoner tries to rewrite the first square-list procedure of exercise 2.21 so that it evolves an iterative process:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.22.
- Louis Reasoner tries to rewrite the first square-list procedure of exercise 2.21 so that it evolves an iterative process:

</details>

<details><summary>Full source</summary>

Exercise 2.22. [[Louis Reasoner]] tries to rewrite the first [[square-list]] procedure of
exercise 2.21 so that it evolves an [[iterative]]
process:

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p66 -->

## 2.2.1 · define (square-list items

> [!summary] Takeaway
> (define (square-list items) (define (iter things answer) (if (null? things) answer (iter (cdr things) (cons (square (car things)) answer)))) (iter items nil))

**Key:** (define (square-list items) (define (iter things answer) (if (null? things) answer (iter (cdr things) (cons (square (car things)) answer)))) (iter items nil)) The source illustrates define (square-list items.

<details><summary>Brief (verbatim)</summary>

- (define (square-list items) (define (iter things answer) (if (null? things) answer (iter (cdr things) (cons (square (car things)) answer)))) (iter items nil))

</details>

<details><summary>Full source</summary>

(define ([[square-list]] items)

  (define (iter things answer)

    (if (null? things)

        answer

        (iter (cdr things)

              ([[cons]] (square (car things))

                    answer))))

  (iter items nil))

</details>

```scheme
(define (square-list items)

  (define (iter things answer)

    (if (null? things)

        answer

        (iter (cdr things)

              (cons (square (car things))

                    answer))))

  (iter items nil))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p67 -->

## 2.2.1 · Unfortunately, defining square-list

> [!summary] Takeaway
> Unfortunately, defining square-list this way produces the answer list in the reverse order of the one desired.

**Key:** Unfortunately, defining square-list this way produces the answer list in the reverse order of the one desired. Why?

<details><summary>Brief (verbatim)</summary>

- Unfortunately, defining square-list this way produces the answer list in the reverse order of the one desired.
- Why?

</details>

<details><summary>Full source</summary>

[[Unfortunately]], [[defining]] [[square-list]] this way produces the answer
[[list]] in the reverse order of the [[one]] desired.  [[Why]]?

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p68 -->

## 2.2.1 · Louis then tries

> [!summary] Takeaway
> Louis then tries to fix his bug by interchanging the arguments to cons :

**Key:** Louis then tries to fix his bug by interchanging the arguments to cons : The source illustrates louis then tries.

<details><summary>Brief (verbatim)</summary>

- Louis then tries to fix his bug by interchanging the arguments to cons :

</details>

<details><summary>Full source</summary>

[[Louis]] then tries to fix [[his]] bug by interchanging the arguments to [[cons]] :

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p69 -->

## 2.2.1 · define (square-list items

> [!summary] Takeaway
> (define (square-list items) (define (iter things answer) (if (null? things) answer (iter (cdr things) (cons answer (square (car things)))))) (iter items nil))

**Key:** (define (square-list items) (define (iter things answer) (if (null? things) answer (iter (cdr things) (cons answer (square (car things)))))) (iter items nil)) The source illustrates define (square-list items.

<details><summary>Brief (verbatim)</summary>

- (define (square-list items) (define (iter things answer) (if (null? things) answer (iter (cdr things) (cons answer (square (car things)))))) (iter items nil))

</details>

<details><summary>Full source</summary>

(define ([[square-list]] items)

  (define (iter things answer)

    (if (null? things)

        answer

        (iter (cdr things)

              ([[cons]] answer

                    (square (car things))))))

  (iter items nil))

</details>

```scheme
(define (square-list items)

  (define (iter things answer)

    (if (null? things)

        answer

        (iter (cdr things)

              (cons answer

                    (square (car things))))))

  (iter items nil))
```

<!-- uri: book://sicp/ch2/sec2.2.1/p70 -->

## 2.2.1 · This doesn't

> [!summary] Takeaway
> This doesn't work either.

**Key:** This doesn't work either. Explain.

<details><summary>Brief (verbatim)</summary>

- This doesn't work either.
- Explain.

</details>

<details><summary>Full source</summary>

This doesn't work [[either]].  [[Explain]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p71 -->

## 2.2.1 · Exercise 2.23

> [!summary] Takeaway
> Exercise 2.23.

**Key:** Exercise 2.23. The procedure for-each is similar to map .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.23.
- The procedure for-each is similar to map .

</details>

<details><summary>Full source</summary>

Exercise 2.23. The procedure [[for-each]] is similar to [[map]] .  It takes as
arguments a procedure [[and]] a [[list]] of [[elements]].  However, [[rather]] than
forming a [[list]] of the  results, [[for-each]] [[just]] applies the procedure
to each of the [[elements]] in turn, from left to right.  The values
returned by [[applying]] the procedure to the [[elements]] [[are]] not used at
all – [[for-each]] is used with [[procedures]] that perform an action,
such as printing.  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.2.1/p72 -->

## 2.2.1 · for-each (lambda (x

> [!summary] Takeaway
> (for-each (lambda (x) (newline) (display x)) (list 57 321 88)) 57 321 88

**Key:** (for-each (lambda (x) (newline) (display x)) (list 57 321 88)) 57 321 88 The source illustrates for-each (lambda (x.

<details><summary>Brief (verbatim)</summary>

- (for-each (lambda (x) (newline) (display x)) (list 57 321 88)) 57 321 88

</details>

<details><summary>Full source</summary>

([[for-each]] (lambda (x) (newline) (display x))

          ([[list]] 57 321 88))
57
321
88

</details>

```scheme
(for-each (lambda (x) (newline) (display x))

          (list 57 321 88))
57
321
88
```

<!-- uri: book://sicp/ch2/sec2.2.1/p73 -->

## 2.2.1 · The value returned

> [!summary] Takeaway
> The value returned by the call to for-each (not illustrated above) can be something arbitrary, such as true.

**Key:** The value returned by the call to for-each (not illustrated above) can be something arbitrary, such as true. Give an implementation of for-each .

<details><summary>Brief (verbatim)</summary>

- The value returned by the call to for-each (not illustrated above) can be something arbitrary, such as true.
- Give an implementation of for-each .

</details>

<details><summary>Full source</summary>

The value returned by the [[call]] to [[for-each]] (not illustrated above)
can be something arbitrary, such as true.  [[Give]] an
implementation of [[for-each]] .

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p1 -->

## 2.2.2 · The representation of

> [!summary] Takeaway
> The representation of sequences in terms of lists generalizes naturally to represent sequences whose elements may themselves be sequences.

**Key:** The representation of sequences in terms of lists generalizes naturally to represent sequences whose elements may themselves be sequences. For example, we can regard the object ((1 2) 3 4) constructed by

<details><summary>Brief (verbatim)</summary>

- The representation of sequences in terms of lists generalizes naturally to represent sequences whose elements may themselves be sequences.
- For example, we can regard the object ((1 2) 3 4) constructed by

</details>

<details><summary>Full source</summary>

The representation of [[sequences]] in [[terms]] of lists generalizes
naturally to represent [[sequences]] whose [[elements]] may
themselves be [[sequences]].  For example, we can regard the object ((1 2) 3 4) constructed by

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p2 -->

## 2.2.2 · cons (list 1

> [!summary] Takeaway
> (cons (list 1 2) (list 3 4))

**Key:** (cons (list 1 2) (list 3 4)) The source illustrates cons (list 1.

<details><summary>Brief (verbatim)</summary>

- (cons (list 1 2) (list 3 4))

</details>

<details><summary>Full source</summary>

([[cons]] ([[list]] 1 2) ([[list]] 3 4))

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p3 -->

## 2.2.2 · as a list

> [!summary] Takeaway
> as a list of three items, the first of which is itself a list, (1 2) .

**Key:** as a list of three items, the first of which is itself a list, (1 2) . Indeed, this is suggested by the form in which the result is printed by the interpreter.

<details><summary>Brief (verbatim)</summary>

- as a list of three items, the first of which is itself a list, (1 2) .
- Indeed, this is suggested by the form in which the result is printed by the interpreter.

</details>

<details><summary>Full source</summary>

as a [[list]] of three items, the first of which is itself a [[list]], (1 2) .  [[Indeed]], this is suggested by the form in which the result is
printed by the interpreter.  [[Figure]] 2.5 shows
the representation of this structure in [[terms]] of [[pairs]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p4 -->

## 2.2.2 · Another way to

> [!summary] Takeaway
> Another way to think of sequences whose elements are sequences is as trees .

**Key:** Another way to think of sequences whose elements are sequences is as trees . The elements of the sequence are the branches of the tree, and elements that are themselves sequences are subtrees.

<details><summary>Brief (verbatim)</summary>

- Another way to think of sequences whose elements are sequences is as trees .
- The elements of the sequence are the branches of the tree, and elements that are themselves sequences are subtrees.

</details>

<details><summary>Full source</summary>

[[Another]] way to [[think]] of [[sequences]] whose [[elements]] [[are]] [[sequences]] is as trees .  The [[elements]] of the sequence [[are]] the branches of the
tree, [[and]] [[elements]] that [[are]] themselves [[sequences]] [[are]] subtrees.
[[Figure]] 2.6 shows the structure in
[[figure]] 2.5 viewed as a tree.

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p5 -->

## 2.2.2 · Recursion is a

> [!summary] Takeaway
> Recursion is a natural tool for dealing with tree structures, since we can often reduce operations on trees to operations on their branches, which reduce in turn to operations on the branches of the branches, and so on, until we reach the leaves of the tree.

**Key:** Recursion is a natural tool for dealing with tree structures, since we can often reduce operations on trees to operations on their branches, which reduce in turn to operations on the branches of the branches, and so on, until we reach the leaves of the tree. As an example, compare the length procedure of section 2.2.1 with the count-leaves procedure, which returns the total number of leaves of a tree:

<details><summary>Brief (verbatim)</summary>

- Recursion is a natural tool for dealing with tree structures, since we can often reduce operations on trees to operations on their branches, which reduce in turn to operations on the branches of the branches, and so on, until we reach the leaves of the tree.
- As an example, compare the length procedure of section 2.2.1 with the count-leaves procedure, which returns the total number of leaves of a tree:

</details>

<details><summary>Full source</summary>

[[Recursion]] is a natural tool for [[dealing]] with tree structures, [[since]]
we can [[often]] reduce operations on trees to operations on [[their]]
branches, which reduce in turn to operations on the branches of the
branches, [[and]] so on, until we reach the leaves of the tree.
As an example, [[compare]] the length procedure of
[[section]] 2.2.1 with the [[count-leaves]] procedure, which
returns the total number of leaves of a tree:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p6 -->

## 2.2.2 · define x (cons

> [!summary] Takeaway
> (define x (cons (list 1 2) (list 3 4))) (length x) 3 (count-leaves x) 4 (list x x) (((1 2) 3 4) ((1 2) 3 4)) (length (list x x)) 2 (count-leaves (list x x)) 8

**Key:** (define x (cons (list 1 2) (list 3 4))) (length x) 3 (count-leaves x) 4 (list x x) (((1 2) 3 4) ((1 2) 3 4)) (length (list x x)) 2 (count-leaves (list x x)) 8 The source illustrates define x (cons.

<details><summary>Brief (verbatim)</summary>

- (define x (cons (list 1 2) (list 3 4))) (length x) 3 (count-leaves x) 4 (list x x) (((1 2) 3 4) ((1 2) 3 4)) (length (list x x)) 2 (count-leaves (list x x)) 8

</details>

<details><summary>Full source</summary>

(define x ([[cons]] ([[list]] 1 2) ([[list]] 3 4)))


(length x)
3

([[count-leaves]] x)
4


([[list]] x x)
(((1 2) 3 4) ((1 2) 3 4))


(length ([[list]] x x))
2


([[count-leaves]] ([[list]] x x))
8

</details>

```scheme
(define x (cons (list 1 2) (list 3 4)))


(length x)
3

(count-leaves x)
4


(list x x)
(((1 2) 3 4) ((1 2) 3 4))


(length (list x x))
2


(count-leaves (list x x))
8
```

<!-- uri: book://sicp/ch2/sec2.2.2/p7 -->

## 2.2.2 · To implement count-leaves

> [!summary] Takeaway
> To implement count-leaves , recall the recursive plan for computing length :

**Key:** To implement count-leaves , recall the recursive plan for computing length : The source illustrates to implement count-leaves.

<details><summary>Brief (verbatim)</summary>

- To implement count-leaves , recall the recursive plan for computing length :

</details>

<details><summary>Full source</summary>

To [[implement]] [[count-leaves]] , [[recall]] the [[recursive]] plan for [[computing]] length :

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p8 -->

## 2.2.2 · Length of a

> [!summary] Takeaway
> Length of a list x is 1 plus length of the cdr of x .

**Key:** Length of a list x is 1 plus length of the cdr of x . The source illustrates length of a.

<details><summary>Brief (verbatim)</summary>

- Length of a list x is 1 plus length of the cdr of x .

</details>

<details><summary>Full source</summary>

Length of a [[list]] x is 1 plus length of the cdr of x .

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p9 -->

## 2.2.2 · Length of the

> [!summary] Takeaway
> Length of the empty list is 0.

**Key:** Length of the empty list is 0. The source illustrates length of the.

<details><summary>Brief (verbatim)</summary>

- Length of the empty list is 0.

</details>

<details><summary>Full source</summary>

Length of the [[empty]] [[list]] is 0.

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p10 -->

## 2.2.2 · Count-leaves is similar

> [!summary] Takeaway
> Count-leaves is similar.

**Key:** Count-leaves is similar. The value for the empty list is the same:

<details><summary>Brief (verbatim)</summary>

- Count-leaves is similar.
- The value for the empty list is the same:

</details>

<details><summary>Full source</summary>

[[Count-leaves]] is similar.  The value for the [[empty]] [[list]] is the same:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p11 -->

## 2.2.2 · Count-leaves of the

> [!summary] Takeaway
> Count-leaves of the empty list is 0.

**Key:** Count-leaves of the empty list is 0. The source illustrates count-leaves of the.

<details><summary>Brief (verbatim)</summary>

- Count-leaves of the empty list is 0.

</details>

<details><summary>Full source</summary>

[[Count-leaves]] of the [[empty]] [[list]] is 0.

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p12 -->

## 2.2.2 · But in the

> [!summary] Takeaway
> But in the reduction step, where we strip off the car of the list, we must take into account that the car may itself be a tree whose leaves we need to count.

**Key:** But in the reduction step, where we strip off the car of the list, we must take into account that the car may itself be a tree whose leaves we need to count. Thus, the appropriate reduction step is

<details><summary>Brief (verbatim)</summary>

- But in the reduction step, where we strip off the car of the list, we must take into account that the car may itself be a tree whose leaves we need to count.
- Thus, the appropriate reduction step is

</details>

<details><summary>Full source</summary>

[[But]] in the reduction step, where we strip off the car of the
[[list]], we must take into account that the car may itself be a
tree whose leaves we need to count.  Thus, the appropriate reduction
step is

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p13 -->

## 2.2.2 · Count-leaves of a

> [!summary] Takeaway
> Count-leaves of a tree x is count-leaves of the car of x plus count-leaves of the cdr of x .

**Key:** Count-leaves of a tree x is count-leaves of the car of x plus count-leaves of the cdr of x . The source illustrates count-leaves of a.

<details><summary>Brief (verbatim)</summary>

- Count-leaves of a tree x is count-leaves of the car of x plus count-leaves of the cdr of x .

</details>

<details><summary>Full source</summary>

[[Count-leaves]] of a tree x is [[count-leaves]] of the car of x plus [[count-leaves]] of the cdr of x .

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p14 -->

## 2.2.2 · Finally, by taking

> [!summary] Takeaway
> Finally, by taking car s we reach actual leaves, so we need another base case:

**Key:** Finally, by taking car s we reach actual leaves, so we need another base case: The source illustrates finally, by taking.

<details><summary>Brief (verbatim)</summary>

- Finally, by taking car s we reach actual leaves, so we need another base case:

</details>

<details><summary>Full source</summary>

Finally, by [[taking]] car s we reach
actual leaves, so we need [[another]] base case:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p15 -->

## 2.2.2 · Count-leaves of a

> [!summary] Takeaway
> Count-leaves of a leaf is 1.

**Key:** Count-leaves of a leaf is 1. The source illustrates count-leaves of a.

<details><summary>Brief (verbatim)</summary>

- Count-leaves of a leaf is 1.

</details>

<details><summary>Full source</summary>

[[Count-leaves]] of a leaf is 1.

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p16 -->

## 2.2.2 · To aid in

> [!summary] Takeaway
> To aid in writing recursive procedures on trees, Scheme provides the primitive predicate pair? , which tests whether its argument is a pair.

**Key:** To aid in writing recursive procedures on trees, Scheme provides the primitive predicate pair? , which tests whether its argument is a pair. Here is the complete procedure: 13

<details><summary>Brief (verbatim)</summary>

- To aid in writing recursive procedures on trees, Scheme provides the primitive predicate pair? , which tests whether its argument is a pair.
- Here is the complete procedure: 13

</details>

<details><summary>Full source</summary>

To aid
in writing [[recursive]] [[procedures]] on trees, [[Scheme]] provides the primitive
predicate pair? , which tests whether [[its]] [[argument]] is a pair.
[[Here]] is the [[complete]] procedure: 13

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p17 -->

## 2.2.2 · define (count-leaves x

> [!summary] Takeaway
> (define (count-leaves x) (cond ((null? x) 0) ((not (pair? x)) 1) (else (+ (count-leaves (car x)) (count-leaves (cdr x))))))

**Key:** (define (count-leaves x) (cond ((null? x) 0) ((not (pair? x)) 1) (else (+ (count-leaves (car x)) (count-leaves (cdr x)))))) The source illustrates define (count-leaves x.

<details><summary>Brief (verbatim)</summary>

- (define (count-leaves x) (cond ((null? x) 0) ((not (pair? x)) 1) (else (+ (count-leaves (car x)) (count-leaves (cdr x))))))

</details>

<details><summary>Full source</summary>

(define ([[count-leaves]] x)

  (cond ((null? x) 0)

        ((not (pair? x)) 1)

        ([[else]] (+ ([[count-leaves]] (car x))

                 ([[count-leaves]] (cdr x))))))

</details>

```scheme
(define (count-leaves x)

  (cond ((null? x) 0)

        ((not (pair? x)) 1)

        (else (+ (count-leaves (car x))

                 (count-leaves (cdr x))))))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p18 -->

## 2.2.2 · Exercise 2.24

> [!summary] Takeaway
> Exercise 2.24.

**Key:** Exercise 2.24. Suppose we evaluate the expression (list 1 (list 2 (list 3 4))) .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.24.
- Suppose we evaluate the expression (list 1 (list 2 (list 3 4))) .

</details>

<details><summary>Full source</summary>

Exercise 2.24. [[Suppose]] we [[evaluate]] the expression ([[list]] 1 ([[list]] 2 ([[list]] 3 4))) .
[[Give]] the result printed by the interpreter, the corresponding
[[box-and-pointer]] structure, [[and]] the interpretation of this as a tree
(as in [[figure]] 2.6 ).

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p19 -->

## 2.2.2 · Exercise 2.25

> [!summary] Takeaway
> Exercise 2.25.

**Key:** Exercise 2.25. Give combinations of car s and cdr s that will pick 7 from each of the following lists:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.25.
- Give combinations of car s and cdr s that will pick 7 from each of the following lists:

</details>

<details><summary>Full source</summary>

Exercise 2.25. [[Give]] combinations of car s [[and]] cdr s that will pick 7 from
each of the following lists:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p20 -->

## 2.2.2 · 1 3 (5

> [!summary] Takeaway
> (1 3 (5 7) 9) ((7)) (1 (2 (3 (4 (5 (6 7))))))

**Key:** (1 3 (5 7) 9) ((7)) (1 (2 (3 (4 (5 (6 7)))))) The source illustrates 1 3 (5.

<details><summary>Brief (verbatim)</summary>

- (1 3 (5 7) 9) ((7)) (1 (2 (3 (4 (5 (6 7))))))

</details>

<details><summary>Full source</summary>

(1 3 (5 7) 9) ((7)) (1 (2 (3 (4 (5 (6 7))))))

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p21 -->

## 2.2.2 · Exercise 2.26

> [!summary] Takeaway
> Exercise 2.26.

**Key:** Exercise 2.26. Suppose we define x and y to be two lists:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.26.
- Suppose we define x and y to be two lists:

</details>

<details><summary>Full source</summary>

Exercise 2.26. [[Suppose]] we define x [[and]] y to be [[two]] lists:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p22 -->

## 2.2.2 · define x (list

> [!summary] Takeaway
> (define x (list 1 2 3)) (define y (list 4 5 6))

**Key:** (define x (list 1 2 3)) (define y (list 4 5 6)) The source illustrates define x (list.

<details><summary>Brief (verbatim)</summary>

- (define x (list 1 2 3)) (define y (list 4 5 6))

</details>

<details><summary>Full source</summary>

(define x ([[list]] 1 2 3))

(define y ([[list]] 4 5 6))

</details>

```scheme
(define x (list 1 2 3))

(define y (list 4 5 6))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p23 -->

## 2.2.2 · What result is

> [!summary] Takeaway
> What result is printed by the interpreter in response to evaluating each of the following expressions:

**Key:** What result is printed by the interpreter in response to evaluating each of the following expressions: The source illustrates what result is.

<details><summary>Brief (verbatim)</summary>

- What result is printed by the interpreter in response to evaluating each of the following expressions:

</details>

<details><summary>Full source</summary>

What result is printed by the interpreter in response to evaluating
each of the following expressions:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p24 -->

## 2.2.2 · append x y

> [!summary] Takeaway
> (append x y) (cons x y) (list x y)

**Key:** (append x y) (cons x y) (list x y) The source illustrates append x y.

<details><summary>Brief (verbatim)</summary>

- (append x y) (cons x y) (list x y)

</details>

<details><summary>Full source</summary>

(append x y)


([[cons]] x y)


([[list]] x y)

</details>

```scheme
(append x y)


(cons x y)


(list x y)
```

<!-- uri: book://sicp/ch2/sec2.2.2/p25 -->

## 2.2.2 · Exercise 2.27

> [!summary] Takeaway
> Exercise 2.27.

**Key:** Exercise 2.27. Modify your reverse procedure of exercise 2.18 to produce a deep-reverse procedure that takes a list as argument and returns as its value the list with its elements reversed and with all sublists deep-reversed as well.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.27.
- Modify your reverse procedure of exercise 2.18 to produce a deep-reverse procedure that takes a list as argument and returns as its value the list with its elements reversed and with all sublists deep-reversed as well.

</details>

<details><summary>Full source</summary>

Exercise 2.27. [[Modify]] [[your]] reverse procedure of exercise 2.18 to
[[produce]] a [[deep-reverse]] procedure that takes a [[list]] as [[argument]]
[[and]] returns as [[its]] value the [[list]] with [[its]] [[elements]] reversed [[and]] with
all sublists [[deep-reversed]] as well.  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p26 -->

## 2.2.2 · define x (list

> [!summary] Takeaway
> (define x (list (list 1 2) (list 3 4))) x ((1 2) (3 4)) (reverse x) ((3 4) (1 2)) (deep-reverse x) ((4 3) (2 1))

**Key:** (define x (list (list 1 2) (list 3 4))) x ((1 2) (3 4)) (reverse x) ((3 4) (1 2)) (deep-reverse x) ((4 3) (2 1)) The source illustrates define x (list.

<details><summary>Brief (verbatim)</summary>

- (define x (list (list 1 2) (list 3 4))) x ((1 2) (3 4)) (reverse x) ((3 4) (1 2)) (deep-reverse x) ((4 3) (2 1))

</details>

<details><summary>Full source</summary>

(define x ([[list]] ([[list]] 1 2) ([[list]] 3 4)))


x
((1 2) (3 4))


(reverse x)
((3 4) (1 2))


([[deep-reverse]] x)
((4 3) (2 1))

</details>

```scheme
(define x (list (list 1 2) (list 3 4)))


x
((1 2) (3 4))


(reverse x)
((3 4) (1 2))


(deep-reverse x)
((4 3) (2 1))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p27 -->

## 2.2.2 · Exercise 2.28

> [!summary] Takeaway
> Exercise 2.28.

**Key:** Exercise 2.28. Write a procedure fringe that takes as argument a tree (represented as a list) and returns a list whose elements are all the leaves of the tree arranged in left-to-right order.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.28.
- Write a procedure fringe that takes as argument a tree (represented as a list) and returns a list whose elements are all the leaves of the tree arranged in left-to-right order.

</details>

<details><summary>Full source</summary>

Exercise 2.28. [[Write]] a procedure fringe that takes as [[argument]] a tree
(represented as a [[list]]) [[and]] returns a [[list]] whose [[elements]] [[are]] all the
leaves of the tree arranged in [[left-to-right]] order.  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p28 -->

## 2.2.2 · define x (list

> [!summary] Takeaway
> (define x (list (list 1 2) (list 3 4))) (fringe x) (1 2 3 4) (fringe (list x x)) (1 2 3 4 1 2 3 4)

**Key:** (define x (list (list 1 2) (list 3 4))) (fringe x) (1 2 3 4) (fringe (list x x)) (1 2 3 4 1 2 3 4) The source illustrates define x (list.

<details><summary>Brief (verbatim)</summary>

- (define x (list (list 1 2) (list 3 4))) (fringe x) (1 2 3 4) (fringe (list x x)) (1 2 3 4 1 2 3 4)

</details>

<details><summary>Full source</summary>

(define x ([[list]] ([[list]] 1 2) ([[list]] 3 4)))


(fringe x)
(1 2 3 4)


(fringe ([[list]] x x))
(1 2 3 4 1 2 3 4)

</details>

```scheme
(define x (list (list 1 2) (list 3 4)))


(fringe x)
(1 2 3 4)


(fringe (list x x))
(1 2 3 4 1 2 3 4)
```

<!-- uri: book://sicp/ch2/sec2.2.2/p29 -->

## 2.2.2 · Exercise 2.29

> [!summary] Takeaway
> Exercise 2.29.

**Key:** Exercise 2.29. A binary mobile consists of two branches, a left branch and a right branch.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.29.
- A binary mobile consists of two branches, a left branch and a right branch.

</details>

<details><summary>Full source</summary>

Exercise 2.29. A binary mobile consists of [[two]] branches, a left [[branch]] [[and]] a right
[[branch]].  Each [[branch]] is a rod of a certain length, from which hangs
[[either]] a weight or [[another]] binary mobile.  We can represent a binary
mobile [[using]] [[compound]] [[data]] by [[constructing]] it from [[two]] branches (for
example, [[using]] [[list]] ):

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p30 -->

## 2.2.2 · define (make-mobile left

> [!summary] Takeaway
> (define (make-mobile left right) (list left right))

**Key:** (define (make-mobile left right) (list left right)) The source illustrates define (make-mobile left.

<details><summary>Brief (verbatim)</summary>

- (define (make-mobile left right) (list left right))

</details>

<details><summary>Full source</summary>

(define ([[make-mobile]] left right)

  ([[list]] left right))

</details>

```scheme
(define (make-mobile left right)

  (list left right))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p31 -->

## 2.2.2 · A branch is

> [!summary] Takeaway
> A branch is constructed from a length (which must be a number) together with a structure , which may be either a number (representing a simple weight) or another mobile:

**Key:** A branch is constructed from a length (which must be a number) together with a structure , which may be either a number (representing a simple weight) or another mobile: The source illustrates a branch is.

<details><summary>Brief (verbatim)</summary>

- A branch is constructed from a length (which must be a number) together with a structure , which may be either a number (representing a simple weight) or another mobile:

</details>

<details><summary>Full source</summary>

A [[branch]] is constructed from a length (which must be a number)
together with a structure , which may be [[either]] a number
([[representing]] a simple weight) or [[another]] mobile:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p32 -->

## 2.2.2 · define (make-branch length

> [!summary] Takeaway
> (define (make-branch length structure) (list length structure))

**Key:** (define (make-branch length structure) (list length structure)) The source illustrates define (make-branch length.

<details><summary>Brief (verbatim)</summary>

- (define (make-branch length structure) (list length structure))

</details>

<details><summary>Full source</summary>

(define ([[make-branch]] length structure)

  ([[list]] length structure))

</details>

```scheme
(define (make-branch length structure)

  (list length structure))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p33 -->

## 2.2.2 · Write the corresponding

> [!summary] Takeaway
> Write the corresponding selectors left-branch and right-branch , which return the branches of a mobile, and branch-length and branch-structure , which return the components of a branch.

**Key:** Write the corresponding selectors left-branch and right-branch , which return the branches of a mobile, and branch-length and branch-structure , which return the components of a branch. The source illustrates write the corresponding.

<details><summary>Brief (verbatim)</summary>

- Write the corresponding selectors left-branch and right-branch , which return the branches of a mobile, and branch-length and branch-structure , which return the components of a branch.

</details>

<details><summary>Full source</summary>

a.  [[Write]] the corresponding selectors [[left-branch]] [[and]] [[right-branch]] , which return the branches of a mobile, [[and]] [[branch-length]] [[and]] [[branch-structure]] , which return
the components of a [[branch]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p34 -->

## 2.2.2 · Using your selectors

> [!summary] Takeaway
> Using your selectors, define a procedure total-weight that returns the total weight of a mobile.

**Key:** Using your selectors, define a procedure total-weight that returns the total weight of a mobile. The source illustrates using your selectors.

<details><summary>Brief (verbatim)</summary>

- Using your selectors, define a procedure total-weight that returns the total weight of a mobile.

</details>

<details><summary>Full source</summary>

b.  [[Using]] [[your]] selectors, define a procedure [[total-weight]] that returns the total weight of a mobile.

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p35 -->

## 2.2.2 · A mobile is

> [!summary] Takeaway
> A mobile is said to be balanced if the torque applied by its top-left branch is equal to that applied by its top-right branch (that is, if the length of the left rod multiplied by the weight hanging from that rod is equal to the corresponding product for the right side) and if each of the submobiles hanging off its branches is balanced.

**Key:** A mobile is said to be balanced if the torque applied by its top-left branch is equal to that applied by its top-right branch (that is, if the length of the left rod multiplied by the weight hanging from that rod is equal to the corresponding product for the right side) and if each of the submobiles hanging off its branches is balanced. Design a predicate that tests whether a binary mobile is balanced.

<details><summary>Brief (verbatim)</summary>

- A mobile is said to be balanced if the torque applied by its top-left branch is equal to that applied by its top-right branch (that is, if the length of the left rod multiplied by the weight hanging from that rod is equal to the corresponding product for the right side) and if each of the submobiles hanging off its branches is balanced.
- Design a predicate that tests whether a binary mobile is balanced.

</details>

<details><summary>Full source</summary>

c.  A mobile is said to be balanced if the torque applied
by [[its]] [[top-left]] [[branch]] is equal to that applied by [[its]] top-right
[[branch]] (that is, if the length of the left rod multiplied by the
weight hanging from that rod is equal to the corresponding product for
the right side) [[and]] if each of the submobiles hanging off [[its]] branches
is balanced. [[Design]] a predicate that tests whether a binary mobile is
balanced.

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p36 -->

## 2.2.2 · Suppose we change

> [!summary] Takeaway
> Suppose we change the representation of mobiles so that the constructors are

**Key:** Suppose we change the representation of mobiles so that the constructors are The source illustrates suppose we change.

<details><summary>Brief (verbatim)</summary>

- Suppose we change the representation of mobiles so that the constructors are

</details>

<details><summary>Full source</summary>

d.  [[Suppose]] we [[change]] the representation of mobiles so that the
constructors [[are]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p37 -->

## 2.2.2 · define (make-mobile left

> [!summary] Takeaway
> (define (make-mobile left right) (cons left right)) (define (make-branch length structure) (cons length structure))

**Key:** (define (make-mobile left right) (cons left right)) (define (make-branch length structure) (cons length structure)) The source illustrates define (make-mobile left.

<details><summary>Brief (verbatim)</summary>

- (define (make-mobile left right) (cons left right)) (define (make-branch length structure) (cons length structure))

</details>

<details><summary>Full source</summary>

(define ([[make-mobile]] left right)

  ([[cons]] left right))

(define ([[make-branch]] length structure)

  ([[cons]] length structure))

</details>

```scheme
(define (make-mobile left right)

  (cons left right))

(define (make-branch length structure)

  (cons length structure))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p38 -->

## 2.2.2 · How much do

> [!summary] Takeaway
> How much do you need to change your programs to convert to the new representation?

**Key:** How much do you need to change your programs to convert to the new representation? The source illustrates how much do.

<details><summary>Brief (verbatim)</summary>

- How much do you need to change your programs to convert to the new representation?

</details>

<details><summary>Full source</summary>

[[How]] much do [[you]] need to [[change]] [[your]] [[programs]] to convert to the new
representation?

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p39 -->

## 2.2.2 · Just as map

> [!summary] Takeaway
> Just as map is a powerful abstraction for dealing with sequences, map together with recursion is a powerful abstraction for dealing with trees.

**Key:** Just as map is a powerful abstraction for dealing with sequences, map together with recursion is a powerful abstraction for dealing with trees. For instance, the scale-tree procedure, analogous to scale-list of section 2.2.1 , takes as arguments a numeric factor and a tree whose leaves are numbers.

<details><summary>Brief (verbatim)</summary>

- Just as map is a powerful abstraction for dealing with sequences, map together with recursion is a powerful abstraction for dealing with trees.
- For instance, the scale-tree procedure, analogous to scale-list of section 2.2.1 , takes as arguments a numeric factor and a tree whose leaves are numbers.

</details>

<details><summary>Full source</summary>

[[Just]] as [[map]] is a powerful abstraction for [[dealing]] with [[sequences]], [[map]] together with [[recursion]] is a powerful abstraction for
[[dealing]] with trees.  For instance, the [[scale-tree]] procedure, analogous to scale-[[list]] of
[[section]] 2.2.1 , takes as arguments a numeric factor [[and]] a
tree whose leaves [[are]] [[numbers]].  It returns a tree of the same shape,
where each number is multiplied by the factor.
The [[recursive]] plan for [[scale-tree]] is similar to the [[one]] for [[count-leaves]] :

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p40 -->

## 2.2.2 · define (scale-tree tree

> [!summary] Takeaway
> (define (scale-tree tree factor) (cond ((null? tree) nil) ((not (pair? tree)) (* tree factor)) (else (cons (scale-tree (car tree) factor) (scale-tree (cdr tree) factor))))) (scale-tree (list 1 (list 2 (list 3 4) 5) (list 6 7)) 10) (10 (20 (30 40) 50) (60 70))

**Key:** (define (scale-tree tree factor) (cond ((null? tree) nil) ((not (pair? tree)) (* tree factor)) (else (cons (scale-tree (car tree) factor) (scale-tree (cdr tree) factor))))) (scale-tree (list 1 (list 2 (list 3 4) 5) (list 6 7)) 10) (10 (20 (30 40) 50) (60 70)) The source illustrates define (scale-tree tree.

<details><summary>Brief (verbatim)</summary>

- (define (scale-tree tree factor) (cond ((null? tree) nil) ((not (pair? tree)) (* tree factor)) (else (cons (scale-tree (car tree) factor) (scale-tree (cdr tree) factor))))) (scale-tree (list 1 (list 2 (list 3 4) 5) (list 6 7)) 10) (10 (20 (30 40) 50) (60 70))

</details>

<details><summary>Full source</summary>

(define ([[scale-tree]] tree factor)

  (cond ((null? tree) nil)

        ((not (pair? tree)) (* tree factor))

        ([[else]] ([[cons]] ([[scale-tree]] (car tree) factor)

                    ([[scale-tree]] (cdr tree) factor)))))

([[scale-tree]] ([[list]] 1 ([[list]] 2 ([[list]] 3 4) 5) ([[list]] 6 7))

            10)
(10 (20 (30 40) 50) (60 70))

</details>

```scheme
(define (scale-tree tree factor)

  (cond ((null? tree) nil)

        ((not (pair? tree)) (* tree factor))

        (else (cons (scale-tree (car tree) factor)

                    (scale-tree (cdr tree) factor)))))

(scale-tree (list 1 (list 2 (list 3 4) 5) (list 6 7))

            10)
(10 (20 (30 40) 50) (60 70))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p41 -->

## 2.2.2 · Another way to

> [!summary] Takeaway
> Another way to implement scale-tree is to regard the tree as a sequence of sub-trees and use map .

**Key:** Another way to implement scale-tree is to regard the tree as a sequence of sub-trees and use map . We map over the sequence, scaling each sub-tree in turn, and return the list of results.

<details><summary>Brief (verbatim)</summary>

- Another way to implement scale-tree is to regard the tree as a sequence of sub-trees and use map .
- We map over the sequence, scaling each sub-tree in turn, and return the list of results.

</details>

<details><summary>Full source</summary>

[[Another]] way to [[implement]] [[scale-tree]] is to regard the
tree as a sequence of sub-trees [[and]] [[use]] [[map]] .  We [[map]]
over the sequence, scaling each [[sub-tree]] in turn, [[and]] return the [[list]]
of results.  In the base case, where the tree is a leaf, we simply
multiply by the factor:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p42 -->

## 2.2.2 · define (scale-tree tree

> [!summary] Takeaway
> (define (scale-tree tree factor) (map (lambda (sub-tree) (if (pair? sub-tree) (scale-tree sub-tree factor) (* sub-tree factor))) tree))

**Key:** (define (scale-tree tree factor) (map (lambda (sub-tree) (if (pair? sub-tree) (scale-tree sub-tree factor) (* sub-tree factor))) tree)) The source illustrates define (scale-tree tree.

<details><summary>Brief (verbatim)</summary>

- (define (scale-tree tree factor) (map (lambda (sub-tree) (if (pair? sub-tree) (scale-tree sub-tree factor) (* sub-tree factor))) tree))

</details>

<details><summary>Full source</summary>

(define ([[scale-tree]] tree factor)

  ([[map]] (lambda ([[sub-tree]])

         (if (pair? [[sub-tree]])

             ([[scale-tree]] [[sub-tree]] factor)

             (* [[sub-tree]] factor)))

       tree))

</details>

```scheme
(define (scale-tree tree factor)

  (map (lambda (sub-tree)

         (if (pair? sub-tree)

             (scale-tree sub-tree factor)

             (* sub-tree factor)))

       tree))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p43 -->

## 2.2.2 · Many tree operations

> [!summary] Takeaway
> Many tree operations can be implemented by similar combinations of sequence operations and recursion.

**Key:** Many tree operations can be implemented by similar combinations of sequence operations and recursion. The source illustrates many tree operations.

<details><summary>Brief (verbatim)</summary>

- Many tree operations can be implemented by similar combinations of sequence operations and recursion.

</details>

<details><summary>Full source</summary>

Many tree operations can be implemented by similar combinations of
sequence operations [[and]] [[recursion]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p44 -->

## 2.2.2 · Exercise 2.30

> [!summary] Takeaway
> Exercise 2.30.

**Key:** Exercise 2.30. Define a procedure square-tree analogous to the square-list procedure of exercise 2.21 .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.30.
- Define a procedure square-tree analogous to the square-list procedure of exercise 2.21 .

</details>

<details><summary>Full source</summary>

Exercise 2.30. Define a procedure [[square-tree]] analogous to the [[square-list]] procedure of exercise 2.21 .  That is, [[square-list]] should behave as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p45 -->

## 2.2.2 · square-tree (list 1

> [!summary] Takeaway
> (square-tree (list 1 (list 2 (list 3 4) 5) (list 6 7))) (1 (4 (9 16) 25) (36 49))

**Key:** (square-tree (list 1 (list 2 (list 3 4) 5) (list 6 7))) (1 (4 (9 16) 25) (36 49)) The source illustrates square-tree (list 1.

<details><summary>Brief (verbatim)</summary>

- (square-tree (list 1 (list 2 (list 3 4) 5) (list 6 7))) (1 (4 (9 16) 25) (36 49))

</details>

<details><summary>Full source</summary>

([[square-tree]]

 ([[list]] 1

       ([[list]] 2 ([[list]] 3 4) 5)

       ([[list]] 6 7)))
(1 (4 (9 16) 25) (36 49))

</details>

```scheme
(square-tree

 (list 1

       (list 2 (list 3 4) 5)

       (list 6 7)))
(1 (4 (9 16) 25) (36 49))
```

<!-- uri: book://sicp/ch2/sec2.2.2/p46 -->

## 2.2.2 · Define square-tree both

> [!summary] Takeaway
> Define square-tree both directly (i.e., without using any higher-order procedures) and also by using map and recursion.

**Key:** Define square-tree both directly (i.e., without using any higher-order procedures) and also by using map and recursion. The source illustrates define square-tree both.

<details><summary>Brief (verbatim)</summary>

- Define square-tree both directly (i.e., without using any higher-order procedures) and also by using map and recursion.

</details>

<details><summary>Full source</summary>

Define [[square-tree]] [[both]] directly (i.e., without [[using]] [[any]]
[[higher-order]] [[procedures]]) [[and]] also by [[using]] [[map]] [[and]] [[recursion]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p47 -->

## 2.2.2 · Exercise 2.31

> [!summary] Takeaway
> Exercise 2.31.

**Key:** Exercise 2.31. Abstract your answer to exercise 2.30 to produce a procedure tree-map with the property that square-tree could be defined as

<details><summary>Brief (verbatim)</summary>

- Exercise 2.31.
- Abstract your answer to exercise 2.30 to produce a procedure tree-map with the property that square-tree could be defined as

</details>

<details><summary>Full source</summary>

Exercise 2.31. [[Abstract]] [[your]] answer to exercise 2.30 to [[produce]] a
procedure [[tree-map]] with the property that [[square-tree]] could be defined as

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p48 -->

## 2.2.2 · define (square-tree tree

> [!summary] Takeaway
> (define (square-tree tree) (tree-map square tree))

**Key:** (define (square-tree tree) (tree-map square tree)) The source illustrates define (square-tree tree.

<details><summary>Brief (verbatim)</summary>

- (define (square-tree tree) (tree-map square tree))

</details>

<details><summary>Full source</summary>

(define ([[square-tree]] tree) ([[tree-map]] square tree))

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p49 -->

## 2.2.2 · Exercise 2.32

> [!summary] Takeaway
> Exercise 2.32.

**Key:** Exercise 2.32. We can represent a set as a list of distinct elements, and we can represent the set of all subsets of the set as a list of lists.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.32.
- We can represent a set as a list of distinct elements, and we can represent the set of all subsets of the set as a list of lists.

</details>

<details><summary>Full source</summary>

Exercise 2.32. We can represent a set as a [[list]] of distinct [[elements]], [[and]] we can
represent the set of all subsets of the set as a [[list]] of lists.  For
example, if the set is (1 2 3) , then the set of all subsets is (() (3) (2) (2 3) (1) (1 3) (1 2) (1 2 3)) .  [[Complete]] the
following definition of a procedure that generates the set of subsets
of a set [[and]] [[give]] a clear explanation of [[why]] it works:

</details>

<!-- uri: book://sicp/ch2/sec2.2.2/p50 -->

## 2.2.2 · define (subsets s

> [!summary] Takeaway
> (define (subsets s) (if (null? s) (list nil) (let ((rest (subsets (cdr s)))) (append rest (map <??> rest)))))

**Key:** (define (subsets s) (if (null? s) (list nil) (let ((rest (subsets (cdr s)))) (append rest (map <??> rest))))) The source illustrates define (subsets s.

<details><summary>Brief (verbatim)</summary>

- (define (subsets s) (if (null? s) (list nil) (let ((rest (subsets (cdr s)))) (append rest (map <??> rest)))))

</details>

<details><summary>Full source</summary>

(define (subsets s)

  (if (null? s)

      ([[list]] nil)

      ([[let]] ((rest (subsets (cdr s))))

        (append rest ([[map]] <??> rest)))))

</details>

```scheme
(define (subsets s)

  (if (null? s)

      (list nil)

      (let ((rest (subsets (cdr s))))

        (append rest (map <??> rest)))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p1 -->

## 2.2.3 · In working with

> [!summary] Takeaway
> In working with compound data, we've stressed how data abstraction permits us to design programs without becoming enmeshed in the details of data representations, and how abstraction preserves for us the flexibility to experiment with alternative representations.

**Key:** In working with compound data, we've stressed how data abstraction permits us to design programs without becoming enmeshed in the details of data representations, and how abstraction preserves for us the flexibility to experiment with alternative representations. In this section, we introduce another powerful design principle for working with data structures – the use of conventional interfaces .

<details><summary>Brief (verbatim)</summary>

- In working with compound data, we've stressed how data abstraction permits us to design programs without becoming enmeshed in the details of data representations, and how abstraction preserves for us the flexibility to experiment with alternative representations.
- In this section, we introduce another powerful design principle for working with data structures – the use of conventional interfaces .

</details>

<details><summary>Full source</summary>

In working with [[compound]] [[data]], we've stressed [[how]] [[data]] abstraction
permits us to [[design]] [[programs]] without becoming enmeshed in the details
of [[data]] representations, [[and]] [[how]] abstraction preserves for us the
flexibility to experiment with alternative representations.  In this
[[section]], we introduce [[another]] powerful [[design]] principle for working
with [[data]] structures – the [[use]] of conventional interfaces .

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p2 -->

## 2.2.3 · In section 1

> [!summary] Takeaway
> In section 1.3 we saw how program abstractions, implemented as higher-order procedures, can capture common patterns in programs that deal with numerical data.

**Key:** In section 1.3 we saw how program abstractions, implemented as higher-order procedures, can capture common patterns in programs that deal with numerical data. Our ability to formulate analogous operations for working with compound data depends crucially on the style in which we manipulate our data structures.

<details><summary>Brief (verbatim)</summary>

- In section 1.3 we saw how program abstractions, implemented as higher-order procedures, can capture common patterns in programs that deal with numerical data.
- Our ability to formulate analogous operations for working with compound data depends crucially on the style in which we manipulate our data structures.

</details>

<details><summary>Full source</summary>

In [[section]] 1.3 we saw [[how]] program
abstractions, implemented as [[higher-order]] [[procedures]], can capture
common patterns in [[programs]] that deal with numerical [[data]].  [[Our]]
ability to [[formulate]] analogous operations for working with [[compound]]
[[data]] depends crucially on the style in which we manipulate [[our]] [[data]]
structures.  Consider, for example, the following procedure, analogous
to the [[count-leaves]] procedure of [[section]] 2.2.2 , which
takes a tree as [[argument]] [[and]] computes the sum of the squares of the
leaves that [[are]] odd:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p3 -->

## 2.2.3 · define (sum-odd-squares tree

> [!summary] Takeaway
> (define (sum-odd-squares tree) (cond ((null? tree) 0) ((not (pair? tree)) (if (odd? tree) (square tree) 0)) (else (+ (sum-odd-squares (car tree)) (sum-odd-squares (cdr tree))))))

**Key:** (define (sum-odd-squares tree) (cond ((null? tree) 0) ((not (pair? tree)) (if (odd? tree) (square tree) 0)) (else (+ (sum-odd-squares (car tree)) (sum-odd-squares (cdr tree)))))) The source illustrates define (sum-odd-squares tree.

<details><summary>Brief (verbatim)</summary>

- (define (sum-odd-squares tree) (cond ((null? tree) 0) ((not (pair? tree)) (if (odd? tree) (square tree) 0)) (else (+ (sum-odd-squares (car tree)) (sum-odd-squares (cdr tree))))))

</details>

<details><summary>Full source</summary>

(define ([[sum-odd-squares]] tree)

  (cond ((null? tree) 0)

        ((not (pair? tree))

         (if (odd? tree) (square tree) 0))

        ([[else]] (+ ([[sum-odd-squares]] (car tree))

                 ([[sum-odd-squares]] (cdr tree))))))

</details>

```scheme
(define (sum-odd-squares tree)

  (cond ((null? tree) 0)

        ((not (pair? tree))

         (if (odd? tree) (square tree) 0))

        (else (+ (sum-odd-squares (car tree))

                 (sum-odd-squares (cdr tree))))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p4 -->

## 2.2.3 · On the surface

> [!summary] Takeaway
> On the surface, this procedure is very different from the following one, which constructs a list of all the even Fibonacci numbers F i b ( k ), where k is less than or equal to a given integer n :

**Key:** On the surface, this procedure is very different from the following one, which constructs a list of all the even Fibonacci numbers F i b ( k ), where k is less than or equal to a given integer n : The source illustrates on the surface.

<details><summary>Brief (verbatim)</summary>

- On the surface, this procedure is very different from the following one, which constructs a list of all the even Fibonacci numbers F i b ( k ), where k is less than or equal to a given integer n :

</details>

<details><summary>Full source</summary>

On the surface, this procedure is very different from the following
[[one]], which constructs a [[list]] of all the [[even]] [[Fibonacci]] [[numbers]] F i b ( k ), where k is less than or equal to a [[given]] integer n :

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p5 -->

## 2.2.3 · define (even-fibs n

> [!summary] Takeaway
> (define (even-fibs n) (define (next k) (if (> k n) nil (let ((f (fib k))) (if (even? f) (cons f (next (+ k 1))) (next (+ k 1)))))) (next 0))

**Key:** (define (even-fibs n) (define (next k) (if (> k n) nil (let ((f (fib k))) (if (even? f) (cons f (next (+ k 1))) (next (+ k 1)))))) (next 0)) The source illustrates define (even-fibs n.

<details><summary>Brief (verbatim)</summary>

- (define (even-fibs n) (define (next k) (if (> k n) nil (let ((f (fib k))) (if (even? f) (cons f (next (+ k 1))) (next (+ k 1)))))) (next 0))

</details>

<details><summary>Full source</summary>

(define ([[even-fibs]] n)

  (define ([[next]] k)

    (if (> k n)

        nil

        ([[let]] ((f ([[fib]] k)))

          (if ([[even]]? f)

              ([[cons]] f ([[next]] (+ k 1)))

              ([[next]] (+ k 1))))))

  ([[next]] 0))

</details>

```scheme
(define (even-fibs n)

  (define (next k)

    (if (> k n)

        nil

        (let ((f (fib k)))

          (if (even? f)

              (cons f (next (+ k 1)))

              (next (+ k 1))))))

  (next 0))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p6 -->

## 2.2.3 · Despite the fact

> [!summary] Takeaway
> Despite the fact that these two procedures are structurally very different, a more abstract description of the two computations reveals a great deal of similarity.

**Key:** Despite the fact that these two procedures are structurally very different, a more abstract description of the two computations reveals a great deal of similarity. The first program

<details><summary>Brief (verbatim)</summary>

- Despite the fact that these two procedures are structurally very different, a more abstract description of the two computations reveals a great deal of similarity.
- The first program

</details>

<details><summary>Full source</summary>

[[Despite]] the fact that these [[two]] [[procedures]] [[are]] structurally very
different, a more [[abstract]] description of the [[two]] computations reveals
a great deal of similarity.  The first program

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p7 -->

## 2.2.3 · enumerates the leaves

> [!summary] Takeaway
> enumerates the leaves of a tree;

**Key:** enumerates the leaves of a tree; The source illustrates enumerates the leaves.

<details><summary>Brief (verbatim)</summary>

- enumerates the leaves of a tree;

</details>

<details><summary>Full source</summary>

enumerates the leaves of a tree;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p8 -->

## 2.2.3 · filters them, selecting

> [!summary] Takeaway
> filters them, selecting the odd ones;

**Key:** filters them, selecting the odd ones; The source illustrates filters them, selecting.

<details><summary>Brief (verbatim)</summary>

- filters them, selecting the odd ones;

</details>

<details><summary>Full source</summary>

filters them, selecting the odd ones;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p9 -->

## 2.2.3 · squares each of

> [!summary] Takeaway
> squares each of the selected ones; and

**Key:** squares each of the selected ones; and The source illustrates squares each of.

<details><summary>Brief (verbatim)</summary>

- squares each of the selected ones; and

</details>

<details><summary>Full source</summary>

squares each of the selected ones; [[and]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p10 -->

## 2.2.3 · accumulates the results

> [!summary] Takeaway
> accumulates the results using + , starting with 0.

**Key:** accumulates the results using + , starting with 0. The source illustrates accumulates the results.

<details><summary>Brief (verbatim)</summary>

- accumulates the results using + , starting with 0.

</details>

<details><summary>Full source</summary>

accumulates the results [[using]] + , starting with 0.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p11 -->

## 2.2.3 · The second program

> [!summary] Takeaway
> The second program

**Key:** The second program The source illustrates the second program.

<details><summary>Brief (verbatim)</summary>

- The second program

</details>

<details><summary>Full source</summary>

The second program

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p12 -->

## 2.2.3 · enumerates the integers

> [!summary] Takeaway
> enumerates the integers from 0 to n ;

**Key:** enumerates the integers from 0 to n ; The source illustrates enumerates the integers.

<details><summary>Brief (verbatim)</summary>

- enumerates the integers from 0 to n ;

</details>

<details><summary>Full source</summary>

enumerates the integers from 0 to n ;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p13 -->

## 2.2.3 · computes the Fibonacci

> [!summary] Takeaway
> computes the Fibonacci number for each integer;

**Key:** computes the Fibonacci number for each integer; The source illustrates computes the fibonacci.

<details><summary>Brief (verbatim)</summary>

- computes the Fibonacci number for each integer;

</details>

<details><summary>Full source</summary>

computes the [[Fibonacci]] number for each integer;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p14 -->

## 2.2.3 · filters them, selecting

> [!summary] Takeaway
> filters them, selecting the even ones; and

**Key:** filters them, selecting the even ones; and The source illustrates filters them, selecting.

<details><summary>Brief (verbatim)</summary>

- filters them, selecting the even ones; and

</details>

<details><summary>Full source</summary>

filters them, selecting the [[even]] ones; [[and]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p15 -->

## 2.2.3 · accumulates the results

> [!summary] Takeaway
> accumulates the results using cons , starting with the empty list.

**Key:** accumulates the results using cons , starting with the empty list. The source illustrates accumulates the results.

<details><summary>Brief (verbatim)</summary>

- accumulates the results using cons , starting with the empty list.

</details>

<details><summary>Full source</summary>

accumulates the results [[using]] [[cons]] ,  starting with the
[[empty]] [[list]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p16 -->

## 2.2.3 · A signal-processing engineer

> [!summary] Takeaway
> A signal-processing engineer would find it natural to conceptualize these processes in terms of signals flowing through a cascade of stages, each of which implements part of the program plan, as shown in figure 2.7 .

**Key:** A signal-processing engineer would find it natural to conceptualize these processes in terms of signals flowing through a cascade of stages, each of which implements part of the program plan, as shown in figure 2.7 . In sum-odd-squares , we begin with an enumerator , which generates a “signal” consisting of the leaves of a given tree.

<details><summary>Brief (verbatim)</summary>

- A signal-processing engineer would find it natural to conceptualize these processes in terms of signals flowing through a cascade of stages, each of which implements part of the program plan, as shown in figure 2.7 .
- In sum-odd-squares , we begin with an enumerator , which generates a “signal” consisting of the leaves of a given tree.

</details>

<details><summary>Full source</summary>

A [[signal-processing]] engineer would [[find]] it natural to conceptualize
these [[processes]] in [[terms]] of signals flowing through a cascade of
stages, each of which implements [[part]] of the program plan, as shown in
[[figure]] 2.7 .  In [[sum-odd-squares]] , we
[[begin]] with an enumerator , which generates a “signal”
consisting of the leaves of a [[given]] tree.  This signal is passed
through a filter , which eliminates all [[but]] the odd [[elements]].
The resulting signal is in turn passed through a [[map]] , which is a
“transducer” that applies the square procedure to each
element.  The output of the [[map]] is then fed to an accumulator ,
which combines the [[elements]] [[using]] + , starting from an initial 0.
The plan for [[even-fibs]] is analogous.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p17 -->

## 2.2.3 · Unfortunately, the two

> [!summary] Takeaway
> Unfortunately, the two procedure definitions above fail to exhibit this signal-flow structure.

**Key:** Unfortunately, the two procedure definitions above fail to exhibit this signal-flow structure. For instance, if we examine the sum-odd-squares procedure, we find that the enumeration is implemented partly by the null? and pair? tests and partly by the tree-recursive structure of the procedure.

<details><summary>Brief (verbatim)</summary>

- Unfortunately, the two procedure definitions above fail to exhibit this signal-flow structure.
- For instance, if we examine the sum-odd-squares procedure, we find that the enumeration is implemented partly by the null? and pair? tests and partly by the tree-recursive structure of the procedure.

</details>

<details><summary>Full source</summary>

[[Unfortunately]], the [[two]] procedure [[definitions]] above fail to exhibit this
[[signal-flow]] structure.  For instance, if we [[examine]] the [[sum-odd-squares]] procedure, we [[find]] that the enumeration is
implemented partly by the null? [[and]] pair? tests [[and]] partly
by the [[tree-recursive]] structure of the procedure.  [[Similarly]], the
accumulation is found partly in the tests [[and]] partly in the [[addition]] used
in the [[recursion]].  In general, there [[are]] no distinct parts of [[either]]
procedure that correspond to the [[elements]] in the [[signal-flow]]
description.
[[Our]] [[two]] [[procedures]] decompose the computations in a different way,
spreading the enumeration over the program [[and]] mingling it with the
[[map]], the filter, [[and]] the accumulation.  If we could organize [[our]]
[[programs]] to [[make]] the [[signal-flow]] structure manifest in the [[procedures]]
we [[write]], this would increase the conceptual clarity of the resulting
code.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p18 -->

## 2.2.3 · The key to

> [!summary] Takeaway
> The key to organizing programs so as to more clearly reflect the signal-flow structure is to concentrate on the “signals” that flow from one stage in the process to the next.

**Key:** The key to organizing programs so as to more clearly reflect the signal-flow structure is to concentrate on the “signals” that flow from one stage in the process to the next. If we represent these signals as lists, then we can use list operations to implement the processing at each of the stages.

<details><summary>Brief (verbatim)</summary>

- The key to organizing programs so as to more clearly reflect the signal-flow structure is to concentrate on the “signals” that flow from one stage in the process to the next.
- If we represent these signals as lists, then we can use list operations to implement the processing at each of the stages.

</details>

<details><summary>Full source</summary>

The key to organizing [[programs]] so as to more [[clearly]] reflect the
[[signal-flow]] structure is to concentrate on the “signals” that flow
from [[one]] stage in the process to the [[next]].  If we represent these
signals as lists, then we can [[use]] [[list]] operations to [[implement]] the
processing at each of the stages.  For instance, we can [[implement]] the
mapping stages of the [[signal-flow]] diagrams [[using]] the [[map]] procedure from [[section]] 2.2.1 :

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p19 -->

## 2.2.3 · map square (list

> [!summary] Takeaway
> (map square (list 1 2 3 4 5)) (1 4 9 16 25)

**Key:** (map square (list 1 2 3 4 5)) (1 4 9 16 25) The source illustrates map square (list.

<details><summary>Brief (verbatim)</summary>

- (map square (list 1 2 3 4 5)) (1 4 9 16 25)

</details>

<details><summary>Full source</summary>

([[map]] square ([[list]] 1 2 3 4 5))
(1 4 9 16 25)

</details>

```scheme
(map square (list 1 2 3 4 5))
(1 4 9 16 25)
```

<!-- uri: book://sicp/ch2/sec2.2.3/p20 -->

## 2.2.3 · Filtering a sequence

> [!summary] Takeaway
> Filtering a sequence to select only those elements that satisfy a given predicate is accomplished by

**Key:** Filtering a sequence to select only those elements that satisfy a given predicate is accomplished by The source illustrates filtering a sequence.

<details><summary>Brief (verbatim)</summary>

- Filtering a sequence to select only those elements that satisfy a given predicate is accomplished by

</details>

<details><summary>Full source</summary>

Filtering a sequence to select only those [[elements]] that satisfy a
[[given]] predicate is accomplished by

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p21 -->

## 2.2.3 · define (filter predicate

> [!summary] Takeaway
> (define (filter predicate sequence) (cond ((null? sequence) nil) ((predicate (car sequence)) (cons (car sequence) (filter predicate (cdr sequence)))) (else (filter predicate (cdr sequence)))))

**Key:** (define (filter predicate sequence) (cond ((null? sequence) nil) ((predicate (car sequence)) (cons (car sequence) (filter predicate (cdr sequence)))) (else (filter predicate (cdr sequence))))) The source illustrates define (filter predicate.

<details><summary>Brief (verbatim)</summary>

- (define (filter predicate sequence) (cond ((null? sequence) nil) ((predicate (car sequence)) (cons (car sequence) (filter predicate (cdr sequence)))) (else (filter predicate (cdr sequence)))))

</details>

<details><summary>Full source</summary>

(define (filter predicate sequence)

  (cond ((null? sequence) nil)

        ((predicate (car sequence))

         ([[cons]] (car sequence)

               (filter predicate (cdr sequence))))

        ([[else]] (filter predicate (cdr sequence)))))

</details>

```scheme
(define (filter predicate sequence)

  (cond ((null? sequence) nil)

        ((predicate (car sequence))

         (cons (car sequence)

               (filter predicate (cdr sequence))))

        (else (filter predicate (cdr sequence)))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p22 -->

## 2.2.3 · For example

> [!summary] Takeaway
> For example,

**Key:** For example, The source illustrates for example.

<details><summary>Brief (verbatim)</summary>

- For example,

</details>

<details><summary>Full source</summary>

For example,

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p23 -->

## 2.2.3 · filter odd? (list

> [!summary] Takeaway
> (filter odd? (list 1 2 3 4 5)) (1 3 5)

**Key:** (filter odd? (list 1 2 3 4 5)) (1 3 5) The source illustrates filter odd? (list.

<details><summary>Brief (verbatim)</summary>

- (filter odd? (list 1 2 3 4 5)) (1 3 5)

</details>

<details><summary>Full source</summary>

(filter odd? ([[list]] 1 2 3 4 5))
(1 3 5)

</details>

```scheme
(filter odd? (list 1 2 3 4 5))
(1 3 5)
```

<!-- uri: book://sicp/ch2/sec2.2.3/p24 -->

## 2.2.3 · Accumulations can be

> [!summary] Takeaway
> Accumulations can be implemented by

**Key:** Accumulations can be implemented by The source illustrates accumulations can be.

<details><summary>Brief (verbatim)</summary>

- Accumulations can be implemented by

</details>

<details><summary>Full source</summary>

Accumulations can be implemented by

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p25 -->

## 2.2.3 · define (accumulate op

> [!summary] Takeaway
> (define (accumulate op initial sequence) (if (null? sequence) initial (op (car sequence) (accumulate op initial (cdr sequence))))) (accumulate + 0 (list 1 2 3 4 5)) 15 (accumulate * 1 (list 1 2 3 4 5)) 120 (accumulate cons nil (list 1 2 3 4 5)) (1 2 3 4 5)

**Key:** (define (accumulate op initial sequence) (if (null? sequence) initial (op (car sequence) (accumulate op initial (cdr sequence))))) (accumulate + 0 (list 1 2 3 4 5)) 15 (accumulate * 1 (list 1 2 3 4 5)) 120 (accumulate cons nil (list 1 2 3 4 5)) (1 2 3 4 5) The source illustrates define (accumulate op.

<details><summary>Brief (verbatim)</summary>

- (define (accumulate op initial sequence) (if (null? sequence) initial (op (car sequence) (accumulate op initial (cdr sequence))))) (accumulate + 0 (list 1 2 3 4 5)) 15 (accumulate * 1 (list 1 2 3 4 5)) 120 (accumulate cons nil (list 1 2 3 4 5)) (1 2 3 4 5)

</details>

<details><summary>Full source</summary>

(define ([[accumulate]] op initial sequence)

  (if (null? sequence)

      initial

      (op (car sequence)

          ([[accumulate]] op initial (cdr sequence)))))

([[accumulate]] + 0 ([[list]] 1 2 3 4 5))
15

([[accumulate]] * 1 ([[list]] 1 2 3 4 5))
120

([[accumulate]] [[cons]] nil ([[list]] 1 2 3 4 5))
(1 2 3 4 5)

</details>

```scheme
(define (accumulate op initial sequence)

  (if (null? sequence)

      initial

      (op (car sequence)

          (accumulate op initial (cdr sequence)))))

(accumulate + 0 (list 1 2 3 4 5))
15

(accumulate * 1 (list 1 2 3 4 5))
120

(accumulate cons nil (list 1 2 3 4 5))
(1 2 3 4 5)
```

<!-- uri: book://sicp/ch2/sec2.2.3/p26 -->

## 2.2.3 · All that remains

> [!summary] Takeaway
> All that remains to implement signal-flow diagrams is to enumerate the sequence of elements to be processed.

**Key:** All that remains to implement signal-flow diagrams is to enumerate the sequence of elements to be processed. For even-fibs , we need to generate the sequence of integers in a given range, which we can do as follows:

<details><summary>Brief (verbatim)</summary>

- All that remains to implement signal-flow diagrams is to enumerate the sequence of elements to be processed.
- For even-fibs , we need to generate the sequence of integers in a given range, which we can do as follows:

</details>

<details><summary>Full source</summary>

All that remains to [[implement]] [[signal-flow]] diagrams is to enumerate the
sequence of [[elements]] to be processed.  For [[even-fibs]] , we need to
generate the sequence of
integers in a [[given]] range, which we can do as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p27 -->

## 2.2.3 · define (enumerate-interval low

> [!summary] Takeaway
> (define (enumerate-interval low high) (if (> low high) nil (cons low (enumerate-interval (+ low 1) high)))) (enumerate-interval 2 7) (2 3 4 5 6 7)

**Key:** (define (enumerate-interval low high) (if (> low high) nil (cons low (enumerate-interval (+ low 1) high)))) (enumerate-interval 2 7) (2 3 4 5 6 7) The source illustrates define (enumerate-interval low.

<details><summary>Brief (verbatim)</summary>

- (define (enumerate-interval low high) (if (> low high) nil (cons low (enumerate-interval (+ low 1) high)))) (enumerate-interval 2 7) (2 3 4 5 6 7)

</details>

<details><summary>Full source</summary>

(define ([[enumerate-interval]] low high)

  (if (> low high)

      nil

      ([[cons]] low ([[enumerate-interval]] (+ low 1) high))))

([[enumerate-interval]] 2 7)
(2 3 4 5 6 7)

</details>

```scheme
(define (enumerate-interval low high)

  (if (> low high)

      nil

      (cons low (enumerate-interval (+ low 1) high))))

(enumerate-interval 2 7)
(2 3 4 5 6 7)
```

<!-- uri: book://sicp/ch2/sec2.2.3/p28 -->

## 2.2.3 · To enumerate the

> [!summary] Takeaway
> To enumerate the leaves of a tree, we can use 14

**Key:** To enumerate the leaves of a tree, we can use 14 The source illustrates to enumerate the.

<details><summary>Brief (verbatim)</summary>

- To enumerate the leaves of a tree, we can use 14

</details>

<details><summary>Full source</summary>

To enumerate the leaves of a tree, we can [[use]] 14

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p29 -->

## 2.2.3 · define (enumerate-tree tree

> [!summary] Takeaway
> (define (enumerate-tree tree) (cond ((null? tree) nil) ((not (pair? tree)) (list tree)) (else (append (enumerate-tree (car tree)) (enumerate-tree (cdr tree)))))) (enumerate-tree (list 1 (list 2 (list 3 4)) 5)) (1 2 3 4 5)

**Key:** (define (enumerate-tree tree) (cond ((null? tree) nil) ((not (pair? tree)) (list tree)) (else (append (enumerate-tree (car tree)) (enumerate-tree (cdr tree)))))) (enumerate-tree (list 1 (list 2 (list 3 4)) 5)) (1 2 3 4 5) The source illustrates define (enumerate-tree tree.

<details><summary>Brief (verbatim)</summary>

- (define (enumerate-tree tree) (cond ((null? tree) nil) ((not (pair? tree)) (list tree)) (else (append (enumerate-tree (car tree)) (enumerate-tree (cdr tree)))))) (enumerate-tree (list 1 (list 2 (list 3 4)) 5)) (1 2 3 4 5)

</details>

<details><summary>Full source</summary>

(define ([[enumerate-tree]] tree)

  (cond ((null? tree) nil)

        ((not (pair? tree)) ([[list]] tree))

        ([[else]] (append ([[enumerate-tree]] (car tree))

                      ([[enumerate-tree]] (cdr tree))))))

([[enumerate-tree]] ([[list]] 1 ([[list]] 2 ([[list]] 3 4)) 5))
(1 2 3 4 5)

</details>

```scheme
(define (enumerate-tree tree)

  (cond ((null? tree) nil)

        ((not (pair? tree)) (list tree))

        (else (append (enumerate-tree (car tree))

                      (enumerate-tree (cdr tree))))))

(enumerate-tree (list 1 (list 2 (list 3 4)) 5))
(1 2 3 4 5)
```

<!-- uri: book://sicp/ch2/sec2.2.3/p30 -->

## 2.2.3 · Now we can

> [!summary] Takeaway
> Now we can reformulate sum-odd-squares and even-fibs as in the signal-flow diagrams.

**Key:** Now we can reformulate sum-odd-squares and even-fibs as in the signal-flow diagrams. For sum-odd-squares , we enumerate the sequence of leaves of the tree, filter this to keep only the odd numbers in the sequence, square each element, and sum the results:

<details><summary>Brief (verbatim)</summary>

- Now we can reformulate sum-odd-squares and even-fibs as in the signal-flow diagrams.
- For sum-odd-squares , we enumerate the sequence of leaves of the tree, filter this to keep only the odd numbers in the sequence, square each element, and sum the results:

</details>

<details><summary>Full source</summary>

Now we can reformulate [[sum-odd-squares]] [[and]] [[even-fibs]] as in
the [[signal-flow]] diagrams.  For [[sum-odd-squares]] , we enumerate the
sequence of leaves of the tree, filter this to keep only the odd
[[numbers]] in the sequence, square each element, [[and]] sum the results:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p31 -->

## 2.2.3 · define (sum-odd-squares tree

> [!summary] Takeaway
> (define (sum-odd-squares tree) (accumulate + 0 (map square (filter odd? (enumerate-tree tree)))))

**Key:** (define (sum-odd-squares tree) (accumulate + 0 (map square (filter odd? (enumerate-tree tree))))) The source illustrates define (sum-odd-squares tree.

<details><summary>Brief (verbatim)</summary>

- (define (sum-odd-squares tree) (accumulate + 0 (map square (filter odd? (enumerate-tree tree)))))

</details>

<details><summary>Full source</summary>

(define ([[sum-odd-squares]] tree)

  ([[accumulate]] +

              0

              ([[map]] square

                   (filter odd?

                           ([[enumerate-tree]] tree)))))

</details>

```scheme
(define (sum-odd-squares tree)

  (accumulate +

              0

              (map square

                   (filter odd?

                           (enumerate-tree tree)))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p32 -->

## 2.2.3 · For even-fibs , we

> [!summary] Takeaway
> For even-fibs , we enumerate the integers from 0 to n , generate the Fibonacci number for each of these integers, filter the resulting sequence to keep only the even elements, and accumulate the results into a list:

**Key:** For even-fibs , we enumerate the integers from 0 to n , generate the Fibonacci number for each of these integers, filter the resulting sequence to keep only the even elements, and accumulate the results into a list: The source illustrates for even-fibs , we.

<details><summary>Brief (verbatim)</summary>

- For even-fibs , we enumerate the integers from 0 to n , generate the Fibonacci number for each of these integers, filter the resulting sequence to keep only the even elements, and accumulate the results into a list:

</details>

<details><summary>Full source</summary>

For [[even-fibs]] , we enumerate the integers from 0 to n , generate
the [[Fibonacci]] number for each of these integers, filter the resulting
sequence to keep only the [[even]] [[elements]], [[and]] [[accumulate]] the results
into a [[list]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p33 -->

## 2.2.3 · define (even-fibs n

> [!summary] Takeaway
> (define (even-fibs n) (accumulate cons nil (filter even? (map fib (enumerate-interval 0 n)))))

**Key:** (define (even-fibs n) (accumulate cons nil (filter even? (map fib (enumerate-interval 0 n))))) The source illustrates define (even-fibs n.

<details><summary>Brief (verbatim)</summary>

- (define (even-fibs n) (accumulate cons nil (filter even? (map fib (enumerate-interval 0 n)))))

</details>

<details><summary>Full source</summary>

(define ([[even-fibs]] n)

  ([[accumulate]] [[cons]]

              nil

              (filter [[even]]?

                      ([[map]] [[fib]]

                           ([[enumerate-interval]] 0 n)))))

</details>

```scheme
(define (even-fibs n)

  (accumulate cons

              nil

              (filter even?

                      (map fib

                           (enumerate-interval 0 n)))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p34 -->

## 2.2.3 · The value of

> [!summary] Takeaway
> The value of expressing programs as sequence operations is that this helps us make program designs that are modular, that is, designs that are constructed by combining relatively independent pieces.

**Key:** The value of expressing programs as sequence operations is that this helps us make program designs that are modular, that is, designs that are constructed by combining relatively independent pieces. We can encourage modular design by providing a library of standard components together with a conventional interface for connecting the components in flexible ways.

<details><summary>Brief (verbatim)</summary>

- The value of expressing programs as sequence operations is that this helps us make program designs that are modular, that is, designs that are constructed by combining relatively independent pieces.
- We can encourage modular design by providing a library of standard components together with a conventional interface for connecting the components in flexible ways.

</details>

<details><summary>Full source</summary>

The value of expressing [[programs]] as sequence operations is that this
helps us [[make]] program designs that [[are]] modular, that is, designs that
[[are]] constructed by [[combining]] relatively independent pieces.  We can
encourage modular [[design]] by providing a [[library]] of standard components
together with a conventional interface for connecting the components
in flexible ways.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p35 -->

## 2.2.3 · Modular construction is

> [!summary] Takeaway
> Modular construction is a powerful strategy for controlling complexity in engineering design.

**Key:** Modular construction is a powerful strategy for controlling complexity in engineering design. In real signal-processing applications, for example, designers regularly build systems by cascading elements selected from standardized families of filters and transducers.

<details><summary>Brief (verbatim)</summary>

- Modular construction is a powerful strategy for controlling complexity in engineering design.
- In real signal-processing applications, for example, designers regularly build systems by cascading elements selected from standardized families of filters and transducers.

</details>

<details><summary>Full source</summary>

Modular construction is a powerful strategy for
controlling complexity in engineering [[design]].  In real
[[signal-processing]] applications, for example, designers regularly [[build]]
systems by cascading [[elements]] selected from standardized families of
filters [[and]] transducers.  [[Similarly]], sequence operations provide a
[[library]] of standard program [[elements]] that we can mix [[and]] match.  For
instance, we can reuse pieces from the [[sum-odd-squares]] [[and]] [[even-fibs]] [[procedures]] in a program that constructs a [[list]] of the
squares of the first n + 1 [[Fibonacci]] [[numbers]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p36 -->

## 2.2.3 · define (list-fib-squares n

> [!summary] Takeaway
> (define (list-fib-squares n) (accumulate cons nil (map square (map fib (enumerate-interval 0 n))))) (list-fib-squares 10) (0 1 1 4 9 25 64 169 441 1156 3025)

**Key:** (define (list-fib-squares n) (accumulate cons nil (map square (map fib (enumerate-interval 0 n))))) (list-fib-squares 10) (0 1 1 4 9 25 64 169 441 1156 3025) The source illustrates define (list-fib-squares n.

<details><summary>Brief (verbatim)</summary>

- (define (list-fib-squares n) (accumulate cons nil (map square (map fib (enumerate-interval 0 n))))) (list-fib-squares 10) (0 1 1 4 9 25 64 169 441 1156 3025)

</details>

<details><summary>Full source</summary>

(define ([[list-fib-squares]] n)

  ([[accumulate]] [[cons]]

              nil

              ([[map]] square

                   ([[map]] [[fib]]

                        ([[enumerate-interval]] 0 n)))))

([[list-fib-squares]] 10)
(0 1 1 4 9 25 64 169 441 1156 3025)

</details>

```scheme
(define (list-fib-squares n)

  (accumulate cons

              nil

              (map square

                   (map fib

                        (enumerate-interval 0 n)))))

(list-fib-squares 10)
(0 1 1 4 9 25 64 169 441 1156 3025)
```

<!-- uri: book://sicp/ch2/sec2.2.3/p37 -->

## 2.2.3 · We can rearrange

> [!summary] Takeaway
> We can rearrange the pieces and use them in computing the product of the odd integers in a sequence:

**Key:** We can rearrange the pieces and use them in computing the product of the odd integers in a sequence: The source illustrates we can rearrange.

<details><summary>Brief (verbatim)</summary>

- We can rearrange the pieces and use them in computing the product of the odd integers in a sequence:

</details>

<details><summary>Full source</summary>

We can rearrange the pieces [[and]] [[use]] them in [[computing]] the product of
the odd integers in a sequence:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p38 -->

## 2.2.3 · define (product-of-squares-of-odd-elements sequence

> [!summary] Takeaway
> (define (product-of-squares-of-odd-elements sequence) (accumulate * 1 (map square (filter odd? sequence)))) (product-of-squares-of-odd-elements (list 1 2 3 4 5)) 225

**Key:** (define (product-of-squares-of-odd-elements sequence) (accumulate * 1 (map square (filter odd? sequence)))) (product-of-squares-of-odd-elements (list 1 2 3 4 5)) 225 The source illustrates define (product-of-squares-of-odd-elements sequence.

<details><summary>Brief (verbatim)</summary>

- (define (product-of-squares-of-odd-elements sequence) (accumulate * 1 (map square (filter odd? sequence)))) (product-of-squares-of-odd-elements (list 1 2 3 4 5)) 225

</details>

<details><summary>Full source</summary>

(define (product-of-squares-of-odd-[[elements]] sequence)

  ([[accumulate]] *

              1

              ([[map]] square

                   (filter odd? sequence))))

(product-of-squares-of-odd-[[elements]] ([[list]] 1 2 3 4 5))
225

</details>

```scheme
(define (product-of-squares-of-odd-elements sequence)

  (accumulate *

              1

              (map square

                   (filter odd? sequence))))

(product-of-squares-of-odd-elements (list 1 2 3 4 5))
225
```

<!-- uri: book://sicp/ch2/sec2.2.3/p39 -->

## 2.2.3 · We can also

> [!summary] Takeaway
> We can also formulate conventional data-processing applications in terms of sequence operations.

**Key:** We can also formulate conventional data-processing applications in terms of sequence operations. Suppose we have a sequence of personnel records and we want to find the salary of the highest-paid programmer.

<details><summary>Brief (verbatim)</summary>

- We can also formulate conventional data-processing applications in terms of sequence operations.
- Suppose we have a sequence of personnel records and we want to find the salary of the highest-paid programmer.

</details>

<details><summary>Full source</summary>

We can also [[formulate]] conventional [[data-processing]] applications in
[[terms]] of sequence operations.  [[Suppose]] we have a sequence of personnel
records [[and]] we want to [[find]] the salary of the [[highest-paid]] programmer.
Assume that we have a selector salary that returns the salary of
a [[record]], [[and]] a predicate programmer? that tests if a [[record]] is
for a programmer.  Then we can [[write]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p40 -->

## 2.2.3 · define (salary-of-highest-paid-programmer records

> [!summary] Takeaway
> (define (salary-of-highest-paid-programmer records) (accumulate max 0 (map salary (filter programmer? records))))

**Key:** (define (salary-of-highest-paid-programmer records) (accumulate max 0 (map salary (filter programmer? records)))) The source illustrates define (salary-of-highest-paid-programmer records.

<details><summary>Brief (verbatim)</summary>

- (define (salary-of-highest-paid-programmer records) (accumulate max 0 (map salary (filter programmer? records))))

</details>

<details><summary>Full source</summary>

(define (salary-of-[[highest-paid]]-programmer records)

  ([[accumulate]] max

              0

              ([[map]] salary

                   (filter programmer? records))))

</details>

```scheme
(define (salary-of-highest-paid-programmer records)

  (accumulate max

              0

              (map salary

                   (filter programmer? records))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p41 -->

## 2.2.3 · These examples give

> [!summary] Takeaway
> These examples give just a hint of the vast range of operations that can be expressed as sequence operations.

**Key:** These examples give just a hint of the vast range of operations that can be expressed as sequence operations. 15

<details><summary>Brief (verbatim)</summary>

- These examples give just a hint of the vast range of operations that can be expressed as sequence operations.
- 15

</details>

<details><summary>Full source</summary>

These examples [[give]] [[just]] a [[hint]] of the vast range of operations that
can be expressed as sequence operations. 15

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p42 -->

## 2.2.3 · Sequences, implemented here

> [!summary] Takeaway
> Sequences, implemented here as lists, serve as a conventional interface that permits us to combine processing modules.

**Key:** Sequences, implemented here as lists, serve as a conventional interface that permits us to combine processing modules. Additionally, when we uniformly represent structures as sequences, we have localized the data-structure dependencies in our programs to a small number of sequence operations.

<details><summary>Brief (verbatim)</summary>

- Sequences, implemented here as lists, serve as a conventional interface that permits us to combine processing modules.
- Additionally, when we uniformly represent structures as sequences, we have localized the data-structure dependencies in our programs to a small number of sequence operations.

</details>

<details><summary>Full source</summary>

[[Sequences]], implemented [[here]] as lists, serve
as a conventional interface that permits us to combine processing
modules.  [[Additionally]], when we uniformly represent structures as
[[sequences]], we have localized the [[data-structure]] dependencies in [[our]]
[[programs]] to a small number of sequence operations.  By changing these,
we can experiment with alternative representations of [[sequences]], while
leaving the [[overall]] [[design]] of [[our]] [[programs]] intact.  We will exploit
this capability in [[section]] 3.5 , when we [[generalize]] the
sequence-processing paradigm to admit infinite [[sequences]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p43 -->

## 2.2.3 · Exercise 2.33

> [!summary] Takeaway
> Exercise 2.33.

**Key:** Exercise 2.33. Fill in the missing expressions to complete the following definitions of some basic list-manipulation operations as accumulations:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.33.
- Fill in the missing expressions to complete the following definitions of some basic list-manipulation operations as accumulations:

</details>

<details><summary>Full source</summary>

Exercise 2.33. [[Fill]] in the missing expressions to [[complete]] the following [[definitions]]
of some basic [[list-manipulation]] operations as accumulations:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p44 -->

## 2.2.3 · define (map p

> [!summary] Takeaway
> (define (map p sequence) (accumulate (lambda (x y) <??>) nil sequence)) (define (append seq1 seq2) (accumulate cons <??> <??>)) (define (length sequence) (accumulate <??> 0 sequence))

**Key:** (define (map p sequence) (accumulate (lambda (x y) <??>) nil sequence)) (define (append seq1 seq2) (accumulate cons <??> <??>)) (define (length sequence) (accumulate <??> 0 sequence)) The source illustrates define (map p.

<details><summary>Brief (verbatim)</summary>

- (define (map p sequence) (accumulate (lambda (x y) <??>) nil sequence)) (define (append seq1 seq2) (accumulate cons <??> <??>)) (define (length sequence) (accumulate <??> 0 sequence))

</details>

<details><summary>Full source</summary>

(define ([[map]] p sequence)

  ([[accumulate]] (lambda (x y) <??>) nil sequence))
(define (append seq1 seq2)

  ([[accumulate]] [[cons]] <??> <??>))
(define (length sequence)

  ([[accumulate]] <??> 0 sequence))

</details>

```scheme
(define (map p sequence)

  (accumulate (lambda (x y) <??>) nil sequence))
(define (append seq1 seq2)

  (accumulate cons <??> <??>))
(define (length sequence)

  (accumulate <??> 0 sequence))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p45 -->

## 2.2.3 · Exercise 2.34

> [!summary] Takeaway
> Exercise 2.34.

**Key:** Exercise 2.34. Evaluating a polynomial in x at a given value of x can be formulated as an accumulation.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.34.
- Evaluating a polynomial in x at a given value of x can be formulated as an accumulation.

</details>

<details><summary>Full source</summary>

Exercise 2.34. Evaluating a [[polynomial]] in x at a [[given]] value of x can be
formulated as an accumulation.  We [[evaluate]] the [[polynomial]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p46 -->

## 2.2.3 · a n x

> [!summary] Takeaway
> a n x n + a n -1 x n -1 + ⋯ + a 1 x + a 0

**Key:** a n x n + a n -1 x n -1 + ⋯ + a 1 x + a 0 The source illustrates a n x.

<details><summary>Brief (verbatim)</summary>

- a n x n + a n -1 x n -1 + ⋯ + a 1 x + a 0

</details>

<details><summary>Full source</summary>

a n x n + a n -1 x n -1 + ⋯ + a 1 x + a 0

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p47 -->

## 2.2.3 · using a well-known

> [!summary] Takeaway
> using a well-known algorithm called Horner's rule , which structures the computation as

**Key:** using a well-known algorithm called Horner's rule , which structures the computation as The source illustrates using a well-known.

<details><summary>Brief (verbatim)</summary>

- using a well-known algorithm called Horner's rule , which structures the computation as

</details>

<details><summary>Full source</summary>

[[using]] a [[well-known]] [[algorithm]] called [[Horner]]'s [[rule]] , which
structures the [[computation]] as

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p48 -->

## 2.2.3 · a n x

> [!summary] Takeaway
> (⋯ ( a n x + a n -1 ) x + ⋯ + a 1 ) x + a 0

**Key:** (⋯ ( a n x + a n -1 ) x + ⋯ + a 1 ) x + a 0 The source illustrates a n x.

<details><summary>Brief (verbatim)</summary>

- (⋯ ( a n x + a n -1 ) x + ⋯ + a 1 ) x + a 0

</details>

<details><summary>Full source</summary>

(⋯ ( a n x + a n -1 ) x + ⋯ + a 1 ) x + a 0

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p49 -->

## 2.2.3 · In other words

> [!summary] Takeaway
> In other words, we start with a n , multiply by x , add a n -1 , multiply by x , and so on, until we reach a 0 .

**Key:** In other words, we start with a n , multiply by x , add a n -1 , multiply by x , and so on, until we reach a 0 . 16 Fill in the following template to produce a procedure that evaluates a polynomial using Horner's rule.

<details><summary>Brief (verbatim)</summary>

- In other words, we start with a n , multiply by x , add a n -1 , multiply by x , and so on, until we reach a 0 .
- 16 Fill in the following template to produce a procedure that evaluates a polynomial using Horner's rule.

</details>

<details><summary>Full source</summary>

In other words, we [[start]] with a n , multiply by x , [[add]] a n -1 ,
multiply by x , [[and]] so on, until we reach a 0 . 16 [[Fill]] in the following template to [[produce]] a procedure that evaluates a
[[polynomial]] [[using]] [[Horner]]'s [[rule]].
Assume that the coefficients of the
[[polynomial]] [[are]] arranged in a sequence, from a 0 through a n .

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p50 -->

## 2.2.3 · define (horner-eval x

> [!summary] Takeaway
> (define (horner-eval x coefficient-sequence) (accumulate (lambda (this-coeff higher-terms) <??>) 0 coefficient-sequence))

**Key:** (define (horner-eval x coefficient-sequence) (accumulate (lambda (this-coeff higher-terms) <??>) 0 coefficient-sequence)) The source illustrates define (horner-eval x.

<details><summary>Brief (verbatim)</summary>

- (define (horner-eval x coefficient-sequence) (accumulate (lambda (this-coeff higher-terms) <??>) 0 coefficient-sequence))

</details>

<details><summary>Full source</summary>

(define ([[horner]]-[[eval]] x [[coefficient-sequence]])

  ([[accumulate]] (lambda (this-coeff [[higher-terms]]) <??>)

              0

              [[coefficient-sequence]]))

</details>

```scheme
(define (horner-eval x coefficient-sequence)

  (accumulate (lambda (this-coeff higher-terms) <??>)

              0

              coefficient-sequence))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p51 -->

## 2.2.3 · For example, to

> [!summary] Takeaway
> For example, to compute 1 + 3 x + 5 x 3 + x 5 at x = 2 you would evaluate

**Key:** For example, to compute 1 + 3 x + 5 x 3 + x 5 at x = 2 you would evaluate The source illustrates for example, to.

<details><summary>Brief (verbatim)</summary>

- For example, to compute 1 + 3 x + 5 x 3 + x 5 at x = 2 you would evaluate

</details>

<details><summary>Full source</summary>

For example, to [[compute]] 1 + 3 x + 5 x 3 + x 5 at x = 2 [[you]] would [[evaluate]]

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p52 -->

## 2.2.3 · horner-eval 2 (list

> [!summary] Takeaway
> (horner-eval 2 (list 1 3 0 5 0 1))

**Key:** (horner-eval 2 (list 1 3 0 5 0 1)) The source illustrates horner-eval 2 (list.

<details><summary>Brief (verbatim)</summary>

- (horner-eval 2 (list 1 3 0 5 0 1))

</details>

<details><summary>Full source</summary>

([[horner]]-[[eval]] 2 ([[list]] 1 3 0 5 0 1))

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p53 -->

## 2.2.3 · Exercise 2.35

> [!summary] Takeaway
> Exercise 2.35.

**Key:** Exercise 2.35. Redefine count-leaves from section 2.2.2 as an accumulation:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.35.
- Redefine count-leaves from section 2.2.2 as an accumulation:

</details>

<details><summary>Full source</summary>

Exercise 2.35. [[Redefine]] [[count-leaves]] from [[section]] 2.2.2 as an
accumulation:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p54 -->

## 2.2.3 · define (count-leaves t

> [!summary] Takeaway
> (define (count-leaves t) (accumulate <??> <??> (map <??> <??>)))

**Key:** (define (count-leaves t) (accumulate <??> <??> (map <??> <??>))) The source illustrates define (count-leaves t.

<details><summary>Brief (verbatim)</summary>

- (define (count-leaves t) (accumulate <??> <??> (map <??> <??>)))

</details>

<details><summary>Full source</summary>

(define ([[count-leaves]] t)

  ([[accumulate]] <??> <??> ([[map]] <??> <??>)))

</details>

```scheme
(define (count-leaves t)

  (accumulate <??> <??> (map <??> <??>)))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p55 -->

## 2.2.3 · Exercise 2.36

> [!summary] Takeaway
> Exercise 2.36.

**Key:** Exercise 2.36. The procedure accumulate-n is similar to accumulate except that it takes as its third argument a sequence of sequences, which are all assumed to have the same number of elements.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.36.
- The procedure accumulate-n is similar to accumulate except that it takes as its third argument a sequence of sequences, which are all assumed to have the same number of elements.

</details>

<details><summary>Full source</summary>

Exercise 2.36. The procedure [[accumulate-n]] is similar to [[accumulate]] except
that it takes as [[its]] third [[argument]] a sequence of [[sequences]], which [[are]] all
assumed to have the same number of [[elements]].  It applies the
designated accumulation procedure to combine all the first [[elements]] of
the [[sequences]], all the second [[elements]] of the [[sequences]], [[and]] so on, [[and]]
returns a sequence of the results.  For instance, if s is a sequence
containing four [[sequences]], ((1 2 3) (4 5 6) (7 8 9) (10 11 12)), then the value of ([[accumulate-n]] + 0 s) should be the sequence (22 26 30) .  [[Fill]] in the missing expressions
in the following definition of [[accumulate-n]] :

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p56 -->

## 2.2.3 · define (accumulate-n op

> [!summary] Takeaway
> (define (accumulate-n op init seqs) (if (null? (car seqs)) nil (cons (accumulate op init <??>) (accumulate-n op init <??>))))

**Key:** (define (accumulate-n op init seqs) (if (null? (car seqs)) nil (cons (accumulate op init <??>) (accumulate-n op init <??>)))) The source illustrates define (accumulate-n op.

<details><summary>Brief (verbatim)</summary>

- (define (accumulate-n op init seqs) (if (null? (car seqs)) nil (cons (accumulate op init <??>) (accumulate-n op init <??>))))

</details>

<details><summary>Full source</summary>

(define ([[accumulate-n]] op init seqs)

  (if (null? (car seqs))

      nil

      ([[cons]] ([[accumulate]] op init <??>)

            ([[accumulate-n]] op init <??>))))

</details>

```scheme
(define (accumulate-n op init seqs)

  (if (null? (car seqs))

      nil

      (cons (accumulate op init <??>)

            (accumulate-n op init <??>))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p57 -->

## 2.2.3 · Exercise 2.37

> [!summary] Takeaway
> Exercise 2.37.

**Key:** Exercise 2.37. Suppose we represent vectors v = ( v i ) as sequences of numbers, and matrices m = ( m i j ) as sequences of vectors (the rows of the matrix).

<details><summary>Brief (verbatim)</summary>

- Exercise 2.37.
- Suppose we represent vectors v = ( v i ) as sequences of numbers, and matrices m = ( m i j ) as sequences of vectors (the rows of the matrix).

</details>

<details><summary>Full source</summary>

Exercise 2.37. [[Suppose]] we represent vectors v = ( v i ) as [[sequences]] of [[numbers]], [[and]]
matrices m = ( m i j ) as [[sequences]] of vectors (the rows of the matrix).
For example, the matrix

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p58 -->

## 2.2.3 · is represented as

> [!summary] Takeaway
> is represented as the sequence ((1 2 3 4) (4 5 6 6) (6 7 8 9)) .

**Key:** is represented as the sequence ((1 2 3 4) (4 5 6 6) (6 7 8 9)) . With this representation, we can use sequence operations to concisely express the basic matrix and vector operations.

<details><summary>Brief (verbatim)</summary>

- is represented as the sequence ((1 2 3 4) (4 5 6 6) (6 7 8 9)) .
- With this representation, we can use sequence operations to concisely express the basic matrix and vector operations.

</details>

<details><summary>Full source</summary>

is represented as the sequence ((1 2 3 4) (4 5 6 6) (6 7 8 9)) .
With this representation, we can [[use]] sequence operations to concisely
express the basic matrix [[and]] vector operations.  These operations
(which [[are]] described in [[any]] [[book]] on matrix algebra) [[are]] the following:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p59 -->

## 2.2.3 · dot-product v w

> [!summary] Takeaway
> (dot-product v w ) returns the sum ∑ i v i w i ;

**Key:** (dot-product v w ) returns the sum ∑ i v i w i ; The source illustrates dot-product v w.

<details><summary>Brief (verbatim)</summary>

- (dot-product v w ) returns the sum ∑ i v i w i ;

</details>

<details><summary>Full source</summary>

(dot-product v w ) returns the sum ∑ i v i w i ;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p60 -->

## 2.2.3 · matrix-*-vector m

> [!summary] Takeaway
> (matrix-*-vector m v ) returns the vector t , where t i = ∑ j m ij v j ;

**Key:** (matrix-*-vector m v ) returns the vector t , where t i = ∑ j m ij v j ; The source illustrates matrix-*-vector m.

<details><summary>Brief (verbatim)</summary>

- (matrix-*-vector m v ) returns the vector t , where t i = ∑ j m ij v j ;

</details>

<details><summary>Full source</summary>

(matrix-*-vector m v ) returns the vector t , where t i = ∑ j m ij v j ;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p61 -->

## 2.2.3 · matrix-*-vector m

> [!summary] Takeaway
> (matrix-*-vector m n ) returns the matrix p , where p ij = ∑ k m ik n kj ;

**Key:** (matrix-*-vector m n ) returns the matrix p , where p ij = ∑ k m ik n kj ; The source illustrates matrix-*-vector m.

<details><summary>Brief (verbatim)</summary>

- (matrix-*-vector m n ) returns the matrix p , where p ij = ∑ k m ik n kj ;

</details>

<details><summary>Full source</summary>

(matrix-*-vector m n ) returns the matrix p , where p ij = ∑ k m ik n kj ;

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p62 -->

## 2.2.3 · transpose m ) returns

> [!summary] Takeaway
> (transpose m ) returns the matrix n , where n ij = m ji .

**Key:** (transpose m ) returns the matrix n , where n ij = m ji . The source illustrates transpose m ) returns.

<details><summary>Brief (verbatim)</summary>

- (transpose m ) returns the matrix n , where n ij = m ji .

</details>

<details><summary>Full source</summary>

(transpose m ) returns the matrix n , where n ij = m ji .

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p63 -->

## 2.2.3 · We can define

> [!summary] Takeaway
> We can define the dot product as 17

**Key:** We can define the dot product as 17 The source illustrates we can define.

<details><summary>Brief (verbatim)</summary>

- We can define the dot product as 17

</details>

<details><summary>Full source</summary>

We can define the dot product as 17

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p64 -->

## 2.2.3 · define (dot-product v

> [!summary] Takeaway
> (define (dot-product v w) (accumulate + 0 (map * v w)))

**Key:** (define (dot-product v w) (accumulate + 0 (map * v w))) The source illustrates define (dot-product v.

<details><summary>Brief (verbatim)</summary>

- (define (dot-product v w) (accumulate + 0 (map * v w)))

</details>

<details><summary>Full source</summary>

(define (dot-product v w)

  ([[accumulate]] + 0 ([[map]] * v w)))

</details>

```scheme
(define (dot-product v w)

  (accumulate + 0 (map * v w)))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p65 -->

## 2.2.3 · Fill in the

> [!summary] Takeaway
> Fill in the missing expressions in the following procedures for computing the other matrix operations.

**Key:** Fill in the missing expressions in the following procedures for computing the other matrix operations. (The procedure accumulate-n is defined in exercise 2.36 .)

<details><summary>Brief (verbatim)</summary>

- Fill in the missing expressions in the following procedures for computing the other matrix operations.
- (The procedure accumulate-n is defined in exercise 2.36 .)

</details>

<details><summary>Full source</summary>

[[Fill]] in the missing expressions in the following [[procedures]] for
[[computing]] the other matrix operations.  (The procedure [[accumulate-n]] is
defined in exercise 2.36 .)

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p66 -->

## 2.2.3 · define (matrix-*-vector

> [!summary] Takeaway
> (define (matrix-*-vector m v) (map <??> m)) (define (transpose mat) (accumulate-n <??> <??> mat)) (define (matrix-*-matrix m n) (let ((cols (transpose n))) (map <??> m)))

**Key:** (define (matrix-*-vector m v) (map <??> m)) (define (transpose mat) (accumulate-n <??> <??> mat)) (define (matrix-*-matrix m n) (let ((cols (transpose n))) (map <??> m))) The source illustrates define (matrix-*-vector.

<details><summary>Brief (verbatim)</summary>

- (define (matrix-*-vector m v) (map <??> m)) (define (transpose mat) (accumulate-n <??> <??> mat)) (define (matrix-*-matrix m n) (let ((cols (transpose n))) (map <??> m)))

</details>

<details><summary>Full source</summary>

(define (matrix-*-vector m v)

  ([[map]] <??> m))
(define (transpose mat)

  ([[accumulate-n]] <??> <??> mat))
(define (matrix-*-matrix m n)

  ([[let]] ((cols (transpose n)))

    ([[map]] <??> m)))

</details>

```scheme
(define (matrix-*-vector m v)

  (map <??> m))
(define (transpose mat)

  (accumulate-n <??> <??> mat))
(define (matrix-*-matrix m n)

  (let ((cols (transpose n)))

    (map <??> m)))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p67 -->

## 2.2.3 · Exercise 2.38

> [!summary] Takeaway
> Exercise 2.38.

**Key:** Exercise 2.38. The accumulate procedure is also known as fold-right , because it combines the first element of the sequence with the result of combining all the elements to the right.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.38.
- The accumulate procedure is also known as fold-right , because it combines the first element of the sequence with the result of combining all the elements to the right.

</details>

<details><summary>Full source</summary>

Exercise 2.38. The [[accumulate]] procedure is also known as [[fold-right]] ,
because it combines the first element of the sequence with the result
of [[combining]] all the [[elements]] to the right.  There is also a [[fold-left]] , which is
similar to [[fold-right]] , except
that it combines [[elements]] working in the opposite direction:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p68 -->

## 2.2.3 · define (fold-left op

> [!summary] Takeaway
> (define (fold-left op initial sequence) (define (iter result rest) (if (null? rest) result (iter (op result (car rest)) (cdr rest)))) (iter initial sequence))

**Key:** (define (fold-left op initial sequence) (define (iter result rest) (if (null? rest) result (iter (op result (car rest)) (cdr rest)))) (iter initial sequence)) The source illustrates define (fold-left op.

<details><summary>Brief (verbatim)</summary>

- (define (fold-left op initial sequence) (define (iter result rest) (if (null? rest) result (iter (op result (car rest)) (cdr rest)))) (iter initial sequence))

</details>

<details><summary>Full source</summary>

(define ([[fold-left]] op initial sequence)

  (define (iter result rest)

    (if (null? rest)

        result

        (iter (op result (car rest))

              (cdr rest))))

  (iter initial sequence))

</details>

```scheme
(define (fold-left op initial sequence)

  (define (iter result rest)

    (if (null? rest)

        result

        (iter (op result (car rest))

              (cdr rest))))

  (iter initial sequence))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p69 -->

## 2.2.3 · What are the

> [!summary] Takeaway
> What are the values of

**Key:** What are the values of The source illustrates what are the.

<details><summary>Brief (verbatim)</summary>

- What are the values of

</details>

<details><summary>Full source</summary>

What [[are]] the values of

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p70 -->

## 2.2.3 · fold-right / 1 (list

> [!summary] Takeaway
> (fold-right / 1 (list 1 2 3)) (fold-left / 1 (list 1 2 3)) (fold-right list nil (list 1 2 3)) (fold-left list nil (list 1 2 3))

**Key:** (fold-right / 1 (list 1 2 3)) (fold-left / 1 (list 1 2 3)) (fold-right list nil (list 1 2 3)) (fold-left list nil (list 1 2 3)) The source illustrates fold-right / 1 (list.

<details><summary>Brief (verbatim)</summary>

- (fold-right / 1 (list 1 2 3)) (fold-left / 1 (list 1 2 3)) (fold-right list nil (list 1 2 3)) (fold-left list nil (list 1 2 3))

</details>

<details><summary>Full source</summary>

([[fold-right]] / 1 ([[list]] 1 2 3))

([[fold-left]] / 1 ([[list]] 1 2 3))

([[fold-right]] [[list]] nil ([[list]] 1 2 3))

([[fold-left]] [[list]] nil ([[list]] 1 2 3))

</details>

```scheme
(fold-right / 1 (list 1 2 3))

(fold-left / 1 (list 1 2 3))

(fold-right list nil (list 1 2 3))

(fold-left list nil (list 1 2 3))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p71 -->

## 2.2.3 · Give a property

> [!summary] Takeaway
> Give a property that op should satisfy to guarantee that fold-right and fold-left will produce the same values for any sequence.

**Key:** Give a property that op should satisfy to guarantee that fold-right and fold-left will produce the same values for any sequence. The source illustrates give a property.

<details><summary>Brief (verbatim)</summary>

- Give a property that op should satisfy to guarantee that fold-right and fold-left will produce the same values for any sequence.

</details>

<details><summary>Full source</summary>

[[Give]] a property that op should satisfy to guarantee that [[fold-right]] [[and]] [[fold-left]] will [[produce]] the same values for [[any]]
sequence.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p72 -->

## 2.2.3 · Exercise 2.39

> [!summary] Takeaway
> Exercise 2.39.

**Key:** Exercise 2.39. Complete the following definitions of reverse (exercise 2.18 ) in terms of fold-right and fold-left from exercise 2.38 :

<details><summary>Brief (verbatim)</summary>

- Exercise 2.39.
- Complete the following definitions of reverse (exercise 2.18 ) in terms of fold-right and fold-left from exercise 2.38 :

</details>

<details><summary>Full source</summary>

Exercise 2.39. [[Complete]] the following [[definitions]] of reverse (exercise 2.18 ) in [[terms]] of [[fold-right]] [[and]] [[fold-left]] from exercise 2.38 :

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p73 -->

## 2.2.3 · define (reverse sequence

> [!summary] Takeaway
> (define (reverse sequence) (fold-right (lambda (x y) <??>) nil sequence)) (define (reverse sequence) (fold-left (lambda (x y) <??>) nil sequence))

**Key:** (define (reverse sequence) (fold-right (lambda (x y) <??>) nil sequence)) (define (reverse sequence) (fold-left (lambda (x y) <??>) nil sequence)) The source illustrates define (reverse sequence.

<details><summary>Brief (verbatim)</summary>

- (define (reverse sequence) (fold-right (lambda (x y) <??>) nil sequence)) (define (reverse sequence) (fold-left (lambda (x y) <??>) nil sequence))

</details>

<details><summary>Full source</summary>

(define (reverse sequence)

  ([[fold-right]] (lambda (x y) <??>) nil sequence))

(define (reverse sequence)

  ([[fold-left]] (lambda (x y) <??>) nil sequence))

</details>

```scheme
(define (reverse sequence)

  (fold-right (lambda (x y) <??>) nil sequence))

(define (reverse sequence)

  (fold-left (lambda (x y) <??>) nil sequence))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p74 -->

## 2.2.3 · We can extend

> [!summary] Takeaway
> We can extend the sequence paradigm to include many computations that are commonly expressed using nested loops.

**Key:** We can extend the sequence paradigm to include many computations that are commonly expressed using nested loops. 18 Consider this problem: Given a positive integer n , find all ordered pairs of distinct positive integers i and j , where 1 < j < i < n , such that i + j is prime.

<details><summary>Brief (verbatim)</summary>

- We can extend the sequence paradigm to include many computations that are commonly expressed using nested loops.
- 18 Consider this problem: Given a positive integer n , find all ordered pairs of distinct positive integers i and j , where 1 < j < i < n , such that i + j is prime.

</details>

<details><summary>Full source</summary>

We can [[extend]] the sequence paradigm to include many
computations that [[are]] commonly expressed [[using]] nested loops. 18 Consider
this problem: [[Given]] a positive integer n , [[find]] all [[ordered]] [[pairs]] of
distinct positive integers i [[and]] j , where 1 < j < i < n , such
that i + j is prime.  For example, if n is 6, then the [[pairs]] [[are]]
the following:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p75 -->

## 2.2.3 · A natural way

> [!summary] Takeaway
> A natural way to organize this computation is to generate the sequence of all ordered pairs of positive integers less than or equal to n , filter to select those pairs whose sum is prime, and then, for each pair ( i , j ) that passes through the filter, produce the triple ( i , j , i + j ).

**Key:** A natural way to organize this computation is to generate the sequence of all ordered pairs of positive integers less than or equal to n , filter to select those pairs whose sum is prime, and then, for each pair ( i , j ) that passes through the filter, produce the triple ( i , j , i + j ). The source illustrates a natural way.

<details><summary>Brief (verbatim)</summary>

- A natural way to organize this computation is to generate the sequence of all ordered pairs of positive integers less than or equal to n , filter to select those pairs whose sum is prime, and then, for each pair ( i , j ) that passes through the filter, produce the triple ( i , j , i + j ).

</details>

<details><summary>Full source</summary>

A natural way to organize this [[computation]] is to generate the sequence
of all [[ordered]] [[pairs]] of positive integers less than or equal to n ,
filter to select those [[pairs]] whose sum is prime, [[and]]
then, for each pair ( i , j ) that passes through the filter, [[produce]] the triple
( i , j , i + j ).

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p76 -->

## 2.2.3 · Here is a

> [!summary] Takeaway
> Here is a way to generate the sequence of pairs: For each integer i < n , enumerate the integers j < i , and for each such i and j generate the pair ( i , j ).

**Key:** Here is a way to generate the sequence of pairs: For each integer i < n , enumerate the integers j < i , and for each such i and j generate the pair ( i , j ). In terms of sequence operations, we map along the sequence (enumerate-interval 1 n) .

<details><summary>Brief (verbatim)</summary>

- Here is a way to generate the sequence of pairs: For each integer i < n , enumerate the integers j < i , and for each such i and j generate the pair ( i , j ).
- In terms of sequence operations, we map along the sequence (enumerate-interval 1 n) .

</details>

<details><summary>Full source</summary>

[[Here]] is a way to generate the sequence of [[pairs]]: For each integer i < n , enumerate the integers j < i , [[and]] for each such i [[and]] j generate the pair ( i , j ).  In [[terms]] of sequence operations, we [[map]]
along the sequence ([[enumerate-interval]] 1 n) .  For each i in
this sequence, we [[map]] along the sequence ([[enumerate-interval]] 1 (-
i 1)) .  For each j in this latter sequence, we generate the pair ([[list]] i j) .  This gives us a sequence of [[pairs]] for each i .
[[Combining]] all the [[sequences]] for all the i (by accumulating with append ) produces the required sequence of [[pairs]]: 19

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p77 -->

## 2.2.3 · accumulate append nil

> [!summary] Takeaway
> (accumulate append nil (map (lambda (i) (map (lambda (j) (list i j)) (enumerate-interval 1 (- i 1)))) (enumerate-interval 1 n)))

**Key:** (accumulate append nil (map (lambda (i) (map (lambda (j) (list i j)) (enumerate-interval 1 (- i 1)))) (enumerate-interval 1 n))) The source illustrates accumulate append nil.

<details><summary>Brief (verbatim)</summary>

- (accumulate append nil (map (lambda (i) (map (lambda (j) (list i j)) (enumerate-interval 1 (- i 1)))) (enumerate-interval 1 n)))

</details>

<details><summary>Full source</summary>

([[accumulate]] append

            nil

            ([[map]] (lambda (i)

                   ([[map]] (lambda (j) ([[list]] i j))

                        ([[enumerate-interval]] 1 (- i 1))))

                 ([[enumerate-interval]] 1 n)))

</details>

```scheme
(accumulate append

            nil

            (map (lambda (i)

                   (map (lambda (j) (list i j))

                        (enumerate-interval 1 (- i 1))))

                 (enumerate-interval 1 n)))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p78 -->

## 2.2.3 · The combination of

> [!summary] Takeaway
> The combination of mapping and accumulating with append is so common in this sort of program that we will isolate it as a separate procedure:

**Key:** The combination of mapping and accumulating with append is so common in this sort of program that we will isolate it as a separate procedure: The source illustrates the combination of.

<details><summary>Brief (verbatim)</summary>

- The combination of mapping and accumulating with append is so common in this sort of program that we will isolate it as a separate procedure:

</details>

<details><summary>Full source</summary>

The combination of mapping [[and]] accumulating with append is so common in this
sort of program that we will isolate it as a separate procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p79 -->

## 2.2.3 · define (flatmap proc

> [!summary] Takeaway
> (define (flatmap proc seq) (accumulate append nil (map proc seq)))

**Key:** (define (flatmap proc seq) (accumulate append nil (map proc seq))) The source illustrates define (flatmap proc.

<details><summary>Brief (verbatim)</summary>

- (define (flatmap proc seq) (accumulate append nil (map proc seq)))

</details>

<details><summary>Full source</summary>

(define (flatmap proc seq)

  ([[accumulate]] append nil ([[map]] proc seq)))

</details>

```scheme
(define (flatmap proc seq)

  (accumulate append nil (map proc seq)))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p80 -->

## 2.2.3 · Now filter this

> [!summary] Takeaway
> Now filter this sequence of pairs to find those whose sum is prime.

**Key:** Now filter this sequence of pairs to find those whose sum is prime. The filter predicate is called for each element of the sequence; its argument is a pair and it must extract the integers from the pair.

<details><summary>Brief (verbatim)</summary>

- Now filter this sequence of pairs to find those whose sum is prime.
- The filter predicate is called for each element of the sequence; its argument is a pair and it must extract the integers from the pair.

</details>

<details><summary>Full source</summary>

Now filter this sequence of [[pairs]] to [[find]] those whose sum is prime. The
filter predicate is called for each element of the sequence; [[its]]
[[argument]] is a pair [[and]] it must extract the integers from the pair.
Thus, the predicate to [[apply]] to each element in the sequence is

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p81 -->

## 2.2.3 · define (prime-sum? pair

> [!summary] Takeaway
> (define (prime-sum? pair) (prime? (+ (car pair) (cadr pair))))

**Key:** (define (prime-sum? pair) (prime? (+ (car pair) (cadr pair)))) The source illustrates define (prime-sum? pair.

<details><summary>Brief (verbatim)</summary>

- (define (prime-sum? pair) (prime? (+ (car pair) (cadr pair))))

</details>

<details><summary>Full source</summary>

(define (prime-sum? pair)

  (prime? (+ (car pair) (cadr pair))))

</details>

```scheme
(define (prime-sum? pair)

  (prime? (+ (car pair) (cadr pair))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p82 -->

## 2.2.3 · Finally, generate the

> [!summary] Takeaway
> Finally, generate the sequence of results by mapping over the filtered pairs using the following procedure, which constructs a triple consisting of the two elements of the pair along with their sum:

**Key:** Finally, generate the sequence of results by mapping over the filtered pairs using the following procedure, which constructs a triple consisting of the two elements of the pair along with their sum: The source illustrates finally, generate the.

<details><summary>Brief (verbatim)</summary>

- Finally, generate the sequence of results by mapping over the filtered pairs using the following procedure, which constructs a triple consisting of the two elements of the pair along with their sum:

</details>

<details><summary>Full source</summary>

Finally, generate the sequence of results by mapping over the filtered
[[pairs]] [[using]] the following procedure, which constructs a triple
consisting of the [[two]] [[elements]] of the pair along with [[their]] sum:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p83 -->

## 2.2.3 · define (make-pair-sum pair

> [!summary] Takeaway
> (define (make-pair-sum pair) (list (car pair) (cadr pair) (+ (car pair) (cadr pair))))

**Key:** (define (make-pair-sum pair) (list (car pair) (cadr pair) (+ (car pair) (cadr pair)))) The source illustrates define (make-pair-sum pair.

<details><summary>Brief (verbatim)</summary>

- (define (make-pair-sum pair) (list (car pair) (cadr pair) (+ (car pair) (cadr pair))))

</details>

<details><summary>Full source</summary>

(define ([[make-pair-sum]] pair)

  ([[list]] (car pair) (cadr pair) (+ (car pair) (cadr pair))))

</details>

```scheme
(define (make-pair-sum pair)

  (list (car pair) (cadr pair) (+ (car pair) (cadr pair))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p84 -->

## 2.2.3 · Combining all these

> [!summary] Takeaway
> Combining all these steps yields the complete procedure:

**Key:** Combining all these steps yields the complete procedure: The source illustrates combining all these.

<details><summary>Brief (verbatim)</summary>

- Combining all these steps yields the complete procedure:

</details>

<details><summary>Full source</summary>

[[Combining]] all these steps yields the [[complete]] procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p85 -->

## 2.2.3 · define (prime-sum-pairs n

> [!summary] Takeaway
> (define (prime-sum-pairs n) (map make-pair-sum (filter prime-sum? (flatmap (lambda (i) (map (lambda (j) (list i j)) (enumerate-interval 1 (- i 1)))) (enumerate-interval 1 n)))))

**Key:** (define (prime-sum-pairs n) (map make-pair-sum (filter prime-sum? (flatmap (lambda (i) (map (lambda (j) (list i j)) (enumerate-interval 1 (- i 1)))) (enumerate-interval 1 n))))) The source illustrates define (prime-sum-pairs n.

<details><summary>Brief (verbatim)</summary>

- (define (prime-sum-pairs n) (map make-pair-sum (filter prime-sum? (flatmap (lambda (i) (map (lambda (j) (list i j)) (enumerate-interval 1 (- i 1)))) (enumerate-interval 1 n)))))

</details>

<details><summary>Full source</summary>

(define ([[prime-sum-pairs]] n)

  ([[map]] [[make-pair-sum]]

       (filter prime-sum?

               (flatmap

                (lambda (i)

                  ([[map]] (lambda (j) ([[list]] i j))

                       ([[enumerate-interval]] 1 (- i 1))))

                ([[enumerate-interval]] 1 n)))))

</details>

```scheme
(define (prime-sum-pairs n)

  (map make-pair-sum

       (filter prime-sum?

               (flatmap

                (lambda (i)

                  (map (lambda (j) (list i j))

                       (enumerate-interval 1 (- i 1))))

                (enumerate-interval 1 n)))))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p86 -->

## 2.2.3 · Nested mappings are

> [!summary] Takeaway
> Nested mappings are also useful for sequences other than those that enumerate intervals.

**Key:** Nested mappings are also useful for sequences other than those that enumerate intervals. Suppose we wish to generate all the permutations of a set S ; that is, all the ways of ordering the items in the set.

<details><summary>Brief (verbatim)</summary>

- Nested mappings are also useful for sequences other than those that enumerate intervals.
- Suppose we wish to generate all the permutations of a set S ; that is, all the ways of ordering the items in the set.

</details>

<details><summary>Full source</summary>

Nested mappings [[are]] also useful for [[sequences]] other than those that
enumerate intervals.  [[Suppose]] we wish to generate all the permutations
of a set S ; that is, all the ways of ordering the items in
the set.  For instance, the permutations of {1,2,3} [[are]]
{1,2,3}, { 1,3,2}, {2,1,3}, { 2,3,1}, { 3,1,2}, [[and]]
{ 3,2,1}.  [[Here]] is a plan for generating the permutations of S :
For each item x in S , recursively generate the sequence of
permutations of S - x , 20 [[and]] adjoin x to the [[front]] of each [[one]].  This yields, for each x in S , the sequence
of permutations of S that [[begin]] with x .  [[Combining]] these
[[sequences]] for all x gives all the permutations of S : 21

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p87 -->

## 2.2.3 · define (permutations s

> [!summary] Takeaway
> (define (permutations s) (if (null? s) ; empty set? (list nil) ; sequence containing empty set (flatmap (lambda (x) (map (lambda (p) (cons x p)) (permutations (remove x s)))) s)))

**Key:** (define (permutations s) (if (null? s) ; empty set? (list nil) ; sequence containing empty set (flatmap (lambda (x) (map (lambda (p) (cons x p)) (permutations (remove x s)))) s))) The source illustrates define (permutations s.

<details><summary>Brief (verbatim)</summary>

- (define (permutations s) (if (null? s) ; empty set? (list nil) ; sequence containing empty set (flatmap (lambda (x) (map (lambda (p) (cons x p)) (permutations (remove x s)))) s)))

</details>

<details><summary>Full source</summary>

(define (permutations s)

  (if (null? s)                    ; [[empty]] set?

      ([[list]] nil)                   ; sequence containing [[empty]] set

      (flatmap (lambda (x)

                 ([[map]] (lambda (p) ([[cons]] x p))

                      (permutations (remove x s))))

               s)))

</details>

```scheme
(define (permutations s)

  (if (null? s)                    ; empty set?

      (list nil)                   ; sequence containing empty set

      (flatmap (lambda (x)

                 (map (lambda (p) (cons x p))

                      (permutations (remove x s))))

               s)))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p88 -->

## 2.2.3 · Notice how this

> [!summary] Takeaway
> Notice how this strategy reduces the problem of generating permutations of S to the problem of generating the permutations of sets with fewer elements than S .

**Key:** Notice how this strategy reduces the problem of generating permutations of S to the problem of generating the permutations of sets with fewer elements than S . In the terminal case, we work our way down to the empty list, which represents a set of no elements.

<details><summary>Brief (verbatim)</summary>

- Notice how this strategy reduces the problem of generating permutations of S to the problem of generating the permutations of sets with fewer elements than S .
- In the terminal case, we work our way down to the empty list, which represents a set of no elements.

</details>

<details><summary>Full source</summary>

Notice [[how]] this strategy reduces the problem of generating
permutations of S to the problem of generating the permutations of
sets with fewer [[elements]] than S .  In the terminal case, we work [[our]]
way down to the [[empty]] [[list]], which represents a set of no [[elements]].
For this, we generate ([[list]] nil) , which is a sequence with [[one]]
item, [[namely]] the set with no [[elements]].  The remove procedure
used in permutations returns all the items in a [[given]] sequence
except for a [[given]] item.  This can be expressed as a simple filter:

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p89 -->

## 2.2.3 · define (remove item

> [!summary] Takeaway
> (define (remove item sequence) (filter (lambda (x) (not (= x item))) sequence))

**Key:** (define (remove item sequence) (filter (lambda (x) (not (= x item))) sequence)) The source illustrates define (remove item.

<details><summary>Brief (verbatim)</summary>

- (define (remove item sequence) (filter (lambda (x) (not (= x item))) sequence))

</details>

<details><summary>Full source</summary>

(define (remove item sequence)

  (filter (lambda (x) (not (= x item)))

          sequence))

</details>

```scheme
(define (remove item sequence)

  (filter (lambda (x) (not (= x item)))

          sequence))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p90 -->

## 2.2.3 · Exercise 2.40

> [!summary] Takeaway
> Exercise 2.40.

**Key:** Exercise 2.40. Define a procedure unique-pairs that, given an integer n , generates the sequence of pairs ( i , j ) with 1 < j < i < n .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.40.
- Define a procedure unique-pairs that, given an integer n , generates the sequence of pairs ( i , j ) with 1 < j < i < n .

</details>

<details><summary>Full source</summary>

Exercise 2.40. Define a procedure [[unique-pairs]] that, [[given]] an integer n ,
generates the sequence of [[pairs]] ( i , j ) with 1 < j < i < n .  [[Use]] [[unique-pairs]] to simplify the definition of [[prime-sum-pairs]] [[given]] above.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p91 -->

## 2.2.3 · Exercise 2.41

> [!summary] Takeaway
> Exercise 2.41.

**Key:** Exercise 2.41. Write a procedure to find all ordered triples of distinct positive integers i , j , and k less than or equal to a given integer n that sum to a given integer s .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.41.
- Write a procedure to find all ordered triples of distinct positive integers i , j , and k less than or equal to a given integer n that sum to a given integer s .

</details>

<details><summary>Full source</summary>

Exercise 2.41. [[Write]] a procedure to [[find]] all [[ordered]]
triples of distinct positive integers i , j , [[and]] k less than or
equal to a [[given]] integer n that sum to a [[given]] integer s .

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p92 -->

## 2.2.3 · Exercise 2.42

> [!summary] Takeaway
> Exercise 2.42.

**Key:** Exercise 2.42. The source illustrates exercise 2.42.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.42.

</details>

<details><summary>Full source</summary>

Exercise 2.42.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p93 -->

## 2.2.3 · The “eight-queens puzzle

> [!summary] Takeaway
> The “eight-queens puzzle” asks how to place eight queens on a chessboard so that no queen is in check from any other (i.e., no two queens are in the same row, column, or diagonal).

**Key:** The “eight-queens puzzle” asks how to place eight queens on a chessboard so that no queen is in check from any other (i.e., no two queens are in the same row, column, or diagonal). One possible solution is shown in figure 2.8 .

<details><summary>Brief (verbatim)</summary>

- The “eight-queens puzzle” asks how to place eight queens on a chessboard so that no queen is in check from any other (i.e., no two queens are in the same row, column, or diagonal).
- One possible solution is shown in figure 2.8 .

</details>

<details><summary>Full source</summary>

The “[[eight-queens]] puzzle” asks [[how]] to place eight [[queens]] on a
chessboard so that no queen is in [[check]] from [[any]] other (i.e., no [[two]]
[[queens]] [[are]] in the same row, column, or diagonal).  [[One]] possible
solution is shown in [[figure]] 2.8 .  [[One]] way to solve the
puzzle is to work across the board, placing a queen in each column.
[[Once]] we have placed k - 1 [[queens]], we must place the k th queen in a
position where it [[does]] not [[check]] [[any]] of the [[queens]] [[already]] on the
board.  We can [[formulate]] this approach recursively: Assume that we
have [[already]] generated the sequence of all possible ways to place k - 1 [[queens]] in the first k - 1 columns of the board.  For each of
these ways, generate an extended set of positions by placing a queen
in each row of the k th column.  Now filter these, keeping only
the positions for which the queen in the k th column is safe with
respect to the other [[queens]].  This produces the sequence of all ways
to place k [[queens]] in the first k columns.  By [[continuing]] this
process, we will [[produce]] not only [[one]] solution, [[but]] all solutions to
the puzzle.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p94 -->

## 2.2.3 · We implement this

> [!summary] Takeaway
> We implement this solution as a procedure queens , which returns a sequence of all solutions to the problem of placing n queens on an n × n chessboard.

**Key:** We implement this solution as a procedure queens , which returns a sequence of all solutions to the problem of placing n queens on an n × n chessboard. Queens has an internal procedure queen-cols that returns the sequence of all ways to place queens in the first k columns of the board.

<details><summary>Brief (verbatim)</summary>

- We implement this solution as a procedure queens , which returns a sequence of all solutions to the problem of placing n queens on an n × n chessboard.
- Queens has an internal procedure queen-cols that returns the sequence of all ways to place queens in the first k columns of the board.

</details>

<details><summary>Full source</summary>

We [[implement]] this solution as a procedure [[queens]] , which returns
a sequence of all solutions to the problem of placing n [[queens]] on an n × n chessboard. [[Queens]] has an internal procedure [[queen-cols]] that returns the sequence of all ways to place [[queens]] in
the first k columns of the board.

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p95 -->

## 2.2.3 · define (queens board-size

> [!summary] Takeaway
> (define (queens board-size) (define (queen-cols k) (if (= k 0) (list empty-board) (filter (lambda (positions) (safe? k positions)) (flatmap (lambda (rest-of-queens) (map (lambda (new-row) (adjoin-position new-row k rest-of-queens)) (enumerate-interval 1 board-size))) (queen-cols (- k 1)))))) (queen-cols board-size))

**Key:** (define (queens board-size) (define (queen-cols k) (if (= k 0) (list empty-board) (filter (lambda (positions) (safe? k positions)) (flatmap (lambda (rest-of-queens) (map (lambda (new-row) (adjoin-position new-row k rest-of-queens)) (enumerate-interval 1 board-size))) (queen-cols (- k 1)))))) (queen-cols board-size)) The source illustrates define (queens board-size.

<details><summary>Brief (verbatim)</summary>

- (define (queens board-size) (define (queen-cols k) (if (= k 0) (list empty-board) (filter (lambda (positions) (safe? k positions)) (flatmap (lambda (rest-of-queens) (map (lambda (new-row) (adjoin-position new-row k rest-of-queens)) (enumerate-interval 1 board-size))) (queen-cols (- k 1)))))) (queen-cols board-size))

</details>

<details><summary>Full source</summary>

(define ([[queens]] [[board-size]])

  (define ([[queen-cols]] k)

    (if (= k 0)

        ([[list]] [[empty]]-board)

        (filter

         (lambda (positions) (safe? k positions))

         (flatmap

          (lambda (rest-of-[[queens]])

            ([[map]] (lambda (new-row)

                   ([[adjoin-position]] new-row k rest-of-[[queens]]))

                 ([[enumerate-interval]] 1 [[board-size]])))

          ([[queen-cols]] (- k 1))))))

  ([[queen-cols]] [[board-size]]))

</details>

```scheme
(define (queens board-size)

  (define (queen-cols k)

    (if (= k 0)

        (list empty-board)

        (filter

         (lambda (positions) (safe? k positions))

         (flatmap

          (lambda (rest-of-queens)

            (map (lambda (new-row)

                   (adjoin-position new-row k rest-of-queens))

                 (enumerate-interval 1 board-size)))

          (queen-cols (- k 1))))))

  (queen-cols board-size))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p96 -->

## 2.2.3 · In this procedure

> [!summary] Takeaway
> In this procedure rest-of-queens is a way to place k - 1 queens in the first k - 1 columns, and new-row is a proposed row in which to place the queen for the k th column.

**Key:** In this procedure rest-of-queens is a way to place k - 1 queens in the first k - 1 columns, and new-row is a proposed row in which to place the queen for the k th column. Complete the program by implementing the representation for sets of board positions, including the procedure adjoin-position , which adjoins a new row-column position to a set of positions, and empty-board , which represents an empty set of positions.

<details><summary>Brief (verbatim)</summary>

- In this procedure rest-of-queens is a way to place k - 1 queens in the first k - 1 columns, and new-row is a proposed row in which to place the queen for the k th column.
- Complete the program by implementing the representation for sets of board positions, including the procedure adjoin-position , which adjoins a new row-column position to a set of positions, and empty-board , which represents an empty set of positions.

</details>

<details><summary>Full source</summary>

In this procedure rest-of-[[queens]] is a way to place k - 1 [[queens]]
in the first k - 1 columns, [[and]] new-row is a proposed row in
which to place the queen for the k th column.  [[Complete]] the program
by [[implementing]] the representation for sets of board positions,
including the procedure [[adjoin-position]] , which adjoins a new row-column
position to a set of positions, [[and]] [[empty]]-board , which
represents an [[empty]] set of positions.  [[You]] must also [[write]] the
procedure safe? , which determines for a set of positions,
whether the queen in the k th column is safe with respect to the
others.  ([[Note]] that we need only [[check]] whether the new queen is
safe – the other [[queens]] [[are]] [[already]] guaranteed safe with respect to
each other.)

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p97 -->

## 2.2.3 · Exercise 2.43

> [!summary] Takeaway
> Exercise 2.43.

**Key:** Exercise 2.43. Louis Reasoner is having a terrible time doing exercise 2.42 .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.43.
- Louis Reasoner is having a terrible time doing exercise 2.42 .

</details>

<details><summary>Full source</summary>

Exercise 2.43. [[Louis Reasoner]] is [[having]] a terrible time doing exercise 2.42 .  [[His]] [[queens]] procedure seems to work, [[but]] it runs extremely slowly.
([[Louis]] never [[does]] manage to wait long enough for it to solve [[even]] the
6× 6 case.)  When [[Louis]] asks [[Eva Lu Ator]] for [[help]], she points
out that he has interchanged the order of the nested mappings in the flatmap , writing it as

</details>

<!-- uri: book://sicp/ch2/sec2.2.3/p98 -->

## 2.2.3 · flatmap (lambda (new-row

> [!summary] Takeaway
> (flatmap (lambda (new-row) (map (lambda (rest-of-queens) (adjoin-position new-row k rest-of-queens)) (queen-cols (- k 1)))) (enumerate-interval 1 board-size))

**Key:** (flatmap (lambda (new-row) (map (lambda (rest-of-queens) (adjoin-position new-row k rest-of-queens)) (queen-cols (- k 1)))) (enumerate-interval 1 board-size)) The source illustrates flatmap (lambda (new-row.

<details><summary>Brief (verbatim)</summary>

- (flatmap (lambda (new-row) (map (lambda (rest-of-queens) (adjoin-position new-row k rest-of-queens)) (queen-cols (- k 1)))) (enumerate-interval 1 board-size))

</details>

<details><summary>Full source</summary>

(flatmap

 (lambda (new-row)

   ([[map]] (lambda (rest-of-[[queens]])

          ([[adjoin-position]] new-row k rest-of-[[queens]]))

        ([[queen-cols]] (- k 1))))

 ([[enumerate-interval]] 1 [[board-size]]))

</details>

```scheme
(flatmap

 (lambda (new-row)

   (map (lambda (rest-of-queens)

          (adjoin-position new-row k rest-of-queens))

        (queen-cols (- k 1))))

 (enumerate-interval 1 board-size))
```

<!-- uri: book://sicp/ch2/sec2.2.3/p99 -->

## 2.2.3 · Explain why this

> [!summary] Takeaway
> Explain why this interchange makes the program run slowly.

**Key:** Explain why this interchange makes the program run slowly. Estimate how long it will take Louis's program to solve the eight-queens puzzle, assuming that the program in exercise 2.42 solves the puzzle in time T .

<details><summary>Brief (verbatim)</summary>

- Explain why this interchange makes the program run slowly.
- Estimate how long it will take Louis's program to solve the eight-queens puzzle, assuming that the program in exercise 2.42 solves the puzzle in time T .

</details>

<details><summary>Full source</summary>

[[Explain]] [[why]] this interchange makes the program [[run]] slowly.  [[Estimate]]
[[how]] long it will take [[Louis]]'s program to solve the [[eight-queens]]
puzzle, assuming that the program in exercise 2.42 solves
the puzzle in time T .

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p1 -->

## 2.2.4 · This section presents

> [!summary] Takeaway
> This section presents a simple language for drawing pictures that illustrates the power of data abstraction and closure, and also exploits higher-order procedures in an essential way.

**Key:** This section presents a simple language for drawing pictures that illustrates the power of data abstraction and closure, and also exploits higher-order procedures in an essential way. The language is designed to make it easy to experiment with patterns such as the ones in figure 2.9 , which are composed of repeated elements that are shifted and scaled.

<details><summary>Brief (verbatim)</summary>

- This section presents a simple language for drawing pictures that illustrates the power of data abstraction and closure, and also exploits higher-order procedures in an essential way.
- The language is designed to make it easy to experiment with patterns such as the ones in figure 2.9 , which are composed of repeated elements that are shifted and scaled.

</details>

<details><summary>Full source</summary>

This [[section]] presents a simple language for drawing
pictures that illustrates the
power of [[data]] abstraction [[and]] closure,
[[and]] also exploits [[higher-order]] [[procedures]] in
an essential way.  The language
is designed to [[make]] it easy to experiment with patterns
such as the ones in [[figure]] 2.9 , which [[are]]
composed of repeated [[elements]] that [[are]] shifted [[and]] scaled. 22 In this language,
the [[data]] [[objects]] being combined
[[are]] represented as [[procedures]] [[rather]] than as [[list]] structure.
[[Just]] as [[cons]] , which satisfies the closure property,
allowed us to easily [[build]] arbitrarily complicated
[[list]] structure, the operations in this language, which also
satisfy the closure property, allow us to easily [[build]]
arbitrarily complicated patterns.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p2 -->

## 2.2.4 · When we began

> [!summary] Takeaway
> When we began our study of programming in section 1.1 , we emphasized the importance of describing a language by focusing on the language's primitives, its means of combination, and its means of abstraction.

**Key:** When we began our study of programming in section 1.1 , we emphasized the importance of describing a language by focusing on the language's primitives, its means of combination, and its means of abstraction. We'll follow that framework here.

<details><summary>Brief (verbatim)</summary>

- When we began our study of programming in section 1.1 , we emphasized the importance of describing a language by focusing on the language's primitives, its means of combination, and its means of abstraction.
- We'll follow that framework here.

</details>

<details><summary>Full source</summary>

When we began [[our]] study of programming in
[[section]] 1.1 , we emphasized the
importance of describing a language by focusing on the language's
primitives, [[its]] means of combination, [[and]] [[its]] means of abstraction.
We'll follow that framework [[here]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p3 -->

## 2.2.4 · Part of the

> [!summary] Takeaway
> Part of the elegance of this picture language is that there is only one kind of element, called a painter .

**Key:** Part of the elegance of this picture language is that there is only one kind of element, called a painter . A painter draws an image that is shifted and scaled to fit within a designated parallelogram-shaped frame.

<details><summary>Brief (verbatim)</summary>

- Part of the elegance of this picture language is that there is only one kind of element, called a painter .
- A painter draws an image that is shifted and scaled to fit within a designated parallelogram-shaped frame.

</details>

<details><summary>Full source</summary>

[[Part]] of the elegance of this picture language is that there is
only [[one]] kind of element, called a [[painter]] .  A [[painter]]
draws an image that is shifted [[and]] scaled to fit [[within]] a designated parallelogram-shaped frame.  For example, there's a primitive [[painter]]
we'll [[call]] wave that makes a crude line drawing, as
shown in [[figure]] 2.10 .
The actual shape of the drawing depends on the frame – all
four images in [[figure]] 2.10 [[are]] produced by the same wave [[painter]], [[but]] with respect to four different [[frames]].  [[Painters]]
can be more elaborate than this:
The primitive
[[painter]] called [[rogers]] paints a picture of [[MIT]]'s founder,
William Barton [[Rogers]], as shown in [[figure]] 2.11 . 23 The four images in [[figure]] 2.11 [[are]] drawn with respect to the same four [[frames]]
as the wave images in [[figure]] 2.10 .

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p4 -->

## 2.2.4 · To combine images

> [!summary] Takeaway
> To combine images, we use various operations that construct new painters from given painters.

**Key:** To combine images, we use various operations that construct new painters from given painters. For example, the beside operation takes two painters and produces a new, compound painter that draws the first painter's image in the left half of the frame and the second painter's image in the right half of the frame.

<details><summary>Brief (verbatim)</summary>

- To combine images, we use various operations that construct new painters from given painters.
- For example, the beside operation takes two painters and produces a new, compound painter that draws the first painter's image in the left half of the frame and the second painter's image in the right half of the frame.

</details>

<details><summary>Full source</summary>

To combine images,
we [[use]] various operations that construct new [[painters]]
from [[given]] [[painters]].
For example, the beside operation takes [[two]] [[painters]] [[and]] produces a new,
[[compound]] [[painter]] that draws the first [[painter]]'s image in the left half
of the frame [[and]] the second [[painter]]'s image in the right half of the frame.
[[Similarly]], below takes [[two]] [[painters]] [[and]] produces a [[compound]]
[[painter]] that draws the first [[painter]]'s image below the second
[[painter]]'s image.
Some operations transform a single [[painter]] to [[produce]]
a new [[painter]].  For example, [[flip-vert]] takes a [[painter]] [[and]]
produces a [[painter]] that draws [[its]] image upside-down, [[and]] [[flip-horiz]] produces a [[painter]] that draws the original
[[painter]]'s image [[left-to-right]] reversed.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p5 -->

## 2.2.4 · Figure 2.12

> [!summary] Takeaway
> Figure 2.12 shows the drawing of a painter called wave4 that is built up in two stages starting from wave :

**Key:** Figure 2.12 shows the drawing of a painter called wave4 that is built up in two stages starting from wave : The source illustrates figure 2.12.

<details><summary>Brief (verbatim)</summary>

- Figure 2.12 shows the drawing of a painter called wave4 that is built up in two stages starting from wave :

</details>

<details><summary>Full source</summary>

[[Figure]] 2.12 shows the drawing of a [[painter]] called wave4 that is built up in [[two]] stages starting from wave :

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p6 -->

## 2.2.4 · define wave2 (beside

> [!summary] Takeaway
> (define wave2 (beside wave (flip-vert wave))) (define wave4 (below wave2 wave2))

**Key:** (define wave2 (beside wave (flip-vert wave))) (define wave4 (below wave2 wave2)) The source illustrates define wave2 (beside.

<details><summary>Brief (verbatim)</summary>

- (define wave2 (beside wave (flip-vert wave))) (define wave4 (below wave2 wave2))

</details>

<details><summary>Full source</summary>

(define wave2 (beside wave ([[flip-vert]] wave)))

(define wave4 (below wave2 wave2))

</details>

```scheme
(define wave2 (beside wave (flip-vert wave)))

(define wave4 (below wave2 wave2))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p7 -->

## 2.2.4 · define wave2 (define

> [!summary] Takeaway
> (define wave2 (define wave4 (beside wave (flip-vert wave))) (below wave2 wave2))

**Key:** (define wave2 (define wave4 (beside wave (flip-vert wave))) (below wave2 wave2)) The source illustrates define wave2 (define.

<details><summary>Brief (verbatim)</summary>

- (define wave2 (define wave4 (beside wave (flip-vert wave))) (below wave2 wave2))

</details>

<details><summary>Full source</summary>

(define wave2                         (define wave4

  (beside wave ([[flip-vert]] wave)))       (below wave2 wave2))

</details>

```scheme
(define wave2                         (define wave4

  (beside wave (flip-vert wave)))       (below wave2 wave2))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p8 -->

## 2.2.4 · In building up

> [!summary] Takeaway
> In building up a complex image in this manner we are exploiting the fact that painters are closed under the language's means of combination.

**Key:** In building up a complex image in this manner we are exploiting the fact that painters are closed under the language's means of combination. The beside or below of two painters is itself a painter; therefore, we can use it as an element in making more complex painters.

<details><summary>Brief (verbatim)</summary>

- In building up a complex image in this manner we are exploiting the fact that painters are closed under the language's means of combination.
- The beside or below of two painters is itself a painter; therefore, we can use it as an element in making more complex painters.

</details>

<details><summary>Full source</summary>

In [[building]] up a complex image in this manner we [[are]] exploiting the
fact that [[painters]] [[are]] closed under the language's means of
combination.  The beside or below of [[two]] [[painters]] is
itself a [[painter]]; [[therefore]], we can [[use]] it as an element in making
more complex [[painters]].  As with [[building]] up [[list]] structure [[using]] [[cons]] , the closure of [[our]] [[data]] under the means of combination is
crucial to the ability to create complex structures while [[using]] only a
few operations.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p9 -->

## 2.2.4 · Once we can

> [!summary] Takeaway
> Once we can combine painters, we would like to be able to abstract typical patterns of combining painters.

**Key:** Once we can combine painters, we would like to be able to abstract typical patterns of combining painters. We will implement the painter operations as Scheme procedures.

<details><summary>Brief (verbatim)</summary>

- Once we can combine painters, we would like to be able to abstract typical patterns of combining painters.
- We will implement the painter operations as Scheme procedures.

</details>

<details><summary>Full source</summary>

[[Once]] we can combine [[painters]], we would [[like]] to be able to [[abstract]]
[[typical]] patterns of [[combining]] [[painters]].
We will [[implement]] the [[painter]] operations as [[Scheme]] [[procedures]].
This means that we [[don]]'t need a special abstraction mechanism
in the picture language:
[[Since]] the means of combination
[[are]] ordinary [[Scheme]] [[procedures]], we automatically have the capability
to do anything with [[painter]] operations that we can do with
[[procedures]].
For example, we can [[abstract]] the pattern in wave4 as

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p10 -->

## 2.2.4 · define (flipped-pairs painter

> [!summary] Takeaway
> (define (flipped-pairs painter) (let ((painter2 (beside painter (flip-vert painter)))) (below painter2 painter2)))

**Key:** (define (flipped-pairs painter) (let ((painter2 (beside painter (flip-vert painter)))) (below painter2 painter2))) The source illustrates define (flipped-pairs painter.

<details><summary>Brief (verbatim)</summary>

- (define (flipped-pairs painter) (let ((painter2 (beside painter (flip-vert painter)))) (below painter2 painter2)))

</details>

<details><summary>Full source</summary>

(define ([[flipped-pairs]] [[painter]])

  ([[let]] ((painter2 (beside [[painter]] ([[flip-vert]] [[painter]]))))

    (below painter2 painter2)))

</details>

```scheme
(define (flipped-pairs painter)

  (let ((painter2 (beside painter (flip-vert painter))))

    (below painter2 painter2)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p11 -->

## 2.2.4 · and define wave4

> [!summary] Takeaway
> and define wave4 as an instance of this pattern:

**Key:** and define wave4 as an instance of this pattern: The source illustrates and define wave4.

<details><summary>Brief (verbatim)</summary>

- and define wave4 as an instance of this pattern:

</details>

<details><summary>Full source</summary>

[[and]] define wave4 as an instance of this pattern:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p12 -->

## 2.2.4 · define wave4 (flipped-pairs

> [!summary] Takeaway
> (define wave4 (flipped-pairs wave))

**Key:** (define wave4 (flipped-pairs wave)) The source illustrates define wave4 (flipped-pairs.

<details><summary>Brief (verbatim)</summary>

- (define wave4 (flipped-pairs wave))

</details>

<details><summary>Full source</summary>

(define wave4 ([[flipped-pairs]] wave))

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p13 -->

## 2.2.4 · We can also

> [!summary] Takeaway
> We can also define recursive operations.

**Key:** We can also define recursive operations. Here's one that makes painters split and branch towards the right as shown in figures 2.13 and 2.14 :

<details><summary>Brief (verbatim)</summary>

- We can also define recursive operations.
- Here's one that makes painters split and branch towards the right as shown in figures 2.13 and 2.14 :

</details>

<details><summary>Full source</summary>

We can also define [[recursive]] operations.
[[Here]]'s [[one]] that makes [[painters]] split [[and]] [[branch]]
towards the right as shown in figures 2.13 [[and]] 2.14 :

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p14 -->

## 2.2.4 · define (right-split painter

> [!summary] Takeaway
> (define (right-split painter n) (if (= n 0) painter (let ((smaller (right-split painter (- n 1)))) (beside painter (below smaller smaller)))))

**Key:** (define (right-split painter n) (if (= n 0) painter (let ((smaller (right-split painter (- n 1)))) (beside painter (below smaller smaller))))) The source illustrates define (right-split painter.

<details><summary>Brief (verbatim)</summary>

- (define (right-split painter n) (if (= n 0) painter (let ((smaller (right-split painter (- n 1)))) (beside painter (below smaller smaller)))))

</details>

<details><summary>Full source</summary>

(define ([[right-split]] [[painter]] n)

  (if (= n 0)

      [[painter]]

      ([[let]] ((smaller ([[right-split]] [[painter]] (- n 1))))

        (beside [[painter]] (below smaller smaller)))))

</details>

```scheme
(define (right-split painter n)

  (if (= n 0)

      painter

      (let ((smaller (right-split painter (- n 1))))

        (beside painter (below smaller smaller)))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p15 -->

## 2.2.4 · right-split n corner-split

> [!summary] Takeaway
> right-split n corner-split n

**Key:** right-split n corner-split n The source illustrates right-split n corner-split.

<details><summary>Brief (verbatim)</summary>

- right-split n corner-split n

</details>

<details><summary>Full source</summary>

[[right-split]] n [[corner-split]] n

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p16 -->

## 2.2.4 · We can produce

> [!summary] Takeaway
> We can produce balanced patterns by branching upwards as well as towards the right (see exercise 2.44 and figures 2.13 and 2.14 ):

**Key:** We can produce balanced patterns by branching upwards as well as towards the right (see exercise 2.44 and figures 2.13 and 2.14 ): The source illustrates we can produce.

<details><summary>Brief (verbatim)</summary>

- We can produce balanced patterns by branching upwards as well as towards the right (see exercise 2.44 and figures 2.13 and 2.14 ):

</details>

<details><summary>Full source</summary>

We can [[produce]] balanced patterns by branching upwards
as well as towards the right ([[see]] exercise 2.44 [[and]] figures 2.13 [[and]] 2.14 ):

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p17 -->

## 2.2.4 · define (corner-split painter

> [!summary] Takeaway
> (define (corner-split painter n) (if (= n 0) painter (let ((up (up-split painter (- n 1))) (right (right-split painter (- n 1)))) (let ((top-left (beside up up)) (bottom-right (below right right)) (corner (corner-split painter (- n 1)))) (beside (below painter top-left) (below bottom-right corner))))))

**Key:** (define (corner-split painter n) (if (= n 0) painter (let ((up (up-split painter (- n 1))) (right (right-split painter (- n 1)))) (let ((top-left (beside up up)) (bottom-right (below right right)) (corner (corner-split painter (- n 1)))) (beside (below painter top-left) (below bottom-right corner)))))) The source illustrates define (corner-split painter.

<details><summary>Brief (verbatim)</summary>

- (define (corner-split painter n) (if (= n 0) painter (let ((up (up-split painter (- n 1))) (right (right-split painter (- n 1)))) (let ((top-left (beside up up)) (bottom-right (below right right)) (corner (corner-split painter (- n 1)))) (beside (below painter top-left) (below bottom-right corner))))))

</details>

<details><summary>Full source</summary>

(define ([[corner-split]] [[painter]] n)

  (if (= n 0)

      [[painter]]

      ([[let]] ((up ([[up-split]] [[painter]] (- n 1)))

            (right ([[right-split]] [[painter]] (- n 1))))

        ([[let]] (([[top-left]] (beside up up))

              ([[bottom-right]] (below right right))

              (corner ([[corner-split]] [[painter]] (- n 1))))

          (beside (below [[painter]] [[top-left]])

                  (below [[bottom-right]] corner))))))

</details>

```scheme
(define (corner-split painter n)

  (if (= n 0)

      painter

      (let ((up (up-split painter (- n 1)))

            (right (right-split painter (- n 1))))

        (let ((top-left (beside up up))

              (bottom-right (below right right))

              (corner (corner-split painter (- n 1))))

          (beside (below painter top-left)

                  (below bottom-right corner))))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p18 -->

## 2.2.4 · right-split wave 4

> [!summary] Takeaway
> (right-split wave 4) (right-split rogers 4)

**Key:** (right-split wave 4) (right-split rogers 4) The source illustrates right-split wave 4.

<details><summary>Brief (verbatim)</summary>

- (right-split wave 4) (right-split rogers 4)

</details>

<details><summary>Full source</summary>

([[right-split]] wave 4)         ([[right-split]] [[rogers]] 4)

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p19 -->

## 2.2.4 · corner-split wave 4

> [!summary] Takeaway
> (corner-split wave 4) (corner-split rogers 4)

**Key:** (corner-split wave 4) (corner-split rogers 4) The source illustrates corner-split wave 4.

<details><summary>Brief (verbatim)</summary>

- (corner-split wave 4) (corner-split rogers 4)

</details>

<details><summary>Full source</summary>

([[corner-split]] wave 4)         ([[corner-split]] [[rogers]] 4)

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p20 -->

## 2.2.4 · By placing four

> [!summary] Takeaway
> By placing four copies of a corner-split appropriately, we obtain a pattern called square-limit , whose application to wave and rogers is shown in figure 2.9 :

**Key:** By placing four copies of a corner-split appropriately, we obtain a pattern called square-limit , whose application to wave and rogers is shown in figure 2.9 : The source illustrates by placing four.

<details><summary>Brief (verbatim)</summary>

- By placing four copies of a corner-split appropriately, we obtain a pattern called square-limit , whose application to wave and rogers is shown in figure 2.9 :

</details>

<details><summary>Full source</summary>

By placing four copies of a [[corner-split]] appropriately, we obtain a pattern called [[square-limit]] , whose
[[application]] to wave [[and]] [[rogers]] is shown in
[[figure]] 2.9 :

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p21 -->

## 2.2.4 · define (square-limit painter

> [!summary] Takeaway
> (define (square-limit painter n) (let ((quarter (corner-split painter n))) (let ((half (beside (flip-horiz quarter) quarter))) (below (flip-vert half) half))))

**Key:** (define (square-limit painter n) (let ((quarter (corner-split painter n))) (let ((half (beside (flip-horiz quarter) quarter))) (below (flip-vert half) half)))) The source illustrates define (square-limit painter.

<details><summary>Brief (verbatim)</summary>

- (define (square-limit painter n) (let ((quarter (corner-split painter n))) (let ((half (beside (flip-horiz quarter) quarter))) (below (flip-vert half) half))))

</details>

<details><summary>Full source</summary>

(define ([[square-limit]] [[painter]] n)

  ([[let]] ((quarter ([[corner-split]] [[painter]] n)))

    ([[let]] ((half (beside ([[flip-horiz]] quarter) quarter)))

      (below ([[flip-vert]] half) half))))

</details>

```scheme
(define (square-limit painter n)

  (let ((quarter (corner-split painter n)))

    (let ((half (beside (flip-horiz quarter) quarter)))

      (below (flip-vert half) half))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p22 -->

## 2.2.4 · Exercise 2.44

> [!summary] Takeaway
> Exercise 2.44.

**Key:** Exercise 2.44. Define the procedure up-split used by corner-split .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.44.
- Define the procedure up-split used by corner-split .

</details>

<details><summary>Full source</summary>

Exercise 2.44. Define the procedure [[up-split]] used by [[corner-split]] .
It is similar to [[right-split]] , except that it switches the
roles of below [[and]] beside .

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p23 -->

## 2.2.4 · In addition to

> [!summary] Takeaway
> In addition to abstracting patterns of combining painters, we can work at a higher level, abstracting patterns of combining painter operations.

**Key:** In addition to abstracting patterns of combining painters, we can work at a higher level, abstracting patterns of combining painter operations. That is, we can view the painter operations as elements to manipulate and can write means of combination for these elements – procedures that take painter operations as arguments and create new painter operations.

<details><summary>Brief (verbatim)</summary>

- In addition to abstracting patterns of combining painters, we can work at a higher level, abstracting patterns of combining painter operations.
- That is, we can view the painter operations as elements to manipulate and can write means of combination for these elements – procedures that take painter operations as arguments and create new painter operations.

</details>

<details><summary>Full source</summary>

In [[addition]] to abstracting patterns of [[combining]] [[painters]], we can work
at a higher level, abstracting patterns of [[combining]] [[painter]] operations.
That is, we can view the [[painter]] operations as [[elements]] to manipulate
[[and]] can [[write]] means of combination for these [[elements]] – [[procedures]] that
take [[painter]] operations as arguments [[and]] create new [[painter]] operations.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p24 -->

## 2.2.4 · For example, flipped-pairs

> [!summary] Takeaway
> For example, flipped-pairs and square-limit each arrange four copies of a painter's image in a square pattern; they differ only in how they orient the copies.

**Key:** For example, flipped-pairs and square-limit each arrange four copies of a painter's image in a square pattern; they differ only in how they orient the copies. One way to abstract this pattern of painter combination is with the following procedure, which takes four one-argument painter operations and produces a painter operation that transforms a given painter with those four operations and arranges the results in a square.

<details><summary>Brief (verbatim)</summary>

- For example, flipped-pairs and square-limit each arrange four copies of a painter's image in a square pattern; they differ only in how they orient the copies.
- One way to abstract this pattern of painter combination is with the following procedure, which takes four one-argument painter operations and produces a painter operation that transforms a given painter with those four operations and arranges the results in a square.

</details>

<details><summary>Full source</summary>

For example, [[flipped-pairs]] [[and]] [[square-limit]] each
arrange four copies of a [[painter]]'s image in a square pattern; [[they]] differ
only in [[how]] [[they]] orient the copies.
[[One]] way to [[abstract]] this pattern of [[painter]] combination is with
the following procedure, which takes four [[one-argument]] [[painter]] operations
[[and]] produces a [[painter]] operation that transforms a [[given]]
[[painter]] with those four operations [[and]] arranges the results in a square. Tl , tr , bl , [[and]] br [[are]] the
transformations to [[apply]] to the top left copy, the top right copy,
the bottom left copy, [[and]] the bottom right copy, respectively.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p25 -->

## 2.2.4 · define (square-of-four tl

> [!summary] Takeaway
> (define (square-of-four tl tr bl br) (lambda (painter) (let ((top (beside (tl painter) (tr painter))) (bottom (beside (bl painter) (br painter)))) (below bottom top))))

**Key:** (define (square-of-four tl tr bl br) (lambda (painter) (let ((top (beside (tl painter) (tr painter))) (bottom (beside (bl painter) (br painter)))) (below bottom top)))) The source illustrates define (square-of-four tl.

<details><summary>Brief (verbatim)</summary>

- (define (square-of-four tl tr bl br) (lambda (painter) (let ((top (beside (tl painter) (tr painter))) (bottom (beside (bl painter) (br painter)))) (below bottom top))))

</details>

<details><summary>Full source</summary>

(define ([[square-of-four]] tl tr bl br)

  (lambda ([[painter]])

    ([[let]] ((top (beside (tl [[painter]]) (tr [[painter]])))

          (bottom (beside (bl [[painter]]) (br [[painter]]))))

      (below bottom top))))

</details>

```scheme
(define (square-of-four tl tr bl br)

  (lambda (painter)

    (let ((top (beside (tl painter) (tr painter)))

          (bottom (beside (bl painter) (br painter))))

      (below bottom top))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p26 -->

## 2.2.4 · Then flipped-pairs can

> [!summary] Takeaway
> Then flipped-pairs can be defined in terms of square-of-four as follows: 24

**Key:** Then flipped-pairs can be defined in terms of square-of-four as follows: 24 The source illustrates then flipped-pairs can.

<details><summary>Brief (verbatim)</summary>

- Then flipped-pairs can be defined in terms of square-of-four as follows: 24

</details>

<details><summary>Full source</summary>

Then [[flipped-pairs]] can be defined in [[terms]]
of [[square-of-four]] as follows: 24

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p27 -->

## 2.2.4 · define (flipped-pairs painter

> [!summary] Takeaway
> (define (flipped-pairs painter) (let ((combine4 (square-of-four identity flip-vert identity flip-vert))) (combine4 painter)))

**Key:** (define (flipped-pairs painter) (let ((combine4 (square-of-four identity flip-vert identity flip-vert))) (combine4 painter))) The source illustrates define (flipped-pairs painter.

<details><summary>Brief (verbatim)</summary>

- (define (flipped-pairs painter) (let ((combine4 (square-of-four identity flip-vert identity flip-vert))) (combine4 painter)))

</details>

<details><summary>Full source</summary>

(define ([[flipped-pairs]] [[painter]])

  ([[let]] ((combine4 ([[square-of-four]] identity [[flip-vert]]

                                  identity [[flip-vert]])))

    (combine4 [[painter]])))

</details>

```scheme
(define (flipped-pairs painter)

  (let ((combine4 (square-of-four identity flip-vert

                                  identity flip-vert)))

    (combine4 painter)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p28 -->

## 2.2.4 · and square-limit can

> [!summary] Takeaway
> and square-limit can be expressed as 25

**Key:** and square-limit can be expressed as 25 The source illustrates and square-limit can.

<details><summary>Brief (verbatim)</summary>

- and square-limit can be expressed as 25

</details>

<details><summary>Full source</summary>

[[and]] [[square-limit]] can be expressed as 25

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p29 -->

## 2.2.4 · define (square-limit painter

> [!summary] Takeaway
> (define (square-limit painter n) (let ((combine4 (square-of-four flip-horiz identity rotate180 flip-vert))) (combine4 (corner-split painter n))))

**Key:** (define (square-limit painter n) (let ((combine4 (square-of-four flip-horiz identity rotate180 flip-vert))) (combine4 (corner-split painter n)))) The source illustrates define (square-limit painter.

<details><summary>Brief (verbatim)</summary>

- (define (square-limit painter n) (let ((combine4 (square-of-four flip-horiz identity rotate180 flip-vert))) (combine4 (corner-split painter n))))

</details>

<details><summary>Full source</summary>

(define ([[square-limit]] [[painter]] n)

  ([[let]] ((combine4 ([[square-of-four]] [[flip-horiz]] identity

                                  rotate180 [[flip-vert]])))

    (combine4 ([[corner-split]] [[painter]] n))))

</details>

```scheme
(define (square-limit painter n)

  (let ((combine4 (square-of-four flip-horiz identity

                                  rotate180 flip-vert)))

    (combine4 (corner-split painter n))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p30 -->

## 2.2.4 · Exercise 2.45

> [!summary] Takeaway
> Exercise 2.45.

**Key:** Exercise 2.45. Right-split and up-split can be expressed as instances of a general splitting operation.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.45.
- Right-split and up-split can be expressed as instances of a general splitting operation.

</details>

<details><summary>Full source</summary>

Exercise 2.45. [[Right-split]] [[and]] [[up-split]] can be expressed as
instances of a general splitting operation.
Define a procedure split with the property that evaluating

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p31 -->

## 2.2.4 · define right-split (split

> [!summary] Takeaway
> (define right-split (split beside below)) (define up-split (split below beside))

**Key:** (define right-split (split beside below)) (define up-split (split below beside)) The source illustrates define right-split (split.

<details><summary>Brief (verbatim)</summary>

- (define right-split (split beside below)) (define up-split (split below beside))

</details>

<details><summary>Full source</summary>

(define [[right-split]] (split beside below))

(define [[up-split]] (split below beside))

</details>

```scheme
(define right-split (split beside below))

(define up-split (split below beside))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p32 -->

## 2.2.4 · produces procedures right-split

> [!summary] Takeaway
> produces procedures right-split and up-split with the same behaviors as the ones already defined.

**Key:** produces procedures right-split and up-split with the same behaviors as the ones already defined. The source illustrates produces procedures right-split.

<details><summary>Brief (verbatim)</summary>

- produces procedures right-split and up-split with the same behaviors as the ones already defined.

</details>

<details><summary>Full source</summary>

produces [[procedures]] [[right-split]] [[and]] [[up-split]] with the same
behaviors as the ones [[already]] defined.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p33 -->

## 2.2.4 · Before we can

> [!summary] Takeaway
> Before we can show how to implement painters and their means of combination, we must first consider frames.

**Key:** Before we can show how to implement painters and their means of combination, we must first consider frames. A frame can be described by three vectors – an origin vector and two edge vectors.

<details><summary>Brief (verbatim)</summary>

- Before we can show how to implement painters and their means of combination, we must first consider frames.
- A frame can be described by three vectors – an origin vector and two edge vectors.

</details>

<details><summary>Full source</summary>

[[Before]] we can [[show]] [[how]] to [[implement]] [[painters]] [[and]] [[their]]
means of combination, we must first consider [[frames]].  A frame can be described by three vectors – an origin vector
[[and]] [[two]] edge vectors.  The origin vector specifies the offset of the
frame's origin from some absolute origin in the plane, [[and]] the edge
vectors specify the offsets of the frame's corners from [[its]] origin.
If the edges [[are]] perpendicular, the frame will be rectangular.
[[Otherwise]] the frame will be a more general parallelogram.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p34 -->

## 2.2.4 · Figure 2.15

> [!summary] Takeaway
> Figure 2.15 shows a frame and its associated vectors.

**Key:** Figure 2.15 shows a frame and its associated vectors. In accordance with data abstraction, we need not be specific yet about how frames are represented, other than to say that there is a constructor make-frame , which takes three vectors and produces a frame, and three corresponding selectors origin-frame , edge1-frame , and edge2-frame (see exercise 2.47 ).

<details><summary>Brief (verbatim)</summary>

- Figure 2.15 shows a frame and its associated vectors.
- In accordance with data abstraction, we need not be specific yet about how frames are represented, other than to say that there is a constructor make-frame , which takes three vectors and produces a frame, and three corresponding selectors origin-frame , edge1-frame , and edge2-frame (see exercise 2.47 ).

</details>

<details><summary>Full source</summary>

[[Figure]] 2.15 shows a frame [[and]] [[its]] associated vectors.  In
accordance with [[data]] abstraction, we need not be
specific [[yet]] about [[how]] [[frames]] [[are]] represented, other than to say that
there is a constructor [[make-frame]] , which takes three vectors [[and]]
produces a frame, [[and]] three corresponding selectors [[origin-frame]] , edge1-frame , [[and]] edge2-frame ([[see]]
exercise 2.47 ).

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p35 -->

## 2.2.4 · We will use

> [!summary] Takeaway
> We will use coordinates in the unit square (0 < x , y < 1) to specify images.

**Key:** We will use coordinates in the unit square (0 < x , y < 1) to specify images. With each frame, we associate a frame coordinate map , which will be used to shift and scale images to fit the frame.

<details><summary>Brief (verbatim)</summary>

- We will use coordinates in the unit square (0 < x , y < 1) to specify images.
- With each frame, we associate a frame coordinate map , which will be used to shift and scale images to fit the frame.

</details>

<details><summary>Full source</summary>

We will [[use]] coordinates in the unit square (0 < x , y < 1)
to specify images.
With each frame, we associate a frame coordinate [[map]] , which
will be used to shift [[and]] scale images to fit the frame.  The [[map]]
transforms the unit square into the frame by
mapping the vector v = ( x , y ) to the vector sum

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p36 -->

## 2.2.4 · For example, (0

> [!summary] Takeaway
> For example, (0,0) is mapped to the origin of the frame, (1,1) to the vertex diagonally opposite the origin, and (0.5,0.5) to the center of the frame.

**Key:** For example, (0,0) is mapped to the origin of the frame, (1,1) to the vertex diagonally opposite the origin, and (0.5,0.5) to the center of the frame. We can create a frame's coordinate map with the following procedure: 26

<details><summary>Brief (verbatim)</summary>

- For example, (0,0) is mapped to the origin of the frame, (1,1) to the vertex diagonally opposite the origin, and (0.5,0.5) to the center of the frame.
- We can create a frame's coordinate map with the following procedure: 26

</details>

<details><summary>Full source</summary>

For example, (0,0) is mapped to the origin of the frame, (1,1) to
the vertex diagonally opposite the origin, [[and]] (0.5,0.5) to the
center of the frame.  We can create a frame's coordinate [[map]] with the
following procedure: 26

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p37 -->

## 2.2.4 · define (frame-coord-map frame

> [!summary] Takeaway
> (define (frame-coord-map frame) (lambda (v) (add-vect (origin-frame frame) (add-vect (scale-vect (xcor-vect v) (edge1-frame frame)) (scale-vect (ycor-vect v) (edge2-frame frame))))))

**Key:** (define (frame-coord-map frame) (lambda (v) (add-vect (origin-frame frame) (add-vect (scale-vect (xcor-vect v) (edge1-frame frame)) (scale-vect (ycor-vect v) (edge2-frame frame)))))) The source illustrates define (frame-coord-map frame.

<details><summary>Brief (verbatim)</summary>

- (define (frame-coord-map frame) (lambda (v) (add-vect (origin-frame frame) (add-vect (scale-vect (xcor-vect v) (edge1-frame frame)) (scale-vect (ycor-vect v) (edge2-frame frame))))))

</details>

<details><summary>Full source</summary>

(define ([[frame-coord-map]] frame)

  (lambda (v)

    ([[add-vect]]

     ([[origin-frame]] frame)

     ([[add-vect]] (scale-vect (xcor-vect v)

                           (edge1-frame frame))

               (scale-vect (ycor-vect v)

                           (edge2-frame frame))))))

</details>

```scheme
(define (frame-coord-map frame)

  (lambda (v)

    (add-vect

     (origin-frame frame)

     (add-vect (scale-vect (xcor-vect v)

                           (edge1-frame frame))

               (scale-vect (ycor-vect v)

                           (edge2-frame frame))))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p38 -->

## 2.2.4 · Observe that applying

> [!summary] Takeaway
> Observe that applying frame-coord-map to a frame returns a procedure that, given a vector, returns a vector.

**Key:** Observe that applying frame-coord-map to a frame returns a procedure that, given a vector, returns a vector. If the argument vector is in the unit square, the result vector will be in the frame.

<details><summary>Brief (verbatim)</summary>

- Observe that applying frame-coord-map to a frame returns a procedure that, given a vector, returns a vector.
- If the argument vector is in the unit square, the result vector will be in the frame.

</details>

<details><summary>Full source</summary>

Observe that [[applying]] [[frame-coord-map]] to a frame returns
a procedure that, [[given]] a vector, returns a vector.
If the [[argument]] vector is in the unit square, the result vector
will be in the frame.  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p39 -->

## 2.2.4 · frame-coord-map a-frame) (make-vect

> [!summary] Takeaway
> ((frame-coord-map a-frame) (make-vect 0 0))

**Key:** ((frame-coord-map a-frame) (make-vect 0 0)) The source illustrates frame-coord-map a-frame) (make-vect.

<details><summary>Brief (verbatim)</summary>

- ((frame-coord-map a-frame) (make-vect 0 0))

</details>

<details><summary>Full source</summary>

(([[frame-coord-map]] [[a-frame]]) ([[make-vect]] 0 0))

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p40 -->

## 2.2.4 · returns the same

> [!summary] Takeaway
> returns the same vector as

**Key:** returns the same vector as The source illustrates returns the same.

<details><summary>Brief (verbatim)</summary>

- returns the same vector as

</details>

<details><summary>Full source</summary>

returns the same vector as

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p41 -->

## 2.2.4 · origin-frame a-frame

> [!summary] Takeaway
> (origin-frame a-frame)

**Key:** (origin-frame a-frame) The source illustrates origin-frame a-frame.

<details><summary>Brief (verbatim)</summary>

- (origin-frame a-frame)

</details>

<details><summary>Full source</summary>

([[origin-frame]] [[a-frame]])

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p42 -->

## 2.2.4 · Exercise 2.46

> [!summary] Takeaway
> Exercise 2.46.

**Key:** Exercise 2.46. A two-dimensional vector v running from the origin to a point can be represented as a pair consisting of an x -coordinate and a y -coordinate.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.46.
- A two-dimensional vector v running from the origin to a point can be represented as a pair consisting of an x -coordinate and a y -coordinate.

</details>

<details><summary>Full source</summary>

Exercise 2.46. A [[two-dimensional]] vector v [[running]] from the origin to a point
can be represented as a pair
consisting of an x -coordinate [[and]] a y -coordinate.  [[Implement]] a [[data]]
abstraction for vectors by giving a constructor [[make-vect]] [[and]]
corresponding selectors xcor-vect [[and]] ycor-vect .  In
[[terms]] of [[your]] selectors [[and]] constructor, [[implement]] [[procedures]] [[add-vect]] , sub-vect , [[and]] scale-vect that perform
the operations vector [[addition]], vector subtraction, [[and]] [[multiplying]] a
vector by a scalar:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p43 -->

## 2.2.4 · x 1 , y

> [!summary] Takeaway
> ( x 1 , y 1 ) + ( x 2 , y 2 ) = ( x 1 + x 2 , y 1 + y 2 ) ( x 1 , y 1 ) - ( x 2 , y 2 ) = ( x 1 - x 2 , y 1 - y 2 ) s · ( x , y ) = ( sx , sy )

**Key:** ( x 1 , y 1 ) + ( x 2 , y 2 ) = ( x 1 + x 2 , y 1 + y 2 ) ( x 1 , y 1 ) - ( x 2 , y 2 ) = ( x 1 - x 2 , y 1 - y 2 ) s · ( x , y ) = ( sx , sy ) The source illustrates x 1 , y.

<details><summary>Brief (verbatim)</summary>

- ( x 1 , y 1 ) + ( x 2 , y 2 ) = ( x 1 + x 2 , y 1 + y 2 ) ( x 1 , y 1 ) - ( x 2 , y 2 ) = ( x 1 - x 2 , y 1 - y 2 ) s · ( x , y ) = ( sx , sy )

</details>

<details><summary>Full source</summary>

( x 1 , y 1 ) + ( x 2 , y 2 ) = ( x 1 + x 2 , y 1 + y 2 ) ( x 1 , y 1 ) - ( x 2 , y 2 ) = ( x 1 - x 2 , y 1 - y 2 ) s · ( x , y ) = ( sx , sy )

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p44 -->

## 2.2.4 · Exercise 2.47

> [!summary] Takeaway
> Exercise 2.47.

**Key:** Exercise 2.47. Here are two possible constructors for frames:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.47.
- Here are two possible constructors for frames:

</details>

<details><summary>Full source</summary>

Exercise 2.47. [[Here]] [[are]] [[two]] possible constructors for [[frames]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p45 -->

## 2.2.4 · define (make-frame origin

> [!summary] Takeaway
> (define (make-frame origin edge1 edge2) (list origin edge1 edge2)) (define (make-frame origin edge1 edge2) (cons origin (cons edge1 edge2)))

**Key:** (define (make-frame origin edge1 edge2) (list origin edge1 edge2)) (define (make-frame origin edge1 edge2) (cons origin (cons edge1 edge2))) The source illustrates define (make-frame origin.

<details><summary>Brief (verbatim)</summary>

- (define (make-frame origin edge1 edge2) (list origin edge1 edge2)) (define (make-frame origin edge1 edge2) (cons origin (cons edge1 edge2)))

</details>

<details><summary>Full source</summary>

(define ([[make-frame]] origin edge1 edge2)

  ([[list]] origin edge1 edge2))


(define ([[make-frame]] origin edge1 edge2)

  ([[cons]] origin ([[cons]] edge1 edge2)))

</details>

```scheme
(define (make-frame origin edge1 edge2)

  (list origin edge1 edge2))


(define (make-frame origin edge1 edge2)

  (cons origin (cons edge1 edge2)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p46 -->

## 2.2.4 · For each constructor

> [!summary] Takeaway
> For each constructor supply the appropriate selectors to produce an implementation for frames.

**Key:** For each constructor supply the appropriate selectors to produce an implementation for frames. The source illustrates for each constructor.

<details><summary>Brief (verbatim)</summary>

- For each constructor supply the appropriate selectors to produce an implementation for frames.

</details>

<details><summary>Full source</summary>

For each constructor supply the appropriate selectors to [[produce]] an
implementation for [[frames]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p47 -->

## 2.2.4 · A painter is

> [!summary] Takeaway
> A painter is represented as a procedure that, given a frame as argument, draws a particular image shifted and scaled to fit the frame.

**Key:** A painter is represented as a procedure that, given a frame as argument, draws a particular image shifted and scaled to fit the frame. That is to say, if p is a painter and f is a frame, then we produce p 's image in f by calling p with f as argument.

<details><summary>Brief (verbatim)</summary>

- A painter is represented as a procedure that, given a frame as argument, draws a particular image shifted and scaled to fit the frame.
- That is to say, if p is a painter and f is a frame, then we produce p 's image in f by calling p with f as argument.

</details>

<details><summary>Full source</summary>

A [[painter]] is represented as a procedure that, [[given]] a frame
as [[argument]], draws a particular image shifted [[and]] scaled to fit the frame.
That is to say, if p is a [[painter]] [[and]] f is a frame, then we
[[produce]] p 's image in f by [[calling]] p with f as
[[argument]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p48 -->

## 2.2.4 · The details of

> [!summary] Takeaway
> The details of how primitive painters are implemented depend on the particular characteristics of the graphics system and the type of image to be drawn.

**Key:** The details of how primitive painters are implemented depend on the particular characteristics of the graphics system and the type of image to be drawn. For instance, suppose we have a procedure draw-line that draws a line on the screen between two specified points.

<details><summary>Brief (verbatim)</summary>

- The details of how primitive painters are implemented depend on the particular characteristics of the graphics system and the type of image to be drawn.
- For instance, suppose we have a procedure draw-line that draws a line on the screen between two specified points.

</details>

<details><summary>Full source</summary>

The details of [[how]] primitive [[painters]] [[are]] implemented depend on the
particular characteristics of the graphics system [[and]] the [[type]] of
image to be drawn.  For instance, [[suppose]] we have a procedure [[draw-line]] that draws a line on the screen between [[two]] specified
points.  Then we can create [[painters]] for line drawings, such as the wave [[painter]] in [[figure]] 2.10 , from lists of line
segments as follows: 27

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p49 -->

## 2.2.4 · define (segments->painter

> [!summary] Takeaway
> (define (segments->painter segment-list) (lambda (frame) (for-each (lambda (segment) (draw-line ((frame-coord-map frame) (start-segment segment)) ((frame-coord-map frame) (end-segment segment)))) segment-list)))

**Key:** (define (segments->painter segment-list) (lambda (frame) (for-each (lambda (segment) (draw-line ((frame-coord-map frame) (start-segment segment)) ((frame-coord-map frame) (end-segment segment)))) segment-list))) The source illustrates define (segments->painter.

<details><summary>Brief (verbatim)</summary>

- (define (segments->painter segment-list) (lambda (frame) (for-each (lambda (segment) (draw-line ((frame-coord-map frame) (start-segment segment)) ((frame-coord-map frame) (end-segment segment)))) segment-list)))

</details>

<details><summary>Full source</summary>

(define (segments->[[painter]] segment-[[list]])

  (lambda (frame)

    ([[for-each]]

     (lambda (segment)

       ([[draw-line]]

        (([[frame-coord-map]] frame) ([[start]]-segment segment))

        (([[frame-coord-map]] frame) ([[end-segment]] segment))))

     segment-[[list]])))

</details>

```scheme
(define (segments->painter segment-list)

  (lambda (frame)

    (for-each

     (lambda (segment)

       (draw-line

        ((frame-coord-map frame) (start-segment segment))

        ((frame-coord-map frame) (end-segment segment))))

     segment-list)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p50 -->

## 2.2.4 · The segments are

> [!summary] Takeaway
> The segments are given using coordinates with respect to the unit square.

**Key:** The segments are given using coordinates with respect to the unit square. For each segment in the list, the painter transforms the segment endpoints with the frame coordinate map and draws a line between the transformed points.

<details><summary>Brief (verbatim)</summary>

- The segments are given using coordinates with respect to the unit square.
- For each segment in the list, the painter transforms the segment endpoints with the frame coordinate map and draws a line between the transformed points.

</details>

<details><summary>Full source</summary>

The segments [[are]] [[given]] [[using]] coordinates with respect to the unit
square.  For each segment in the [[list]], the [[painter]] transforms the
segment endpoints with the frame coordinate [[map]] [[and]] draws a line
between the transformed points.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p51 -->

## 2.2.4 · Representing painters as

> [!summary] Takeaway
> Representing painters as procedures erects a powerful abstraction barrier in the picture language.

**Key:** Representing painters as procedures erects a powerful abstraction barrier in the picture language. We can create and intermix all sorts of primitive painters, based on a variety of graphics capabilities.

<details><summary>Brief (verbatim)</summary>

- Representing painters as procedures erects a powerful abstraction barrier in the picture language.
- We can create and intermix all sorts of primitive painters, based on a variety of graphics capabilities.

</details>

<details><summary>Full source</summary>

[[Representing]] [[painters]] as [[procedures]] erects a powerful abstraction
barrier in the picture language.  We can create [[and]] intermix
all sorts of primitive [[painters]], based on a variety of graphics
capabilities. The details of [[their]] implementation do not matter.  [[Any]]
procedure can serve as a [[painter]], provided that it takes a frame as
[[argument]] [[and]] draws something scaled to fit the frame. 28

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p52 -->

## 2.2.4 · Exercise 2.48

> [!summary] Takeaway
> Exercise 2.48.

**Key:** Exercise 2.48. A directed line segment in the plane can be represented as a pair of vectors – the vector running from the origin to the start-point of the segment, and the vector running from the origin to the end-point of the segment.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.48.
- A directed line segment in the plane can be represented as a pair of vectors – the vector running from the origin to the start-point of the segment, and the vector running from the origin to the end-point of the segment.

</details>

<details><summary>Full source</summary>

Exercise 2.48. A directed line segment in the
plane can be represented as a pair of vectors – the
vector [[running]] from the origin to the [[start]]-point of the segment, [[and]]
the vector [[running]] from the origin to the [[end-point]] of the segment.
[[Use]] [[your]] vector representation from exercise 2.46 to
define a representation for segments with a constructor [[make]]-segment [[and]] selectors [[start]]-segment [[and]] [[end-segment]] .

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p53 -->

## 2.2.4 · Exercise 2.49

> [!summary] Takeaway
> Exercise 2.49.

**Key:** Exercise 2.49. Use segments->painter to define the following primitive painters:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.49.
- Use segments->painter to define the following primitive painters:

</details>

<details><summary>Full source</summary>

Exercise 2.49. [[Use]] segments->[[painter]] to define the following primitive [[painters]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p54 -->

## 2.2.4 · The painter that

> [!summary] Takeaway
> The painter that draws the outline of the designated frame.

**Key:** The painter that draws the outline of the designated frame. The source illustrates the painter that.

<details><summary>Brief (verbatim)</summary>

- The painter that draws the outline of the designated frame.

</details>

<details><summary>Full source</summary>

a.  The [[painter]] that draws the [[outline]] of the designated frame.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p55 -->

## 2.2.4 · The painter that

> [!summary] Takeaway
> The painter that draws an “X” by connecting opposite corners of the frame.

**Key:** The painter that draws an “X” by connecting opposite corners of the frame. The source illustrates the painter that.

<details><summary>Brief (verbatim)</summary>

- The painter that draws an “X” by connecting opposite corners of the frame.

</details>

<details><summary>Full source</summary>

b.  The [[painter]] that draws an “X” by connecting opposite corners of
the frame.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p56 -->

## 2.2.4 · The painter that

> [!summary] Takeaway
> The painter that draws a diamond shape by connecting the midpoints of the sides of the frame.

**Key:** The painter that draws a diamond shape by connecting the midpoints of the sides of the frame. The source illustrates the painter that.

<details><summary>Brief (verbatim)</summary>

- The painter that draws a diamond shape by connecting the midpoints of the sides of the frame.

</details>

<details><summary>Full source</summary>

c.  The [[painter]] that draws a diamond shape by connecting the midpoints of
the sides of the frame.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p57 -->

## 2.2.4 · The wave painter

> [!summary] Takeaway
> The wave painter.

**Key:** The wave painter. The source illustrates the wave painter.

<details><summary>Brief (verbatim)</summary>

- The wave painter.

</details>

<details><summary>Full source</summary>

d.  The wave [[painter]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p58 -->

## 2.2.4 · An operation on

> [!summary] Takeaway
> An operation on painters (such as flip-vert or beside ) works by creating a painter that invokes the original painters with respect to frames derived from the argument frame.

**Key:** An operation on painters (such as flip-vert or beside ) works by creating a painter that invokes the original painters with respect to frames derived from the argument frame. Thus, for example, flip-vert doesn't have to know how a painter works in order to flip it – it just has to know how to turn a frame upside down: The flipped painter just uses the original painter, but in the inverted frame.

<details><summary>Brief (verbatim)</summary>

- An operation on painters (such as flip-vert or beside ) works by creating a painter that invokes the original painters with respect to frames derived from the argument frame.
- Thus, for example, flip-vert doesn't have to know how a painter works in order to flip it – it just has to know how to turn a frame upside down: The flipped painter just uses the original painter, but in the inverted frame.

</details>

<details><summary>Full source</summary>

An operation on [[painters]] (such as [[flip-vert]] or beside )
works by creating a [[painter]] that invokes the original [[painters]]
with respect to [[frames]] derived from the [[argument]] frame.
Thus, for example, [[flip-vert]] doesn't have to know [[how]] a [[painter]]
works in order to flip it – it [[just]] has to know [[how]] to turn a frame
upside down:
The flipped [[painter]] [[just]] uses the original [[painter]],
[[but]] in the inverted frame.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p59 -->

## 2.2.4 · Painter operations are

> [!summary] Takeaway
> Painter operations are based on the procedure transform-painter , which takes as arguments a painter and information on how to transform a frame and produces a new painter.

**Key:** Painter operations are based on the procedure transform-painter , which takes as arguments a painter and information on how to transform a frame and produces a new painter. The transformed painter, when called on a frame, transforms the frame and calls the original painter on the transformed frame.

<details><summary>Brief (verbatim)</summary>

- Painter operations are based on the procedure transform-painter , which takes as arguments a painter and information on how to transform a frame and produces a new painter.
- The transformed painter, when called on a frame, transforms the frame and calls the original painter on the transformed frame.

</details>

<details><summary>Full source</summary>

[[Painter]] operations [[are]] based on
the procedure [[transform-painter]] , which takes as arguments a [[painter]] [[and]]
information on [[how]] to transform a frame [[and]]
produces a new [[painter]].  The transformed [[painter]], when called on a frame,
transforms the frame [[and]]
[[calls]] the original [[painter]] on the transformed frame.
The arguments to [[transform-painter]] [[are]] points (represented as vectors)
that specify the corners of the new frame:
When mapped into
the frame, the first point specifies the new frame's origin
[[and]] the other [[two]] specify the ends of [[its]] edge vectors.
Thus, arguments [[within]] the
unit square specify a frame contained [[within]] the original frame.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p60 -->

## 2.2.4 · define (transform-painter painter

> [!summary] Takeaway
> (define (transform-painter painter origin corner1 corner2) (lambda (frame) (let ((m (frame-coord-map frame))) (let ((new-origin (m origin))) (painter (make-frame new-origin (sub-vect (m corner1) new-origin) (sub-vect (m corner2) new-origin)))))))

**Key:** (define (transform-painter painter origin corner1 corner2) (lambda (frame) (let ((m (frame-coord-map frame))) (let ((new-origin (m origin))) (painter (make-frame new-origin (sub-vect (m corner1) new-origin) (sub-vect (m corner2) new-origin))))))) The source illustrates define (transform-painter painter.

<details><summary>Brief (verbatim)</summary>

- (define (transform-painter painter origin corner1 corner2) (lambda (frame) (let ((m (frame-coord-map frame))) (let ((new-origin (m origin))) (painter (make-frame new-origin (sub-vect (m corner1) new-origin) (sub-vect (m corner2) new-origin)))))))

</details>

<details><summary>Full source</summary>

(define ([[transform-painter]] [[painter]] origin corner1 corner2)

  (lambda (frame)

    ([[let]] ((m ([[frame-coord-map]] frame)))

      ([[let]] ((new-origin (m origin)))

        ([[painter]]

         ([[make-frame]] new-origin

                     (sub-vect (m corner1) new-origin)

                     (sub-vect (m corner2) new-origin)))))))

</details>

```scheme
(define (transform-painter painter origin corner1 corner2)

  (lambda (frame)

    (let ((m (frame-coord-map frame)))

      (let ((new-origin (m origin)))

        (painter

         (make-frame new-origin

                     (sub-vect (m corner1) new-origin)

                     (sub-vect (m corner2) new-origin)))))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p61 -->

## 2.2.4 · Here's how

> [!summary] Takeaway
> Here's how to flip painter images vertically:

**Key:** Here's how to flip painter images vertically: The source illustrates here's how.

<details><summary>Brief (verbatim)</summary>

- Here's how to flip painter images vertically:

</details>

<details><summary>Full source</summary>

[[Here]]'s [[how]] to flip [[painter]] images vertically:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p62 -->

## 2.2.4 · define (flip-vert painter

> [!summary] Takeaway
> (define (flip-vert painter) (transform-painter painter (make-vect 0.0 1.0) ; new origin (make-vect 1.0 1.0) ; new end of edge1 (make-vect 0.0 0.0))) ; new end of edge2

**Key:** (define (flip-vert painter) (transform-painter painter (make-vect 0.0 1.0) ; new origin (make-vect 1.0 1.0) ; new end of edge1 (make-vect 0.0 0.0))) ; new end of edge2 The source illustrates define (flip-vert painter.

<details><summary>Brief (verbatim)</summary>

- (define (flip-vert painter) (transform-painter painter (make-vect 0.0 1.0) ; new origin (make-vect 1.0 1.0) ; new end of edge1 (make-vect 0.0 0.0))) ; new end of edge2

</details>

<details><summary>Full source</summary>

(define ([[flip-vert]] [[painter]])

  ([[transform-painter]] [[painter]]

                     ([[make-vect]] 0.0 1.0)   ; new origin

                     ([[make-vect]] 1.0 1.0)   ; new end of edge1

                     ([[make-vect]] 0.0 0.0))) ; new end of edge2

</details>

```scheme
(define (flip-vert painter)

  (transform-painter painter

                     (make-vect 0.0 1.0)   ; new origin

                     (make-vect 1.0 1.0)   ; new end of edge1

                     (make-vect 0.0 0.0))) ; new end of edge2
```

<!-- uri: book://sicp/ch2/sec2.2.4/p63 -->

## 2.2.4 · Using transform-painter , we

> [!summary] Takeaway
> Using transform-painter , we can easily define new transformations.

**Key:** Using transform-painter , we can easily define new transformations. For example, we can define a painter that shrinks its image to the upper-right quarter of the frame it is given:

<details><summary>Brief (verbatim)</summary>

- Using transform-painter , we can easily define new transformations.
- For example, we can define a painter that shrinks its image to the upper-right quarter of the frame it is given:

</details>

<details><summary>Full source</summary>

[[Using]] [[transform-painter]] , we can easily define new transformations.
For example, we can define a [[painter]] that shrinks [[its]] image to the
[[upper-right]] quarter of the frame it is [[given]]:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p64 -->

## 2.2.4 · define (shrink-to-upper-right painter

> [!summary] Takeaway
> (define (shrink-to-upper-right painter) (transform-painter painter (make-vect 0.5 0.5) (make-vect 1.0 0.5) (make-vect 0.5 1.0)))

**Key:** (define (shrink-to-upper-right painter) (transform-painter painter (make-vect 0.5 0.5) (make-vect 1.0 0.5) (make-vect 0.5 1.0))) The source illustrates define (shrink-to-upper-right painter.

<details><summary>Brief (verbatim)</summary>

- (define (shrink-to-upper-right painter) (transform-painter painter (make-vect 0.5 0.5) (make-vect 1.0 0.5) (make-vect 0.5 1.0)))

</details>

<details><summary>Full source</summary>

(define ([[shrink-to-upper-right]] [[painter]])

  ([[transform-painter]] [[painter]]

                     ([[make-vect]] 0.5 0.5)

                     ([[make-vect]] 1.0 0.5)

                     ([[make-vect]] 0.5 1.0)))

</details>

```scheme
(define (shrink-to-upper-right painter)

  (transform-painter painter

                     (make-vect 0.5 0.5)

                     (make-vect 1.0 0.5)

                     (make-vect 0.5 1.0)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p65 -->

## 2.2.4 · Other transformations rotate

> [!summary] Takeaway
> Other transformations rotate images counterclockwise by 90 degrees 29

**Key:** Other transformations rotate images counterclockwise by 90 degrees 29 The source illustrates other transformations rotate.

<details><summary>Brief (verbatim)</summary>

- Other transformations rotate images counterclockwise by 90 degrees 29

</details>

<details><summary>Full source</summary>

Other transformations rotate images counterclockwise by 90 degrees 29

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p66 -->

## 2.2.4 · define (rotate90 painter

> [!summary] Takeaway
> (define (rotate90 painter) (transform-painter painter (make-vect 1.0 0.0) (make-vect 1.0 1.0) (make-vect 0.0 0.0)))

**Key:** (define (rotate90 painter) (transform-painter painter (make-vect 1.0 0.0) (make-vect 1.0 1.0) (make-vect 0.0 0.0))) The source illustrates define (rotate90 painter.

<details><summary>Brief (verbatim)</summary>

- (define (rotate90 painter) (transform-painter painter (make-vect 1.0 0.0) (make-vect 1.0 1.0) (make-vect 0.0 0.0)))

</details>

<details><summary>Full source</summary>

(define (rotate90 [[painter]])

  ([[transform-painter]] [[painter]]

                     ([[make-vect]] 1.0 0.0)

                     ([[make-vect]] 1.0 1.0)

                     ([[make-vect]] 0.0 0.0)))

</details>

```scheme
(define (rotate90 painter)

  (transform-painter painter

                     (make-vect 1.0 0.0)

                     (make-vect 1.0 1.0)

                     (make-vect 0.0 0.0)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p67 -->

## 2.2.4 · or squash images

> [!summary] Takeaway
> or squash images towards the center of the frame: 30

**Key:** or squash images towards the center of the frame: 30 The source illustrates or squash images.

<details><summary>Brief (verbatim)</summary>

- or squash images towards the center of the frame: 30

</details>

<details><summary>Full source</summary>

or squash images towards the center of the frame: 30

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p68 -->

## 2.2.4 · define (squash-inwards painter

> [!summary] Takeaway
> (define (squash-inwards painter) (transform-painter painter (make-vect 0.0 0.0) (make-vect 0.65 0.35) (make-vect 0.35 0.65)))

**Key:** (define (squash-inwards painter) (transform-painter painter (make-vect 0.0 0.0) (make-vect 0.65 0.35) (make-vect 0.35 0.65))) The source illustrates define (squash-inwards painter.

<details><summary>Brief (verbatim)</summary>

- (define (squash-inwards painter) (transform-painter painter (make-vect 0.0 0.0) (make-vect 0.65 0.35) (make-vect 0.35 0.65)))

</details>

<details><summary>Full source</summary>

(define ([[squash-inwards]] [[painter]])

  ([[transform-painter]] [[painter]]

                     ([[make-vect]] 0.0 0.0)

                     ([[make-vect]] 0.65 0.35)

                     ([[make-vect]] 0.35 0.65)))

</details>

```scheme
(define (squash-inwards painter)

  (transform-painter painter

                     (make-vect 0.0 0.0)

                     (make-vect 0.65 0.35)

                     (make-vect 0.35 0.65)))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p69 -->

## 2.2.4 · Frame transformation is

> [!summary] Takeaway
> Frame transformation is also the key to defining means of combining two or more painters.

**Key:** Frame transformation is also the key to defining means of combining two or more painters. The beside procedure, for example, takes two painters, transforms them to paint in the left and right halves of an argument frame respectively, and produces a new, compound painter.

<details><summary>Brief (verbatim)</summary>

- Frame transformation is also the key to defining means of combining two or more painters.
- The beside procedure, for example, takes two painters, transforms them to paint in the left and right halves of an argument frame respectively, and produces a new, compound painter.

</details>

<details><summary>Full source</summary>

Frame transformation is also the key to
[[defining]] means of [[combining]] [[two]] or more [[painters]].
The beside procedure,
for example, takes [[two]] [[painters]], transforms them
to paint in the left [[and]] right halves of an [[argument]] frame respectively,
[[and]] produces a new, [[compound]] [[painter]].
When the [[compound]] [[painter]] is [[given]] a frame, it
[[calls]] the first transformed [[painter]] to paint in the left half of
the frame [[and]] [[calls]] the second transformed [[painter]] to paint in the
right half of the frame:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p70 -->

## 2.2.4 · define (beside painter1

> [!summary] Takeaway
> (define (beside painter1 painter2) (let ((split-point (make-vect 0.5 0.0))) (let ((paint-left (transform-painter painter1 (make-vect 0.0 0.0) split-point (make-vect 0.0 1.0))) (paint-right (transform-painter painter2 split-point (make-vect 1.0 0.0) (make-vect 0.5 1.0)))) (lambda (frame) (paint-left frame) (paint-right frame)))))

**Key:** (define (beside painter1 painter2) (let ((split-point (make-vect 0.5 0.0))) (let ((paint-left (transform-painter painter1 (make-vect 0.0 0.0) split-point (make-vect 0.0 1.0))) (paint-right (transform-painter painter2 split-point (make-vect 1.0 0.0) (make-vect 0.5 1.0)))) (lambda (frame) (paint-left frame) (paint-right frame))))) The source illustrates define (beside painter1.

<details><summary>Brief (verbatim)</summary>

- (define (beside painter1 painter2) (let ((split-point (make-vect 0.5 0.0))) (let ((paint-left (transform-painter painter1 (make-vect 0.0 0.0) split-point (make-vect 0.0 1.0))) (paint-right (transform-painter painter2 split-point (make-vect 1.0 0.0) (make-vect 0.5 1.0)))) (lambda (frame) (paint-left frame) (paint-right frame)))))

</details>

<details><summary>Full source</summary>

(define (beside painter1 painter2)

  ([[let]] ((split-point ([[make-vect]] 0.5 0.0)))

    ([[let]] (([[paint-left]]

           ([[transform-painter]] painter1

                              ([[make-vect]] 0.0 0.0)

                              split-point

                              ([[make-vect]] 0.0 1.0)))

          (paint-right

           ([[transform-painter]] painter2

                              split-point

                              ([[make-vect]] 1.0 0.0)

                              ([[make-vect]] 0.5 1.0))))

      (lambda (frame)

        ([[paint-left]] frame)

        (paint-right frame)))))

</details>

```scheme
(define (beside painter1 painter2)

  (let ((split-point (make-vect 0.5 0.0)))

    (let ((paint-left

           (transform-painter painter1

                              (make-vect 0.0 0.0)

                              split-point

                              (make-vect 0.0 1.0)))

          (paint-right

           (transform-painter painter2

                              split-point

                              (make-vect 1.0 0.0)

                              (make-vect 0.5 1.0))))

      (lambda (frame)

        (paint-left frame)

        (paint-right frame)))))
```

<!-- uri: book://sicp/ch2/sec2.2.4/p71 -->

## 2.2.4 · Observe how the

> [!summary] Takeaway
> Observe how the painter data abstraction, and in particular the representation of painters as procedures, makes beside easy to implement.

**Key:** Observe how the painter data abstraction, and in particular the representation of painters as procedures, makes beside easy to implement. The beside procedure need not know anything about the details of the component painters other than that each painter will draw something in its designated frame.

<details><summary>Brief (verbatim)</summary>

- Observe how the painter data abstraction, and in particular the representation of painters as procedures, makes beside easy to implement.
- The beside procedure need not know anything about the details of the component painters other than that each painter will draw something in its designated frame.

</details>

<details><summary>Full source</summary>

Observe [[how]] the [[painter]] [[data]] abstraction, [[and]] in particular the
representation of [[painters]] as [[procedures]], makes beside easy to
[[implement]].  The beside procedure need not know anything
about the details of the component [[painters]] other than that each
[[painter]] will [[draw]] something in [[its]] designated frame.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p72 -->

## 2.2.4 · Exercise 2.50

> [!summary] Takeaway
> Exercise 2.50.

**Key:** Exercise 2.50. Define the transformation flip-horiz , which flips painters horizontally, and transformations that rotate painters counterclockwise by 180 degrees and 270 degrees.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.50.
- Define the transformation flip-horiz , which flips painters horizontally, and transformations that rotate painters counterclockwise by 180 degrees and 270 degrees.

</details>

<details><summary>Full source</summary>

Exercise 2.50. Define the transformation [[flip-horiz]] , which flips
[[painters]] horizontally, [[and]] transformations that rotate
[[painters]] counterclockwise by 180 degrees [[and]] 270 degrees.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p73 -->

## 2.2.4 · Exercise 2.51

> [!summary] Takeaway
> Exercise 2.51.

**Key:** Exercise 2.51. Define the below operation for painters.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.51.
- Define the below operation for painters.

</details>

<details><summary>Full source</summary>

Exercise 2.51. Define the below operation for [[painters]]. Below takes [[two]]
[[painters]] as arguments.  The resulting [[painter]], [[given]] a frame,
draws with the first [[painter]] in the
bottom of the frame [[and]] with the second [[painter]] in the top.  Define below in [[two]] different ways – first by writing a procedure that is
analogous to the beside procedure [[given]] above, [[and]]
[[again]] in [[terms]] of beside [[and]] suitable
rotation operations (from exercise 2.50 ).

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p74 -->

## 2.2.4 · The picture language

> [!summary] Takeaway
> The picture language exercises some of the critical ideas we've introduced about abstraction with procedures and data.

**Key:** The picture language exercises some of the critical ideas we've introduced about abstraction with procedures and data. The fundamental data abstractions, painters, are implemented using procedural representations, which enables the language to handle different basic drawing capabilities in a uniform way.

<details><summary>Brief (verbatim)</summary>

- The picture language exercises some of the critical ideas we've introduced about abstraction with procedures and data.
- The fundamental data abstractions, painters, are implemented using procedural representations, which enables the language to handle different basic drawing capabilities in a uniform way.

</details>

<details><summary>Full source</summary>

The picture language [[exercises]] some of the critical ideas
we've introduced about abstraction with [[procedures]] [[and]] [[data]].  The
fundamental [[data]] abstractions, [[painters]], [[are]] implemented [[using]]
procedural representations, which enables the language to
handle different basic drawing capabilities in a uniform way.  The
means of combination satisfy the closure property, which permits us to
easily [[build]] up complex designs.  Finally, all the tools for
abstracting [[procedures]] [[are]] available to us for abstracting means of
combination for [[painters]].

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p75 -->

## 2.2.4 · We have also

> [!summary] Takeaway
> We have also obtained a glimpse of another crucial idea about languages and program design.

**Key:** We have also obtained a glimpse of another crucial idea about languages and program design. This is the approach of stratified design , the notion that a complex system should be structured as a sequence of levels that are described using a sequence of languages.

<details><summary>Brief (verbatim)</summary>

- We have also obtained a glimpse of another crucial idea about languages and program design.
- This is the approach of stratified design , the notion that a complex system should be structured as a sequence of levels that are described using a sequence of languages.

</details>

<details><summary>Full source</summary>

We have also obtained a glimpse of [[another]] crucial idea about
languages [[and]] program [[design]].  This is the approach of stratified
[[design]] , the notion that a complex system should be structured as a
sequence of levels that [[are]] described [[using]] a sequence of languages.
Each level is constructed by [[combining]] parts that [[are]] regarded as
primitive at that level, [[and]] the parts constructed at each level [[are]]
used as primitives at the [[next]] level.  The language used at each level
of a stratified [[design]] has primitives, means of combination, [[and]] means
of abstraction appropriate to that level of detail.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p76 -->

## 2.2.4 · Stratified design pervades

> [!summary] Takeaway
> Stratified design pervades the engineering of complex systems.

**Key:** Stratified design pervades the engineering of complex systems. For example, in computer engineering, resistors and transistors are combined (and described using a language of analog circuits) to produce parts such as and-gates and or-gates, which form the primitives of a language for digital-circuit design.

<details><summary>Brief (verbatim)</summary>

- Stratified design pervades the engineering of complex systems.
- For example, in computer engineering, resistors and transistors are combined (and described using a language of analog circuits) to produce parts such as and-gates and or-gates, which form the primitives of a language for digital-circuit design.

</details>

<details><summary>Full source</summary>

Stratified [[design]] pervades the engineering of complex systems.  For
example, in [[computer]] engineering, resistors [[and]] transistors [[are]]
combined ([[and]] described [[using]] a language of analog [[circuits]]) to
[[produce]] parts such as [[and-gates]] [[and]] or-gates, which form the
primitives of a language for [[digital-circuit]] [[design]]. 31 These parts [[are]] combined to [[build]]
processors, bus structures, [[and]] [[memory]] systems, which [[are]] in turn
combined to form [[computers]], [[using]] languages appropriate to [[computer]]
architecture.  [[Computers]] [[are]] combined to form distributed systems,
[[using]] languages appropriate for describing network interconnections,
[[and]] so on.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p77 -->

## 2.2.4 · As a tiny

> [!summary] Takeaway
> As a tiny example of stratification, our picture language uses primitive elements (primitive painters) that are created using a language that specifies points and lines to provide the lists of line segments for segments->painter , or the shading details for a painter like rogers .

**Key:** As a tiny example of stratification, our picture language uses primitive elements (primitive painters) that are created using a language that specifies points and lines to provide the lists of line segments for segments->painter , or the shading details for a painter like rogers . The bulk of our description of the picture language focused on combining these primitives, using geometric combiners such as beside and below .

<details><summary>Brief (verbatim)</summary>

- As a tiny example of stratification, our picture language uses primitive elements (primitive painters) that are created using a language that specifies points and lines to provide the lists of line segments for segments->painter , or the shading details for a painter like rogers .
- The bulk of our description of the picture language focused on combining these primitives, using geometric combiners such as beside and below .

</details>

<details><summary>Full source</summary>

As a tiny example of stratification, [[our]] picture language uses
primitive [[elements]] (primitive [[painters]]) that [[are]] created [[using]] a
language that specifies points [[and]] lines to provide the lists of line
segments for segments->[[painter]] , or the
shading details for a [[painter]] [[like]] [[rogers]] .  The bulk of [[our]]
description of the picture language focused on [[combining]] these
primitives, [[using]] geometric combiners such as beside [[and]] below .  We also worked at a higher level, regarding beside [[and]] below as primitives to be manipulated in a language whose
operations, such as [[square-of-four]] , capture common patterns of
[[combining]] geometric combiners.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p78 -->

## 2.2.4 · Stratified design helps

> [!summary] Takeaway
> Stratified design helps make programs robust , that is, it makes it likely that small changes in a specification will require correspondingly small changes in the program.

**Key:** Stratified design helps make programs robust , that is, it makes it likely that small changes in a specification will require correspondingly small changes in the program. For instance, suppose we wanted to change the image based on wave shown in figure 2.9 .

<details><summary>Brief (verbatim)</summary>

- Stratified design helps make programs robust , that is, it makes it likely that small changes in a specification will require correspondingly small changes in the program.
- For instance, suppose we wanted to change the image based on wave shown in figure 2.9 .

</details>

<details><summary>Full source</summary>

Stratified [[design]] helps [[make]] [[programs]] robust , that is, it makes
it likely that small changes in a specification will require
[[correspondingly]] small changes in the program.  For instance, [[suppose]]
we wanted to [[change]] the image based on wave shown in
[[figure]] 2.9 .  We could work at the lowest level
to [[change]] the detailed appearance of the wave element; we could
work at the middle level to [[change]] the way [[corner-split]] replicates the wave ; we could work at the highest level to
[[change]] [[how]] [[square-limit]] arranges the four copies of the corner.
In general, each level of a stratified [[design]] provides a different
vocabulary for expressing the characteristics of the system, [[and]] a
different kind of ability to [[change]] it.

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p79 -->

## 2.2.4 · Exercise 2.52

> [!summary] Takeaway
> Exercise 2.52.

**Key:** Exercise 2.52. Make changes to the square limit of wave shown in figure 2.9 by working at each of the levels described above.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.52.
- Make changes to the square limit of wave shown in figure 2.9 by working at each of the levels described above.

</details>

<details><summary>Full source</summary>

Exercise 2.52. [[Make]] changes to the square limit of wave shown in
[[figure]] 2.9 by working at each of the levels
described above.  In particular:

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p80 -->

## 2.2.4 · Add some segments

> [!summary] Takeaway
> Add some segments to the primitive wave painter of exercise 2.49 (to add a smile, for example).

**Key:** Add some segments to the primitive wave painter of exercise 2.49 (to add a smile, for example). The source illustrates add some segments.

<details><summary>Brief (verbatim)</summary>

- Add some segments to the primitive wave painter of exercise 2.49 (to add a smile, for example).

</details>

<details><summary>Full source</summary>

a.  [[Add]] some segments to the primitive wave [[painter]]
of exercise 2.49 (to [[add]] a smile, for example).

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p81 -->

## 2.2.4 · Change the pattern

> [!summary] Takeaway
> Change the pattern constructed by corner-split (for example, by using only one copy of the up-split and right-split images instead of two).

**Key:** Change the pattern constructed by corner-split (for example, by using only one copy of the up-split and right-split images instead of two). The source illustrates change the pattern.

<details><summary>Brief (verbatim)</summary>

- Change the pattern constructed by corner-split (for example, by using only one copy of the up-split and right-split images instead of two).

</details>

<details><summary>Full source</summary>

b.  [[Change]] the pattern constructed by [[corner-split]] (for example, by [[using]] only [[one]] copy of the [[up-split]] [[and]] [[right-split]] images [[instead]] of [[two]]).

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p82 -->

## 2.2.4 · Modify the version

> [!summary] Takeaway
> Modify the version of square-limit that uses square-of-four so as to assemble the corners in a different pattern.

**Key:** Modify the version of square-limit that uses square-of-four so as to assemble the corners in a different pattern. (For example, you might make the big Mr.

<details><summary>Brief (verbatim)</summary>

- Modify the version of square-limit that uses square-of-four so as to assemble the corners in a different pattern.
- (For example, you might make the big Mr.

</details>

<details><summary>Full source</summary>

c.  [[Modify]] the version of [[square-limit]] that uses [[square-of-four]] so as to [[assemble]] the corners in a different pattern.  (For example, [[you]]
might [[make]] the big Mr. [[Rogers]] look outward from each corner of the square.)

</details>

<!-- uri: book://sicp/ch2/sec2.2.4/p83 -->

## 2.2.4 · 6 The use

> [!summary] Takeaway
> 6 The use of the word “closure” here comes from abstract algebra, where a set of elements is said to be closed under an operation if applying the operation to elements in the set produces an element that is again an element of the set.

**Key:** 6 The use of the word “closure” here comes from abstract algebra, where a set of elements is said to be closed under an operation if applying the operation to elements in the set produces an element that is again an element of the set. The Lisp community also (unfortunately) uses the word “closure” to describe a totally unrelated concept: A closure is an implementation technique for representing procedures with free variables.

<details><summary>Brief (verbatim)</summary>

- 6 The use of the word “closure” here comes from abstract algebra, where a set of elements is said to be closed under an operation if applying the operation to elements in the set produces an element that is again an element of the set.
- The Lisp community also (unfortunately) uses the word “closure” to describe a totally unrelated concept: A closure is an implementation technique for representing procedures with free variables.

</details>

<details><summary>Full source</summary>

6 The [[use]] of the word “closure” [[here]] comes from [[abstract]] algebra,
where a set of [[elements]] is said to be closed under an operation if
[[applying]] the operation to [[elements]] in the set produces an element that
is [[again]] an element of the set.  The [[Lisp]] community
also ([[unfortunately]]) uses the word “closure” to [[describe]] a totally unrelated
concept: A closure is an implementation technique for [[representing]]
[[procedures]] with free variables.  We do not [[use]] the word “closure” in
this second sense in this [[book]]. 7 The notion that a means of combination should satisfy closure is a straightforward idea.
[[Unfortunately]], the [[data]] combiners provided in many popular programming
languages do not satisfy closure, or [[make]] closure cumbersome to
exploit.  In [[Fortran]] or Basic, [[one]] typically combines [[data]] [[elements]] by
assembling them into arrays – [[but]] [[one]] cannot form arrays whose
[[elements]] [[are]] themselves arrays. [[Pascal]] [[and]] C admit structures whose
[[elements]] [[are]] structures.  However, this requires that the programmer
manipulate pointers explicitly, [[and]] adhere to the restriction that
each field of a structure can contain only [[elements]] of a prespecified form.
[[Unlike]]
[[Lisp]] with [[its]] [[pairs]], these languages have no [[built-in]] [[general-purpose]]
glue that makes it easy to manipulate [[compound]] [[data]] in a uniform way.
This limitation lies behind [[Alan Perlis]]'s comment in [[his]] foreword to
this [[book]]: “In [[Pascal]] the plethora of declarable [[data]] structures
induces a specialization [[within]] functions that inhibits [[and]] penalizes
casual cooperation.  It is [[better]] to have 100 functions operate on [[one]]
[[data]] structure than to have 10 functions operate on 10 [[data]]
structures.” 8 In this [[book]], we [[use]] [[list]] to mean a chain of
[[pairs]] terminated by the end-of-[[list]] marker.  In [[contrast]], the term [[list]] structure refers to [[any]] [[data]] structure made out of [[pairs]],
not [[just]] to lists. 9 [[Since]] nested applications of car [[and]] cdr [[are]] cumbersome to [[write]], [[Lisp]] dialects provide abbreviations for
them – for instance, (cadr ⟨arg⟩) = (car (cdr ⟨arg⟩)) The names of all such [[procedures]] [[start]] with c [[and]] end with r .  Each a between them stands for a car operation [[and]]
each d for a cdr operation, to be applied in the same order
in which [[they]] appear in the name.  The names car [[and]] cdr persist because simple combinations [[like]] cadr [[are]]
pronounceable. 10 It's remarkable [[how]] much energy in the
standardization of [[Lisp]] dialects has been dissipated in arguments that
[[are]] literally over nothing: Should nil be an ordinary name?
Should the value of nil be a symbol?  Should it be a [[list]]?
Should it be a pair? In [[Scheme]], nil is an ordinary name,
which we [[use]] in this [[section]] as a variable whose value is
the end-of-[[list]] marker ([[just]] as true is an ordinary variable
that has a true value).  Other dialects of
[[Lisp]], including [[Common Lisp]], treat nil as a special symbol.  The authors of this [[book]], who have endured too many language
standardization brawls, would [[like]] to avoid the entire issue.  [[Once]] we
have introduced quotation in [[section]] 2.3 , we will
denote the [[empty]] [[list]] as '() [[and]] dispense with the
variable nil entirely. 11 To define f [[and]] g [[using]] lambda we would [[write]] (define f (lambda (x y . z) body )) (define g (lambda w body )) 12 [[Scheme]]
standardly provides a [[map]] procedure that is more general
than the [[one]] described [[here]].
This more general [[map]] takes a procedure of n arguments, together with n lists, [[and]]
applies the procedure to all the first [[elements]] of
the lists, all the second [[elements]] of the lists, [[and]] so on,
returning a [[list]] of the results.  For example: ([[map]] + ([[list]] 1 2 3) ([[list]] 40 50 60) ([[list]] 700 800 900)) (741 852 963) ([[map]] (lambda (x y) (+ x (* 2 y))) ([[list]] 1 2 3) ([[list]] 4 5 6)) (9 12 15) 13 The order of the
first [[two]] clauses in the cond matters, [[since]] the [[empty]] [[list]]
satisfies null? [[and]] also is not a pair. 14 This is, in fact, precisely the fringe procedure from
exercise 2.28 .  [[Here]] we've renamed it to emphasize that
it is [[part]] of a family of general sequence-manipulation [[procedures]]. 15 [[Richard]] Waters (1979)
developed a program that automatically analyzes traditional [[Fortran]]
[[programs]], viewing them in [[terms]] of maps, filters, [[and]] accumulations.
He found that fully 90 percent of the code in the [[Fortran]] Scientific
Subroutine Package fits neatly into this paradigm.  [[One]] of the reasons
for the success of [[Lisp]] as a programming language is that lists
provide a standard medium for expressing [[ordered]] [[collections]] so that
[[they]] can be manipulated [[using]] [[higher-order]] operations.  The
programming language APL owes much of [[its]] power [[and]] appeal to a
similar choice. In APL all [[data]] [[are]] represented as arrays, [[and]] there is a
universal [[and]] convenient set of generic operators for all sorts of
array operations. 16 [[According]] to Knuth (1981), this [[rule]] was formulated by W. G. [[Horner]] early in the nineteenth century, [[but]] the method was
[[actually]] used by [[Newton]] over a hundred years [[earlier]].  [[Horner]]'s [[rule]]
evaluates the [[polynomial]] [[using]] fewer additions [[and]] multiplications
than [[does]] the straightforward method of first [[computing]] a n x n ,
then adding a n -1 x n -1 , [[and]] so on.  In fact, it is possible to
prove that [[any]] [[algorithm]] for evaluating arbitrary [[polynomials]] must [[use]]
at least as many additions [[and]] multiplications as [[does]] [[Horner]]'s [[rule]],
[[and]] thus [[Horner]]'s [[rule]] is an optimal [[algorithm]] for [[polynomial]]
[[evaluation]].  This was proved (for the number of additions) by A. M. Ostrowski in a 1954 paper that essentially founded the modern
study of optimal [[algorithms]].  The analogous statement for
multiplications was proved by V. Y. Pan in 1966.  The [[book]] by Borodin
[[and]] Munro (1975) provides an overview of these [[and]] other results about
optimal [[algorithms]]. 17 This definition uses the
extended version of [[map]] described in footnote 12 . 18 This approach to nested mappings was shown
to us by [[David Turner]], whose languages KRC [[and]] Miranda provide elegant
formalisms for [[dealing]] with these constructs.  The examples in this
[[section]] ([[see]] also exercise 2.42 ) [[are]] adapted from Turner
1981.  In [[section]] 3.5.3 , we'll [[see]] [[how]] this
approach generalizes to infinite [[sequences]]. 19 We're
[[representing]] a pair [[here]] as a [[list]] of [[two]] [[elements]] [[rather]] than as a
[[Lisp]] pair.  Thus, the “pair” ( i , j ) is represented as ([[list]] i
j) , not ([[cons]] i j) . 20 The set S - x is the set of all [[elements]]
of S , excluding x . 21 Semicolons in [[Scheme]] code [[are]] used to
introduce comments .  Everything from the semicolon to the end of
the line is ignored by the interpreter.  In this [[book]] we [[don]]'t [[use]]
many comments; we [[try]] to [[make]] [[our]] [[programs]] self-documenting by [[using]]
descriptive names. 22 The picture language is based on the language [[Peter]] [[Henderson]] created to construct
images [[like]] M.C. Escher's “Square Limit” woodcut ([[see]] [[Henderson]] 1982).
The woodcut incorporates a
repeated scaled pattern, similar to the arrangements drawn [[using]]
the [[square-limit]] procedure in this [[section]]. 23 William Barton [[Rogers]] (1804-1882) was the founder [[and]] first president
of [[MIT]].  A geologist [[and]] talented teacher, he taught at William [[and]]
[[Mary]] College [[and]] at the University of Virginia.  In 1859 he moved to
[[Boston]], where he had more time for research, worked on a plan
for [[establishing]] a “polytechnic institute,” [[and]] served as
Massachusetts's first State Inspector of Gas Meters. When [[MIT]] was established in 1861, [[Rogers]] was elected [[its]] first
president.  [[Rogers]] espoused an ideal of “useful learning” that was
different from the university education of the time, with [[its]]
overemphasis on the classics, which, as he wrote, “stand in the way of
the broader, higher [[and]] more practical instruction [[and]] discipline of
the natural [[and]] social sciences.”  This education was likewise to be
different from narrow trade-school education.  In [[Rogers]]'s words: The world-enforced distinction between the practical [[and]] the
scientific worker is utterly futile, [[and]] the whole experience of
modern times has demonstrated [[its]] utter worthlessness. [[Rogers]] served as president of [[MIT]] until 1870, when he resigned due to
ill health.  In 1878 the second president of [[MIT]], [[John]] Runkle,
resigned under the pressure of a financial crisis brought on by the
Panic of 1873 [[and]] strain of fighting off attempts by Harvard to take
over [[MIT]].  [[Rogers]] returned to hold the office of president until
1881. [[Rogers]] collapsed [[and]] died while addressing [[MIT]]'s graduating class at
the commencement [[exercises]] of 1882.  Runkle [[quoted]] [[Rogers]]'s last
words in a memorial [[address]] delivered that same year: “As I stand [[here]] today [[and]] [[see]] what the Institute is, ... I [[call]]
to mind the beginnings of science.  I remember [[one]] hundred [[and]] fifty
years ago Stephen Hales published a pamphlet on the subject of
illuminating gas, in which he stated that [[his]] researches had
demonstrated that 128 grains of bituminous coal – ” “Bituminous coal,” these were [[his]] last words on earth.  [[Here]] he bent
forward, as if consulting some notes on the table [[before]] him, then
slowly regaining an erect position, threw up [[his]] hands, [[and]] was
translated from the scene of [[his]] earthly labors [[and]] triumphs to “the
tomorrow of death,” where the mysteries of life [[are]] solved, [[and]] the
disembodied spirit finds unending satisfaction in contemplating the
new [[and]] still unfathomable mysteries of the infinite future. In the words of  Francis A. Walker ([[MIT]]'s third president): All [[his]] life he had borne himself most faithfully [[and]] heroically, [[and]]
he died as so good a knight would [[surely]] have wished, in harness, at
[[his]] post, [[and]] in the very [[part]] [[and]] act of public duty. 24 Equivalently, we could
[[write]] (define [[flipped-pairs]] ([[square-of-four]] identity [[flip-vert]] identity [[flip-vert]])) 25 Rotate180 rotates a [[painter]] by 180 degrees ([[see]] exercise 2.50 ).
[[Instead]] of rotate180 we could say (compose [[flip-vert]] [[flip-horiz]]) , [[using]]
the compose procedure from exercise 1.42 . 26 [[Frame-coord-map]] uses
the vector operations described in exercise 2.46 below, which we
assume have been implemented [[using]] some representation for vectors.
Because of [[data]] abstraction, it doesn't matter what this vector
representation is, so long as the vector operations behave correctly. 27 Segments-[[painter]] uses the representation for line
segments described in exercise 2.48 below.
It also uses the [[for-each]] procedure described in exercise 2.23 . 28 For example, the [[rogers]] [[painter]] of
[[figure]] 2.11 was constructed from a gray-level image.
For each point in a [[given]] frame,
the [[rogers]] [[painter]] determines the point in the image that is mapped to it
under the frame coordinate [[map]], [[and]] shades it
[[accordingly]].  By allowing different types of [[painters]], we [[are]] capitalizing on the
[[abstract]] [[data]] idea discussed in [[section]] 2.1.3 , where we
argued that a [[rational-number]] representation could be anything at all that
satisfies an appropriate condition.  [[Here]] we're [[using]] the fact that a
[[painter]] can be implemented in [[any]] way at all, so long as it draws
something in the designated frame.  [[Section]] 2.1.3 also
showed [[how]] [[pairs]] could be implemented as [[procedures]].  [[Painters]] [[are]] [[our]]
second example of a procedural representation for [[data]]. 29 Rotate90 is a pure rotation only for square
[[frames]], because it also stretches [[and]] shrinks the image to fit into
the rotated frame. 30 The diamond-shaped images in figures 2.10 [[and]] 2.11 were created with [[squash-inwards]] applied to wave [[and]] [[rogers]] . 31 [[Section]] 3.3.4 describes [[one]] such language.

</details>

<!-- uri: book://sicp/ch2/sec2.3/p1 -->

## 2.3 · All the compound

> [!summary] Takeaway
> All the compound data objects we have used so far were constructed ultimately from numbers.

**Key:** All the compound data objects we have used so far were constructed ultimately from numbers. In this section we extend the representational capability of our language by introducing the ability to work with arbitrary symbols as data.

<details><summary>Brief (verbatim)</summary>

- All the compound data objects we have used so far were constructed ultimately from numbers.
- In this section we extend the representational capability of our language by introducing the ability to work with arbitrary symbols as data.

</details>

<details><summary>Full source</summary>

All the [[compound]] [[data]] [[objects]] we have used so far were constructed
ultimately from [[numbers]].  In this [[section]] we [[extend]] the representational
capability of [[our]] language by introducing the ability to work with
arbitrary symbols as [[data]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p1 -->

## 2.3.1 · If we can

> [!summary] Takeaway
> If we can form compound data using symbols, we can have lists such as

**Key:** If we can form compound data using symbols, we can have lists such as The source illustrates if we can.

<details><summary>Brief (verbatim)</summary>

- If we can form compound data using symbols, we can have lists such as

</details>

<details><summary>Full source</summary>

If we can form [[compound]] [[data]] [[using]] symbols, we can have lists such as

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p2 -->

## 2.3.1 · a b c

> [!summary] Takeaway
> (a b c d) (23 45 17) ((Norah 12) (Molly 9) (Anna 7) (Lauren 6) (Charlotte 4))

**Key:** (a b c d) (23 45 17) ((Norah 12) (Molly 9) (Anna 7) (Lauren 6) (Charlotte 4)) The source illustrates a b c.

<details><summary>Brief (verbatim)</summary>

- (a b c d) (23 45 17) ((Norah 12) (Molly 9) (Anna 7) (Lauren 6) (Charlotte 4))

</details>

<details><summary>Full source</summary>

(a b c d)

(23 45 17)

((Norah 12) (Molly 9) ([[Anna]] 7) (Lauren 6) ([[Charlotte]] 4))

</details>

```scheme
(a b c d)

(23 45 17)

((Norah 12) (Molly 9) (Anna 7) (Lauren 6) (Charlotte 4))
```

<!-- uri: book://sicp/ch2/sec2.3.1/p3 -->

## 2.3.1 · Lists containing symbols

> [!summary] Takeaway
> Lists containing symbols can look just like the expressions of our language:

**Key:** Lists containing symbols can look just like the expressions of our language: The source illustrates lists containing symbols.

<details><summary>Brief (verbatim)</summary>

- Lists containing symbols can look just like the expressions of our language:

</details>

<details><summary>Full source</summary>

Lists containing symbols can look [[just]] [[like]] the expressions of [[our]]
language:

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p4 -->

## 2.3.1 · 23 45) (+ x

> [!summary] Takeaway
> (* (+ 23 45) (+ x 9)) (define (fact n) (if (= n 1) 1 (* n (fact (- n 1)))))

**Key:** (* (+ 23 45) (+ x 9)) (define (fact n) (if (= n 1) 1 (* n (fact (- n 1))))) The source illustrates 23 45) (+ x.

<details><summary>Brief (verbatim)</summary>

- (* (+ 23 45) (+ x 9)) (define (fact n) (if (= n 1) 1 (* n (fact (- n 1)))))

</details>

<details><summary>Full source</summary>

(* (+ 23 45) (+ x 9))


(define (fact n) (if (= n 1) 1 (* n (fact (- n 1)))))

</details>

```scheme
(* (+ 23 45) (+ x 9))


(define (fact n) (if (= n 1) 1 (* n (fact (- n 1)))))
```

<!-- uri: book://sicp/ch2/sec2.3.1/p5 -->

## 2.3.1 · In order to

> [!summary] Takeaway
> In order to manipulate symbols we need a new element in our language: the ability to quote a data object.

**Key:** In order to manipulate symbols we need a new element in our language: the ability to quote a data object. Suppose we want to construct the list (a b) .

<details><summary>Brief (verbatim)</summary>

- In order to manipulate symbols we need a new element in our language: the ability to quote a data object.
- Suppose we want to construct the list (a b) .

</details>

<details><summary>Full source</summary>

In order to manipulate symbols we need a new element in [[our]] language:
the ability to quote a [[data]] object.  [[Suppose]] we want to
construct the [[list]] (a b) .  We can't accomplish this with ([[list]] a b) , because this expression constructs
a [[list]] of the values of a [[and]] b [[rather]] than
the symbols themselves.  This issue is well known in the context of natural languages, where words [[and]] sentences may be regarded [[either]] as
semantic entities or as character strings (syntactic entities).  The
common practice in natural languages is to [[use]] quotation marks to
indicate that a word or a sentence is to be treated literally as a
string of characters.  For instance, the first letter of “[[John]]” is
[[clearly]] “J.”  If we tell somebody “say [[your]] name aloud,” we expect
to hear that person's name.  However, if we tell somebody “say `[[your]]
name' aloud,” we expect to hear the words “[[your]] name.”  [[Note]] that
we [[are]] forced to nest quotation marks to [[describe]] what somebody [[else]]
might say. 32

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p6 -->

## 2.3.1 · We can follow

> [!summary] Takeaway
> We can follow this same practice to identify lists and symbols that are to be treated as data objects rather than as expressions to be evaluated.

**Key:** We can follow this same practice to identify lists and symbols that are to be treated as data objects rather than as expressions to be evaluated. However, our format for quoting differs from that of natural languages in that we place a quotation mark (traditionally, the single quote symbol ' ) only at the beginning of the object to be quoted.

<details><summary>Brief (verbatim)</summary>

- We can follow this same practice to identify lists and symbols that are to be treated as data objects rather than as expressions to be evaluated.
- However, our format for quoting differs from that of natural languages in that we place a quotation mark (traditionally, the single quote symbol ' ) only at the beginning of the object to be quoted.

</details>

<details><summary>Full source</summary>

We can follow this same practice to identify lists [[and]] symbols that [[are]]
to be treated as [[data]] [[objects]] [[rather]] than as expressions to be
evaluated.  However, [[our]] format for quoting differs from that of
natural languages in that we place a quotation mark (traditionally,
the single quote symbol ' ) only at the beginning of the object
to be [[quoted]].  We can [[get]] away with this in [[Scheme]] syntax because we
rely on blanks [[and]] parentheses to delimit [[objects]].  Thus, the meaning
of the single quote character is to quote the [[next]] object. 33

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p7 -->

## 2.3.1 · Now we can

> [!summary] Takeaway
> Now we can distinguish between symbols and their values:

**Key:** Now we can distinguish between symbols and their values: The source illustrates now we can.

<details><summary>Brief (verbatim)</summary>

- Now we can distinguish between symbols and their values:

</details>

<details><summary>Full source</summary>

Now we can distinguish between symbols [[and]] [[their]] values:

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p8 -->

## 2.3.1 · define a 1

> [!summary] Takeaway
> (define a 1) (define b 2) (list a b) (1 2) (list 'a 'b) (a b) (list 'a b) (a 2)

**Key:** (define a 1) (define b 2) (list a b) (1 2) (list 'a 'b) (a b) (list 'a b) (a 2) The source illustrates define a 1.

<details><summary>Brief (verbatim)</summary>

- (define a 1) (define b 2) (list a b) (1 2) (list 'a 'b) (a b) (list 'a b) (a 2)

</details>

<details><summary>Full source</summary>

(define a 1)


(define b 2)


([[list]] a b)
(1 2)


([[list]] 'a 'b)
(a b)


([[list]] 'a b)
(a 2)

</details>

```scheme
(define a 1)


(define b 2)


(list a b)
(1 2)


(list 'a 'b)
(a b)


(list 'a b)
(a 2)
```

<!-- uri: book://sicp/ch2/sec2.3.1/p9 -->

## 2.3.1 · Quotation also allows

> [!summary] Takeaway
> Quotation also allows us to type in compound objects, using the conventional printed representation for lists: 34

**Key:** Quotation also allows us to type in compound objects, using the conventional printed representation for lists: 34 The source illustrates quotation also allows.

<details><summary>Brief (verbatim)</summary>

- Quotation also allows us to type in compound objects, using the conventional printed representation for lists: 34

</details>

<details><summary>Full source</summary>

Quotation also allows us to [[type]] in [[compound]] [[objects]], [[using]] the
conventional printed representation for lists: 34

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p10 -->

## 2.3.1 · car '(a b

> [!summary] Takeaway
> (car '(a b c)) a (cdr '(a b c)) (b c)

**Key:** (car '(a b c)) a (cdr '(a b c)) (b c) The source illustrates car '(a b.

<details><summary>Brief (verbatim)</summary>

- (car '(a b c)) a (cdr '(a b c)) (b c)

</details>

<details><summary>Full source</summary>

(car '(a b c))
a


(cdr '(a b c))
(b c)

</details>

```scheme
(car '(a b c))
a


(cdr '(a b c))
(b c)
```

<!-- uri: book://sicp/ch2/sec2.3.1/p11 -->

## 2.3.1 · In keeping with

> [!summary] Takeaway
> In keeping with this, we can obtain the empty list by evaluating '() , and thus dispense with the variable nil .

**Key:** In keeping with this, we can obtain the empty list by evaluating '() , and thus dispense with the variable nil . The source illustrates in keeping with.

<details><summary>Brief (verbatim)</summary>

- In keeping with this, we can obtain the empty list by evaluating '() , and thus dispense with the variable nil .

</details>

<details><summary>Full source</summary>

In keeping with this, we can obtain the [[empty]] [[list]] by evaluating '() , [[and]] thus dispense with the variable nil .

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p12 -->

## 2.3.1 · One additional primitive

> [!summary] Takeaway
> One additional primitive used in manipulating symbols is eq? , which takes two symbols as arguments and tests whether they are the same.

**Key:** One additional primitive used in manipulating symbols is eq? , which takes two symbols as arguments and tests whether they are the same. 35 Using eq? , we can implement a useful procedure called memq .

<details><summary>Brief (verbatim)</summary>

- One additional primitive used in manipulating symbols is eq? , which takes two symbols as arguments and tests whether they are the same.
- 35 Using eq? , we can implement a useful procedure called memq .

</details>

<details><summary>Full source</summary>

[[One]] [[additional]] primitive used in manipulating symbols is eq? ,
which takes [[two]] symbols as arguments [[and]] tests whether [[they]] [[are]] the
same. 35 [[Using]] eq? ,
we can [[implement]] a useful procedure called memq .  This takes [[two]]
arguments, a symbol [[and]] a [[list]].  If the symbol is not contained in the
[[list]] (i.e., is not eq? to [[any]] item in the [[list]]), then memq returns false.  [[Otherwise]], it returns the sublist of
the [[list]] beginning with the first occurrence of the symbol:

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p13 -->

## 2.3.1 · define (memq item

> [!summary] Takeaway
> (define (memq item x) (cond ((null? x) false) ((eq? item (car x)) x) (else (memq item (cdr x)))))

**Key:** (define (memq item x) (cond ((null? x) false) ((eq? item (car x)) x) (else (memq item (cdr x))))) The source illustrates define (memq item.

<details><summary>Brief (verbatim)</summary>

- (define (memq item x) (cond ((null? x) false) ((eq? item (car x)) x) (else (memq item (cdr x)))))

</details>

<details><summary>Full source</summary>

(define (memq item x)

  (cond ((null? x) false)

        ((eq? item (car x)) x)

        ([[else]] (memq item (cdr x)))))

</details>

```scheme
(define (memq item x)

  (cond ((null? x) false)

        ((eq? item (car x)) x)

        (else (memq item (cdr x)))))
```

<!-- uri: book://sicp/ch2/sec2.3.1/p14 -->

## 2.3.1 · For example, the

> [!summary] Takeaway
> For example, the value of

**Key:** For example, the value of The source illustrates for example, the.

<details><summary>Brief (verbatim)</summary>

- For example, the value of

</details>

<details><summary>Full source</summary>

For example, the value of

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p15 -->

## 2.3.1 · memq 'apple '(pear

> [!summary] Takeaway
> (memq 'apple '(pear banana prune))

**Key:** (memq 'apple '(pear banana prune)) The source illustrates memq 'apple '(pear.

<details><summary>Brief (verbatim)</summary>

- (memq 'apple '(pear banana prune))

</details>

<details><summary>Full source</summary>

(memq 'apple '(pear banana prune))

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p16 -->

## 2.3.1 · is false, whereas

> [!summary] Takeaway
> is false, whereas the value of

**Key:** is false, whereas the value of The source illustrates is false, whereas.

<details><summary>Brief (verbatim)</summary>

- is false, whereas the value of

</details>

<details><summary>Full source</summary>

is false, [[whereas]] the value of

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p17 -->

## 2.3.1 · memq 'apple '(x

> [!summary] Takeaway
> (memq 'apple '(x (apple sauce) y apple pear))

**Key:** (memq 'apple '(x (apple sauce) y apple pear)) The source illustrates memq 'apple '(x.

<details><summary>Brief (verbatim)</summary>

- (memq 'apple '(x (apple sauce) y apple pear))

</details>

<details><summary>Full source</summary>

(memq 'apple '(x (apple sauce) y apple pear))

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p18 -->

## 2.3.1 · is (apple pear

> [!summary] Takeaway
> is (apple pear) .

**Key:** is (apple pear) . The source illustrates is (apple pear.

<details><summary>Brief (verbatim)</summary>

- is (apple pear) .

</details>

<details><summary>Full source</summary>

is (apple pear) .

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p19 -->

## 2.3.1 · Exercise 2.53

> [!summary] Takeaway
> Exercise 2.53.

**Key:** Exercise 2.53. What would the interpreter print in response to evaluating each of the following expressions?

<details><summary>Brief (verbatim)</summary>

- Exercise 2.53.
- What would the interpreter print in response to evaluating each of the following expressions?

</details>

<details><summary>Full source</summary>

Exercise 2.53. What would the interpreter print in response to evaluating each of the
following expressions?

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p20 -->

## 2.3.1 · list 'a 'b

> [!summary] Takeaway
> (list 'a 'b 'c) (list (list 'george)) (cdr '((x1 x2) (y1 y2))) (cadr '((x1 x2) (y1 y2))) (pair? (car '(a short list))) (memq 'red '((red shoes) (blue socks))) (memq 'red '(red shoes blue socks))

**Key:** (list 'a 'b 'c) (list (list 'george)) (cdr '((x1 x2) (y1 y2))) (cadr '((x1 x2) (y1 y2))) (pair? (car '(a short list))) (memq 'red '((red shoes) (blue socks))) (memq 'red '(red shoes blue socks)) The source illustrates list 'a 'b.

<details><summary>Brief (verbatim)</summary>

- (list 'a 'b 'c) (list (list 'george)) (cdr '((x1 x2) (y1 y2))) (cadr '((x1 x2) (y1 y2))) (pair? (car '(a short list))) (memq 'red '((red shoes) (blue socks))) (memq 'red '(red shoes blue socks))

</details>

<details><summary>Full source</summary>

([[list]] 'a 'b 'c)


([[list]] ([[list]] 'george))

(cdr '((x1 x2) (y1 y2)))


(cadr '((x1 x2) (y1 y2)))

(pair? (car '(a short [[list]])))

(memq 'red '((red shoes) (blue socks)))


(memq 'red '(red shoes blue socks))

</details>

```scheme
(list 'a 'b 'c)


(list (list 'george))

(cdr '((x1 x2) (y1 y2)))


(cadr '((x1 x2) (y1 y2)))

(pair? (car '(a short list)))

(memq 'red '((red shoes) (blue socks)))


(memq 'red '(red shoes blue socks))
```

<!-- uri: book://sicp/ch2/sec2.3.1/p21 -->

## 2.3.1 · Exercise 2.54

> [!summary] Takeaway
> Exercise 2.54.

**Key:** Exercise 2.54. Two lists are said to be equal? if they contain equal elements arranged in the same order.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.54.
- Two lists are said to be equal? if they contain equal elements arranged in the same order.

</details>

<details><summary>Full source</summary>

Exercise 2.54. [[Two]] lists [[are]] said to be equal? if [[they]] contain equal [[elements]]
arranged in the same order.  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p22 -->

## 2.3.1 · equal? '(this is

> [!summary] Takeaway
> (equal? '(this is a list) '(this is a list))

**Key:** (equal? '(this is a list) '(this is a list)) The source illustrates equal? '(this is.

<details><summary>Brief (verbatim)</summary>

- (equal? '(this is a list) '(this is a list))

</details>

<details><summary>Full source</summary>

(equal? '(this is a [[list]]) '(this is a [[list]]))

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p23 -->

## 2.3.1 · is true, but

> [!summary] Takeaway
> is true, but

**Key:** is true, but The source illustrates is true, but.

<details><summary>Brief (verbatim)</summary>

- is true, but

</details>

<details><summary>Full source</summary>

is true, [[but]]

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p24 -->

## 2.3.1 · equal? '(this is

> [!summary] Takeaway
> (equal? '(this is a list) '(this (is a) list))

**Key:** (equal? '(this is a list) '(this (is a) list)) The source illustrates equal? '(this is.

<details><summary>Brief (verbatim)</summary>

- (equal? '(this is a list) '(this (is a) list))

</details>

<details><summary>Full source</summary>

(equal? '(this is a [[list]]) '(this (is a) [[list]]))

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p25 -->

## 2.3.1 · is false

> [!summary] Takeaway
> is false.

**Key:** is false. To be more precise, we can define equal? recursively in terms of the basic eq? equality of symbols by saying that a and b are equal? if they are both symbols and the symbols are eq? , or if they are both lists such that (car a) is equal? to (car b) and (cdr a) is equal? to (cdr b) .

<details><summary>Brief (verbatim)</summary>

- is false.
- To be more precise, we can define equal? recursively in terms of the basic eq? equality of symbols by saying that a and b are equal? if they are both symbols and the symbols are eq? , or if they are both lists such that (car a) is equal? to (car b) and (cdr a) is equal? to (cdr b) .

</details>

<details><summary>Full source</summary>

is false.  To be more precise, we can define equal? recursively in [[terms]] of the basic eq? equality of symbols by
saying that a [[and]] b [[are]] equal? if [[they]] [[are]] [[both]]
symbols [[and]] the symbols [[are]] eq? , or if [[they]] [[are]] [[both]] lists such
that (car a) is equal? to (car b) [[and]] (cdr
a) is equal? to (cdr b) .  [[Using]] this idea, [[implement]] equal? as a procedure. 36

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p26 -->

## 2.3.1 · Exercise 2.55

> [!summary] Takeaway
> Exercise 2.55.

**Key:** Exercise 2.55. Eva Lu Ator types to the interpreter the expression

<details><summary>Brief (verbatim)</summary>

- Exercise 2.55.
- Eva Lu Ator types to the interpreter the expression

</details>

<details><summary>Full source</summary>

Exercise 2.55. [[Eva Lu Ator]] types to the interpreter the expression

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p27 -->

## 2.3.1 · car ''abracadabra

> [!summary] Takeaway
> (car ''abracadabra)

**Key:** (car ''abracadabra) The source illustrates car ''abracadabra.

<details><summary>Brief (verbatim)</summary>

- (car ''abracadabra)

</details>

<details><summary>Full source</summary>

(car ''[[abracadabra]])

</details>

<!-- uri: book://sicp/ch2/sec2.3.1/p28 -->

## 2.3.1 · To her surprise

> [!summary] Takeaway
> To her surprise, the interpreter prints back quote .

**Key:** To her surprise, the interpreter prints back quote . Explain.

<details><summary>Brief (verbatim)</summary>

- To her surprise, the interpreter prints back quote .
- Explain.

</details>

<details><summary>Full source</summary>

To her surprise, the interpreter prints back quote .  [[Explain]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p1 -->

## 2.3.2 · As an illustration

> [!summary] Takeaway
> As an illustration of symbol manipulation and a further illustration of data abstraction, consider the design of a procedure that performs symbolic differentiation of algebraic expressions.

**Key:** As an illustration of symbol manipulation and a further illustration of data abstraction, consider the design of a procedure that performs symbolic differentiation of algebraic expressions. We would like the procedure to take as arguments an algebraic expression and a variable and to return the derivative of the expression with respect to the variable.

<details><summary>Brief (verbatim)</summary>

- As an illustration of symbol manipulation and a further illustration of data abstraction, consider the design of a procedure that performs symbolic differentiation of algebraic expressions.
- We would like the procedure to take as arguments an algebraic expression and a variable and to return the derivative of the expression with respect to the variable.

</details>

<details><summary>Full source</summary>

As an illustration of symbol manipulation [[and]] a further illustration
of [[data]] abstraction, consider the [[design]] of a procedure that performs
symbolic [[differentiation]] of [[algebraic]] expressions.  We would [[like]] the
procedure to take as arguments an [[algebraic]] expression [[and]] a variable
[[and]] to return the derivative of the expression with respect to the
variable.  For example, if the arguments to the procedure [[are]] a x 2 + b x + c [[and]] x , the procedure should return 2 a x + b .  Symbolic
[[differentiation]] is of special historical significance in [[Lisp]].  It was
[[one]] of the motivating examples behind the development of a [[computer]]
language for symbol manipulation.  [[Furthermore]], it marked the
beginning of the line of research that led to the development of
powerful systems for symbolic mathematical work, which [[are]] currently
being used by a growing number of applied mathematicians [[and]]
physicists.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p2 -->

## 2.3.2 · In developing the

> [!summary] Takeaway
> In developing the symbolic-differentiation program, we will follow the same strategy of data abstraction that we followed in developing the rational-number system of section 2.1.1 .

**Key:** In developing the symbolic-differentiation program, we will follow the same strategy of data abstraction that we followed in developing the rational-number system of section 2.1.1 . That is, we will first define a differentiation algorithm that operates on abstract objects such as “sums,” “products,” and “variables” without worrying about how these are to be represented.

<details><summary>Brief (verbatim)</summary>

- In developing the symbolic-differentiation program, we will follow the same strategy of data abstraction that we followed in developing the rational-number system of section 2.1.1 .
- That is, we will first define a differentiation algorithm that operates on abstract objects such as “sums,” “products,” and “variables” without worrying about how these are to be represented.

</details>

<details><summary>Full source</summary>

In developing the [[symbolic-differentiation]] program, we will follow the
same strategy of [[data]] abstraction that we followed in developing the
[[rational-number]] system of [[section]] 2.1.1 .  That is, we will first
define a [[differentiation]] [[algorithm]] that operates on [[abstract]]
[[objects]] such as “sums,” “products,” [[and]] “variables” without
worrying about [[how]] these [[are]] to be represented.  Only afterward will
we [[address]] the representation problem.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p3 -->

## 2.3.2 · In order to

> [!summary] Takeaway
> In order to keep things simple, we will consider a very simple symbolic-differentiation program that handles expressions that are built up using only the operations of addition and multiplication with two arguments.

**Key:** In order to keep things simple, we will consider a very simple symbolic-differentiation program that handles expressions that are built up using only the operations of addition and multiplication with two arguments. Differentiation of any such expression can be carried out by applying the following reduction rules:

<details><summary>Brief (verbatim)</summary>

- In order to keep things simple, we will consider a very simple symbolic-differentiation program that handles expressions that are built up using only the operations of addition and multiplication with two arguments.
- Differentiation of any such expression can be carried out by applying the following reduction rules:

</details>

<details><summary>Full source</summary>

In order to keep things simple, we will consider a very simple
[[symbolic-differentiation]] program that handles expressions that [[are]]
built up [[using]] only the operations of [[addition]] [[and]] multiplication with
[[two]] arguments.  [[Differentiation]] of [[any]] such expression can be carried
out by [[applying]] the following reduction [[rules]]:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p4 -->

## 2.3.2 · Observe that the

> [!summary] Takeaway
> Observe that the latter two rules are recursive in nature.

**Key:** Observe that the latter two rules are recursive in nature. That is, to obtain the derivative of a sum we first find the derivatives of the terms and add them.

<details><summary>Brief (verbatim)</summary>

- Observe that the latter two rules are recursive in nature.
- That is, to obtain the derivative of a sum we first find the derivatives of the terms and add them.

</details>

<details><summary>Full source</summary>

Observe that the latter [[two]] [[rules]] [[are]] [[recursive]] in nature.  That is,
to obtain the derivative of a sum we first [[find]] the derivatives of the
[[terms]] [[and]] [[add]] them.  Each of the [[terms]] may in turn be an
expression that needs to be decomposed.  Decomposing into smaller [[and]]
smaller pieces will [[eventually]] [[produce]] pieces that [[are]] [[either]]
constants or variables, whose derivatives will be [[either]] 0 or 1.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p5 -->

## 2.3.2 · To embody these

> [!summary] Takeaway
> To embody these rules in a procedure we indulge in a little wishful thinking, as we did in designing the rational-number implementation.

**Key:** To embody these rules in a procedure we indulge in a little wishful thinking, as we did in designing the rational-number implementation. If we had a means for representing algebraic expressions, we should be able to tell whether an expression is a sum, a product, a constant, or a variable.

<details><summary>Brief (verbatim)</summary>

- To embody these rules in a procedure we indulge in a little wishful thinking, as we did in designing the rational-number implementation.
- If we had a means for representing algebraic expressions, we should be able to tell whether an expression is a sum, a product, a constant, or a variable.

</details>

<details><summary>Full source</summary>

To embody these [[rules]] in a procedure we indulge in a little wishful
thinking, as we did in designing the [[rational-number]] implementation.
If we had a means for [[representing]] [[algebraic]] expressions, we should be
able to tell whether an expression is a sum, a product, a [[constant]], or
a variable.  We should be able to extract the parts of an expression.
For a sum, for example we want to be able to extract the addend
(first term) [[and]] the augend (second term).  We should also be able to
construct expressions from parts.  [[Let]] us assume that we [[already]] have
[[procedures]] to [[implement]] the following selectors, constructors, [[and]]
predicates:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p6 -->

## 2.3.2 · sum? e

> [!summary] Takeaway
> (sum? e)

**Key:** (sum? e) The source illustrates sum? e.

<details><summary>Brief (verbatim)</summary>

- (sum? e)

</details>

<details><summary>Full source</summary>

(sum? e)

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p7 -->

## 2.3.2 · product? e

> [!summary] Takeaway
> (product? e)

**Key:** (product? e) The source illustrates product? e.

<details><summary>Brief (verbatim)</summary>

- (product? e)

</details>

<details><summary>Full source</summary>

(product? e)

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p8 -->

## 2.3.2 · define (deriv exp

> [!summary] Takeaway
> (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) ((sum? exp) (make-sum (deriv (addend exp) var) (deriv (augend exp) var))) ((product? exp) (make-sum (make-product (multiplier exp) (deriv (multiplicand exp) var)) (make-product (deriv (multiplier exp) var) (multiplicand exp)))) (else (error "unknown expression type -- DERIV" exp))))

**Key:** (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) ((sum? exp) (make-sum (deriv (addend exp) var) (deriv (augend exp) var))) ((product? exp) (make-sum (make-product (multiplier exp) (deriv (multiplicand exp) var)) (make-product (deriv (multiplier exp) var) (multiplicand exp)))) (else (error "unknown expression type -- DERIV" exp)))) The source illustrates define (deriv exp.

<details><summary>Brief (verbatim)</summary>

- (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) ((sum? exp) (make-sum (deriv (addend exp) var) (deriv (augend exp) var))) ((product? exp) (make-sum (make-product (multiplier exp) (deriv (multiplicand exp) var)) (make-product (deriv (multiplier exp) var) (multiplicand exp)))) (else (error "unknown expression type -- DERIV" exp))))

</details>

<details><summary>Full source</summary>

(define ([[deriv]] [[exp]] var)

  (cond ((number? [[exp]]) 0)

        ((variable? [[exp]])

         (if ([[same-variable]]? [[exp]] var) 1 0))

        ((sum? [[exp]])

         ([[make-sum]] ([[deriv]] (addend [[exp]]) var)

                   ([[deriv]] (augend [[exp]]) var)))

        ((product? [[exp]])

         ([[make-sum]]

           ([[make-product]] (multiplier [[exp]])

                         ([[deriv]] (multiplicand [[exp]]) var))

           ([[make-product]] ([[deriv]] (multiplier [[exp]]) var)

                         (multiplicand [[exp]]))))

        ([[else]]

         ([[error]] "unknown expression [[type]] -- [[DERIV]]" [[exp]]))))

</details>

```scheme
(define (deriv exp var)

  (cond ((number? exp) 0)

        ((variable? exp)

         (if (same-variable? exp var) 1 0))

        ((sum? exp)

         (make-sum (deriv (addend exp) var)

                   (deriv (augend exp) var)))

        ((product? exp)

         (make-sum

           (make-product (multiplier exp)

                         (deriv (multiplicand exp) var))

           (make-product (deriv (multiplier exp) var)

                         (multiplicand exp))))

        (else

         (error "unknown expression type -- DERIV" exp))))
```

<!-- uri: book://sicp/ch2/sec2.3.2/p9 -->

## 2.3.2 · This deriv procedure

> [!summary] Takeaway
> This deriv procedure incorporates the complete differentiation algorithm.

**Key:** This deriv procedure incorporates the complete differentiation algorithm. Since it is expressed in terms of abstract data, it will work no matter how we choose to represent algebraic expressions, as long as we design a proper set of selectors and constructors.

<details><summary>Brief (verbatim)</summary>

- This deriv procedure incorporates the complete differentiation algorithm.
- Since it is expressed in terms of abstract data, it will work no matter how we choose to represent algebraic expressions, as long as we design a proper set of selectors and constructors.

</details>

<details><summary>Full source</summary>

This [[deriv]] procedure incorporates the [[complete]] [[differentiation]] [[algorithm]].
[[Since]] it is expressed in [[terms]] of [[abstract]] [[data]], it will work no
matter [[how]] we [[choose]] to represent [[algebraic]] expressions, as long as we
[[design]] a proper set of selectors [[and]] constructors.  This is the issue
we must [[address]] [[next]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p10 -->

## 2.3.2 · We can imagine

> [!summary] Takeaway
> We can imagine many ways to use list structure to represent algebraic expressions.

**Key:** We can imagine many ways to use list structure to represent algebraic expressions. For example, we could use lists of symbols that mirror the usual algebraic notation, representing a x + b as the list (a * x + b) .

<details><summary>Brief (verbatim)</summary>

- We can imagine many ways to use list structure to represent algebraic expressions.
- For example, we could use lists of symbols that mirror the usual algebraic notation, representing a x + b as the list (a * x + b) .

</details>

<details><summary>Full source</summary>

We can [[imagine]] many ways to [[use]] [[list]] structure to represent [[algebraic]]
expressions.  For example, we could [[use]] lists of symbols that mirror
the usual [[algebraic]] notation, [[representing]] a x + b as the [[list]] (a
* x + b) .  However, [[one]] especially straightforward choice is to [[use]]
the same parenthesized [[prefix]] notation that [[Lisp]] uses for
combinations; that is, to represent a x + b as (+ (* a x) b) .
Then [[our]] [[data]] representation for the [[differentiation]] problem is as
follows:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p11 -->

## 2.3.2 · The variables are

> [!summary] Takeaway
> The variables are symbols.

**Key:** The variables are symbols. They are identified by the primitive predicate symbol? : (define (variable? x) (symbol? x))

<details><summary>Brief (verbatim)</summary>

- The variables are symbols.
- They are identified by the primitive predicate symbol? : (define (variable? x) (symbol? x))

</details>

<details><summary>Full source</summary>

The variables [[are]] symbols.  [[They]] [[are]] identified by the primitive predicate symbol? : (define (variable? x) (symbol? x))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p12 -->

## 2.3.2 · Two variables are

> [!summary] Takeaway
> Two variables are the same if the symbols representing them are eq? : (define (same-variable? v1 v2) (and (variable? v1) (variable? v2) (eq? v1 v2)))

**Key:** Two variables are the same if the symbols representing them are eq? : (define (same-variable? v1 v2) (and (variable? v1) (variable? v2) (eq? v1 v2))) The source illustrates two variables are.

<details><summary>Brief (verbatim)</summary>

- Two variables are the same if the symbols representing them are eq? : (define (same-variable? v1 v2) (and (variable? v1) (variable? v2) (eq? v1 v2)))

</details>

<details><summary>Full source</summary>

[[Two]] variables [[are]] the same if the symbols [[representing]] them [[are]] eq? : (define ([[same-variable]]? v1 v2) ([[and]] (variable? v1) (variable? v2) (eq? v1 v2)))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p13 -->

## 2.3.2 · Sums and products

> [!summary] Takeaway
> Sums and products are constructed as lists: (define (make-sum a1 a2) (list '+ a1 a2)) (define (make-product m1 m2) (list '* m1 m2))

**Key:** Sums and products are constructed as lists: (define (make-sum a1 a2) (list '+ a1 a2)) (define (make-product m1 m2) (list '* m1 m2)) The source illustrates sums and products.

<details><summary>Brief (verbatim)</summary>

- Sums and products are constructed as lists: (define (make-sum a1 a2) (list '+ a1 a2)) (define (make-product m1 m2) (list '* m1 m2))

</details>

<details><summary>Full source</summary>

Sums [[and]] products [[are]] constructed as lists: (define ([[make-sum]] a1 a2) ([[list]] '+ a1 a2)) (define ([[make-product]] m1 m2) ([[list]] '* m1 m2))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p14 -->

## 2.3.2 · A sum is

> [!summary] Takeaway
> A sum is a list whose first element is the symbol + : (define (sum? x) (and (pair? x) (eq? (car x) '+)))

**Key:** A sum is a list whose first element is the symbol + : (define (sum? x) (and (pair? x) (eq? (car x) '+))) The source illustrates a sum is.

<details><summary>Brief (verbatim)</summary>

- A sum is a list whose first element is the symbol + : (define (sum? x) (and (pair? x) (eq? (car x) '+)))

</details>

<details><summary>Full source</summary>

A sum is a [[list]] whose first element is the symbol + : (define (sum? x) ([[and]] (pair? x) (eq? (car x) '+)))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p15 -->

## 2.3.2 · The addend is

> [!summary] Takeaway
> The addend is the second item of the sum list: (define (addend s) (cadr s))

**Key:** The addend is the second item of the sum list: (define (addend s) (cadr s)) The source illustrates the addend is.

<details><summary>Brief (verbatim)</summary>

- The addend is the second item of the sum list: (define (addend s) (cadr s))

</details>

<details><summary>Full source</summary>

The addend is the second item of the sum [[list]]: (define (addend s) (cadr s))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p16 -->

## 2.3.2 · The augend is

> [!summary] Takeaway
> The augend is the third item of the sum list: (define (augend s) (caddr s))

**Key:** The augend is the third item of the sum list: (define (augend s) (caddr s)) The source illustrates the augend is.

<details><summary>Brief (verbatim)</summary>

- The augend is the third item of the sum list: (define (augend s) (caddr s))

</details>

<details><summary>Full source</summary>

The augend is the third item of the sum [[list]]: (define (augend s) (caddr s))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p17 -->

## 2.3.2 · A product is

> [!summary] Takeaway
> A product is a list whose first element is the symbol * : (define (product? x) (and (pair? x) (eq? (car x) '*)))

**Key:** A product is a list whose first element is the symbol * : (define (product? x) (and (pair? x) (eq? (car x) '*))) The source illustrates a product is.

<details><summary>Brief (verbatim)</summary>

- A product is a list whose first element is the symbol * : (define (product? x) (and (pair? x) (eq? (car x) '*)))

</details>

<details><summary>Full source</summary>

A product is a [[list]] whose first element is the symbol * : (define (product? x) ([[and]] (pair? x) (eq? (car x) '*)))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p18 -->

## 2.3.2 · The multiplier is

> [!summary] Takeaway
> The multiplier is the second item of the product list: (define (multiplier p) (cadr p))

**Key:** The multiplier is the second item of the product list: (define (multiplier p) (cadr p)) The source illustrates the multiplier is.

<details><summary>Brief (verbatim)</summary>

- The multiplier is the second item of the product list: (define (multiplier p) (cadr p))

</details>

<details><summary>Full source</summary>

The multiplier is the second item of the product [[list]]: (define (multiplier p) (cadr p))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p19 -->

## 2.3.2 · The multiplicand is

> [!summary] Takeaway
> The multiplicand is the third item of the product list: (define (multiplicand p) (caddr p))

**Key:** The multiplicand is the third item of the product list: (define (multiplicand p) (caddr p)) The source illustrates the multiplicand is.

<details><summary>Brief (verbatim)</summary>

- The multiplicand is the third item of the product list: (define (multiplicand p) (caddr p))

</details>

<details><summary>Full source</summary>

The multiplicand is the third item of the product [[list]]: (define (multiplicand p) (caddr p))

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p20 -->

## 2.3.2 · Thus, we need

> [!summary] Takeaway
> Thus, we need only combine these with the algorithm as embodied by deriv in order to have a working symbolic-differentiation program.

**Key:** Thus, we need only combine these with the algorithm as embodied by deriv in order to have a working symbolic-differentiation program. Let us look at some examples of its behavior:

<details><summary>Brief (verbatim)</summary>

- Thus, we need only combine these with the algorithm as embodied by deriv in order to have a working symbolic-differentiation program.
- Let us look at some examples of its behavior:

</details>

<details><summary>Full source</summary>

Thus, we need only combine these with the [[algorithm]] as embodied by [[deriv]] in order to have a working [[symbolic-differentiation]]
program.  [[Let]] us look at some examples of [[its]] behavior:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p21 -->

## 2.3.2 · deriv '(+ x 3

> [!summary] Takeaway
> (deriv '(+ x 3) 'x) (+ 1 0) (deriv '(* x y) 'x) (+ (* x 0) (* 1 y)) (deriv '(* (* x y) (+ x 3)) 'x) (+ (* (* x y) (+ 1 0)) (* (+ (* x 0) (* 1 y)) (+ x 3)))

**Key:** (deriv '(+ x 3) 'x) (+ 1 0) (deriv '(* x y) 'x) (+ (* x 0) (* 1 y)) (deriv '(* (* x y) (+ x 3)) 'x) (+ (* (* x y) (+ 1 0)) (* (+ (* x 0) (* 1 y)) (+ x 3))) The source illustrates deriv '(+ x 3.

<details><summary>Brief (verbatim)</summary>

- (deriv '(+ x 3) 'x) (+ 1 0) (deriv '(* x y) 'x) (+ (* x 0) (* 1 y)) (deriv '(* (* x y) (+ x 3)) 'x) (+ (* (* x y) (+ 1 0)) (* (+ (* x 0) (* 1 y)) (+ x 3)))

</details>

<details><summary>Full source</summary>

([[deriv]] '(+ x 3) 'x)
(+ 1 0)

([[deriv]] '(* x y) 'x)
(+ (* x 0) (* 1 y))

([[deriv]] '(* (* x y) (+ x 3)) 'x)
(+ (* (* x y) (+ 1 0))

   (* (+ (* x 0) (* 1 y))

      (+  x 3)))

</details>

```scheme
(deriv '(+ x 3) 'x)
(+ 1 0)

(deriv '(* x y) 'x)
(+ (* x 0) (* 1 y))

(deriv '(* (* x y) (+ x 3)) 'x)
(+ (* (* x y) (+ 1 0))

   (* (+ (* x 0) (* 1 y))

      (+  x 3)))
```

<!-- uri: book://sicp/ch2/sec2.3.2/p22 -->

## 2.3.2 · The program produces

> [!summary] Takeaway
> The program produces answers that are correct; however, they are unsimplified.

**Key:** The program produces answers that are correct; however, they are unsimplified. It is true that

<details><summary>Brief (verbatim)</summary>

- The program produces answers that are correct; however, they are unsimplified.
- It is true that

</details>

<details><summary>Full source</summary>

The program produces answers that [[are]] correct; however, [[they]] [[are]]
unsimplified.  It is true that

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p23 -->

## 2.3.2 · but we would

> [!summary] Takeaway
> but we would like the program to know that x · 0 = 0, 1 · y = y , and 0 + y = y .

**Key:** but we would like the program to know that x · 0 = 0, 1 · y = y , and 0 + y = y . The answer for the second example should have been simply y .

<details><summary>Brief (verbatim)</summary>

- but we would like the program to know that x · 0 = 0, 1 · y = y , and 0 + y = y .
- The answer for the second example should have been simply y .

</details>

<details><summary>Full source</summary>

[[but]] we would [[like]] the program to know that x ·  0  =  0, 1 · y = y , [[and]] 0 + y = y .  The answer for the second example should have been
simply y .  As the third example shows, this becomes a serious
issue when the expressions [[are]] complex.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p24 -->

## 2.3.2 · Our difficulty is

> [!summary] Takeaway
> Our difficulty is much like the one we encountered with the rational-number implementation: we haven't reduced answers to simplest form.

**Key:** Our difficulty is much like the one we encountered with the rational-number implementation: we haven't reduced answers to simplest form. To accomplish the rational-number reduction, we needed to change only the constructors and the selectors of the implementation.

<details><summary>Brief (verbatim)</summary>

- Our difficulty is much like the one we encountered with the rational-number implementation: we haven't reduced answers to simplest form.
- To accomplish the rational-number reduction, we needed to change only the constructors and the selectors of the implementation.

</details>

<details><summary>Full source</summary>

[[Our]] difficulty is much [[like]] the [[one]] we encountered with the
[[rational-number]] implementation: we haven't reduced answers to simplest
form.  To accomplish the [[rational-number]] reduction, we needed to
[[change]] only the constructors [[and]] the selectors of the implementation.
We can adopt a similar strategy [[here]].  We won't [[change]] [[deriv]] at
all.  [[Instead]], we will [[change]] [[make-sum]] so that if [[both]] summands
[[are]] [[numbers]], [[make-sum]] will [[add]] them [[and]] return [[their]] sum.  Also,
if [[one]] of the summands is 0, then [[make-sum]] will return the other
summand.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p25 -->

## 2.3.2 · define (make-sum a1

> [!summary] Takeaway
> (define (make-sum a1 a2) (cond ((=number? a1 0) a2) ((=number? a2 0) a1) ((and (number? a1) (number? a2)) (+ a1 a2)) (else (list '+ a1 a2))))

**Key:** (define (make-sum a1 a2) (cond ((=number? a1 0) a2) ((=number? a2 0) a1) ((and (number? a1) (number? a2)) (+ a1 a2)) (else (list '+ a1 a2)))) The source illustrates define (make-sum a1.

<details><summary>Brief (verbatim)</summary>

- (define (make-sum a1 a2) (cond ((=number? a1 0) a2) ((=number? a2 0) a1) ((and (number? a1) (number? a2)) (+ a1 a2)) (else (list '+ a1 a2))))

</details>

<details><summary>Full source</summary>

(define ([[make-sum]] a1 a2)

  (cond ((=number? a1 0) a2)

        ((=number? a2 0) a1)

        (([[and]] (number? a1) (number? a2)) (+ a1 a2))

        ([[else]] ([[list]] '+ a1 a2))))

</details>

```scheme
(define (make-sum a1 a2)

  (cond ((=number? a1 0) a2)

        ((=number? a2 0) a1)

        ((and (number? a1) (number? a2)) (+ a1 a2))

        (else (list '+ a1 a2))))
```

<!-- uri: book://sicp/ch2/sec2.3.2/p26 -->

## 2.3.2 · This uses the

> [!summary] Takeaway
> This uses the procedure =number? , which checks whether an expression is equal to a given number:

**Key:** This uses the procedure =number? , which checks whether an expression is equal to a given number: The source illustrates this uses the.

<details><summary>Brief (verbatim)</summary>

- This uses the procedure =number? , which checks whether an expression is equal to a given number:

</details>

<details><summary>Full source</summary>

This uses the procedure =number? , which checks whether an
expression is equal to a [[given]] number:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p27 -->

## 2.3.2 · define (=number? exp

> [!summary] Takeaway
> (define (=number? exp num) (and (number? exp) (= exp num)))

**Key:** (define (=number? exp num) (and (number? exp) (= exp num))) The source illustrates define (=number? exp.

<details><summary>Brief (verbatim)</summary>

- (define (=number? exp num) (and (number? exp) (= exp num)))

</details>

<details><summary>Full source</summary>

(define (=number? [[exp]] num)

  ([[and]] (number? [[exp]]) (= [[exp]] num)))

</details>

```scheme
(define (=number? exp num)

  (and (number? exp) (= exp num)))
```

<!-- uri: book://sicp/ch2/sec2.3.2/p28 -->

## 2.3.2 · Similarly, we will

> [!summary] Takeaway
> Similarly, we will change make-product to build in the rules that 0 times anything is 0 and 1 times anything is the thing itself:

**Key:** Similarly, we will change make-product to build in the rules that 0 times anything is 0 and 1 times anything is the thing itself: The source illustrates similarly, we will.

<details><summary>Brief (verbatim)</summary>

- Similarly, we will change make-product to build in the rules that 0 times anything is 0 and 1 times anything is the thing itself:

</details>

<details><summary>Full source</summary>

[[Similarly]], we will [[change]] [[make-product]] to [[build]] in the [[rules]] that 0
times anything is 0 [[and]] 1 times anything is the thing itself:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p29 -->

## 2.3.2 · define (make-product m1

> [!summary] Takeaway
> (define (make-product m1 m2) (cond ((or (=number? m1 0) (=number? m2 0)) 0) ((=number? m1 1) m2) ((=number? m2 1) m1) ((and (number? m1) (number? m2)) (* m1 m2)) (else (list '* m1 m2))))

**Key:** (define (make-product m1 m2) (cond ((or (=number? m1 0) (=number? m2 0)) 0) ((=number? m1 1) m2) ((=number? m2 1) m1) ((and (number? m1) (number? m2)) (* m1 m2)) (else (list '* m1 m2)))) The source illustrates define (make-product m1.

<details><summary>Brief (verbatim)</summary>

- (define (make-product m1 m2) (cond ((or (=number? m1 0) (=number? m2 0)) 0) ((=number? m1 1) m2) ((=number? m2 1) m1) ((and (number? m1) (number? m2)) (* m1 m2)) (else (list '* m1 m2))))

</details>

<details><summary>Full source</summary>

(define ([[make-product]] m1 m2)

  (cond ((or (=number? m1 0) (=number? m2 0)) 0)

        ((=number? m1 1) m2)

        ((=number? m2 1) m1)

        (([[and]] (number? m1) (number? m2)) (* m1 m2))

        ([[else]] ([[list]] '* m1 m2))))

</details>

```scheme
(define (make-product m1 m2)

  (cond ((or (=number? m1 0) (=number? m2 0)) 0)

        ((=number? m1 1) m2)

        ((=number? m2 1) m1)

        ((and (number? m1) (number? m2)) (* m1 m2))

        (else (list '* m1 m2))))
```

<!-- uri: book://sicp/ch2/sec2.3.2/p30 -->

## 2.3.2 · Here is how

> [!summary] Takeaway
> Here is how this version works on our three examples:

**Key:** Here is how this version works on our three examples: The source illustrates here is how.

<details><summary>Brief (verbatim)</summary>

- Here is how this version works on our three examples:

</details>

<details><summary>Full source</summary>

[[Here]] is [[how]] this version works on [[our]] three examples:

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p31 -->

## 2.3.2 · deriv '(+ x 3

> [!summary] Takeaway
> (deriv '(+ x 3) 'x) 1 (deriv '(* x y) 'x) y (deriv '(* (* x y) (+ x 3)) 'x) (+ (* x y) (* y (+ x 3)))

**Key:** (deriv '(+ x 3) 'x) 1 (deriv '(* x y) 'x) y (deriv '(* (* x y) (+ x 3)) 'x) (+ (* x y) (* y (+ x 3))) The source illustrates deriv '(+ x 3.

<details><summary>Brief (verbatim)</summary>

- (deriv '(+ x 3) 'x) 1 (deriv '(* x y) 'x) y (deriv '(* (* x y) (+ x 3)) 'x) (+ (* x y) (* y (+ x 3)))

</details>

<details><summary>Full source</summary>

([[deriv]] '(+ x 3) 'x)
1

([[deriv]] '(* x y) 'x)
y

([[deriv]] '(* (* x y) (+ x 3)) 'x)
(+ (* x y) (* y (+ x 3)))

</details>

```scheme
(deriv '(+ x 3) 'x)
1

(deriv '(* x y) 'x)
y

(deriv '(* (* x y) (+ x 3)) 'x)
(+ (* x y) (* y (+ x 3)))
```

<!-- uri: book://sicp/ch2/sec2.3.2/p32 -->

## 2.3.2 · Although this is

> [!summary] Takeaway
> Although this is quite an improvement, the third example shows that there is still a long way to go before we get a program that puts expressions into a form that we might agree is “simplest.” The problem of algebraic simplification is complex because, among other reasons, a form that may be simplest for one purpose may not be for another.

**Key:** Although this is quite an improvement, the third example shows that there is still a long way to go before we get a program that puts expressions into a form that we might agree is “simplest.” The problem of algebraic simplification is complex because, among other reasons, a form that may be simplest for one purpose may not be for another. The source illustrates although this is.

<details><summary>Brief (verbatim)</summary>

- Although this is quite an improvement, the third example shows that there is still a long way to go before we get a program that puts expressions into a form that we might agree is “simplest.” The problem of algebraic simplification is complex because, among other reasons, a form that may be simplest for one purpose may not be for another.

</details>

<details><summary>Full source</summary>

[[Although]] this is quite an improvement, the third example shows that
there is still a long way to go [[before]] we [[get]] a program that puts
expressions into a form that we might agree is “simplest.”  The
problem of [[algebraic]] simplification is complex because, [[among]] other
reasons, a form that may be simplest for [[one]] purpose may not be for
[[another]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p33 -->

## 2.3.2 · Exercise 2.56

> [!summary] Takeaway
> Exercise 2.56.

**Key:** Exercise 2.56. Show how to extend the basic differentiator to handle more kinds of expressions.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.56.
- Show how to extend the basic differentiator to handle more kinds of expressions.

</details>

<details><summary>Full source</summary>

Exercise 2.56. [[Show]] [[how]] to [[extend]] the basic differentiator to handle more kinds of
expressions.  For instance, [[implement]] the [[differentiation]] [[rule]]

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p34 -->

## 2.3.2 · by adding a

> [!summary] Takeaway
> by adding a new clause to the deriv program and defining appropriate procedures exponentiation? , base , exponent , and make-exponentiation .

**Key:** by adding a new clause to the deriv program and defining appropriate procedures exponentiation? , base , exponent , and make-exponentiation . (You may use the symbol ** to denote exponentiation.) Build in the rules that anything raised to the power 0 is 1 and anything raised to the power 1 is the thing itself.

<details><summary>Brief (verbatim)</summary>

- by adding a new clause to the deriv program and defining appropriate procedures exponentiation? , base , exponent , and make-exponentiation .
- (You may use the symbol ** to denote exponentiation.) Build in the rules that anything raised to the power 0 is 1 and anything raised to the power 1 is the thing itself.

</details>

<details><summary>Full source</summary>

by adding a new clause to the [[deriv]] program
[[and]] [[defining]]
appropriate [[procedures]] exponentiation? , base , exponent ,
[[and]] [[make-exponentiation]] .  ([[You]] may [[use]] the symbol ** to denote
exponentiation.)
[[Build]] in the [[rules]] that anything raised to the power 0 is 1 [[and]]
anything raised to the power 1 is the thing itself.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p35 -->

## 2.3.2 · Exercise 2.57

> [!summary] Takeaway
> Exercise 2.57.

**Key:** Exercise 2.57. Extend the differentiation program to handle sums and products of arbitrary numbers of (two or more) terms.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.57.
- Extend the differentiation program to handle sums and products of arbitrary numbers of (two or more) terms.

</details>

<details><summary>Full source</summary>

Exercise 2.57. [[Extend]] the [[differentiation]] program to handle sums [[and]] products of
arbitrary [[numbers]] of ([[two]] or more) [[terms]].
Then the last example above could be expressed as

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p36 -->

## 2.3.2 · deriv '(* x y

> [!summary] Takeaway
> (deriv '(* x y (+ x 3)) 'x)

**Key:** (deriv '(* x y (+ x 3)) 'x) The source illustrates deriv '(* x y.

<details><summary>Brief (verbatim)</summary>

- (deriv '(* x y (+ x 3)) 'x)

</details>

<details><summary>Full source</summary>

([[deriv]] '(* x y (+ x 3)) 'x)

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p37 -->

## 2.3.2 · Try to do

> [!summary] Takeaway
> Try to do this by changing only the representation for sums and products, without changing the deriv procedure at all.

**Key:** Try to do this by changing only the representation for sums and products, without changing the deriv procedure at all. For example, the addend of a sum would be the first term, and the augend would be the sum of the rest of the terms.

<details><summary>Brief (verbatim)</summary>

- Try to do this by changing only the representation for sums and products, without changing the deriv procedure at all.
- For example, the addend of a sum would be the first term, and the augend would be the sum of the rest of the terms.

</details>

<details><summary>Full source</summary>

[[Try]] to do this by changing only the
representation for sums [[and]] products, without changing the [[deriv]] procedure at all.  For example, the addend of a sum would
be the first term, [[and]] the augend would be the sum of the rest
of the [[terms]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p38 -->

## 2.3.2 · Exercise 2.58

> [!summary] Takeaway
> Exercise 2.58.

**Key:** Exercise 2.58. Suppose we want to modify the differentiation program so that it works with ordinary mathematical notation, in which + and * are infix rather than prefix operators.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.58.
- Suppose we want to modify the differentiation program so that it works with ordinary mathematical notation, in which + and * are infix rather than prefix operators.

</details>

<details><summary>Full source</summary>

Exercise 2.58. [[Suppose]] we want to [[modify]] the [[differentiation]] program so that it works
with ordinary mathematical notation, in which + [[and]] * [[are]]
infix [[rather]] than [[prefix]] operators.  [[Since]] the [[differentiation]] program
is defined in [[terms]] of [[abstract]] [[data]], we can [[modify]] it to work with
different representations of expressions solely by changing the
predicates, selectors, [[and]] constructors that define the representation
of the [[algebraic]] expressions on which the differentiator is to
operate.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p39 -->

## 2.3.2 · Show how to

> [!summary] Takeaway
> Show how to do this in order to differentiate algebraic expressions presented in infix form, such as (x + (3 * (x + (y + 2)))) .

**Key:** Show how to do this in order to differentiate algebraic expressions presented in infix form, such as (x + (3 * (x + (y + 2)))) . To simplify the task, assume that + and * always take two arguments and that expressions are fully parenthesized.

<details><summary>Brief (verbatim)</summary>

- Show how to do this in order to differentiate algebraic expressions presented in infix form, such as (x + (3 * (x + (y + 2)))) .
- To simplify the task, assume that + and * always take two arguments and that expressions are fully parenthesized.

</details>

<details><summary>Full source</summary>

a. [[Show]] [[how]] to do this in order to differentiate [[algebraic]]
expressions presented in infix form, such as (x + (3 * (x + (y + 2)))) .
To simplify the task, assume that + [[and]] * always
take [[two]] arguments [[and]] that expressions [[are]] fully parenthesized.

</details>

<!-- uri: book://sicp/ch2/sec2.3.2/p40 -->

## 2.3.2 · The problem becomes

> [!summary] Takeaway
> The problem becomes substantially harder if we allow standard algebraic notation, such as (x + 3 * (x + y + 2)) , which drops unnecessary parentheses and assumes that multiplication is done before addition.

**Key:** The problem becomes substantially harder if we allow standard algebraic notation, such as (x + 3 * (x + y + 2)) , which drops unnecessary parentheses and assumes that multiplication is done before addition. Can you design appropriate predicates, selectors, and constructors for this notation such that our derivative program still works?

<details><summary>Brief (verbatim)</summary>

- The problem becomes substantially harder if we allow standard algebraic notation, such as (x + 3 * (x + y + 2)) , which drops unnecessary parentheses and assumes that multiplication is done before addition.
- Can you design appropriate predicates, selectors, and constructors for this notation such that our derivative program still works?

</details>

<details><summary>Full source</summary>

b. The problem becomes substantially harder if we allow standard
[[algebraic]] notation, such as (x + 3 * (x + y + 2)) , which drops
unnecessary parentheses [[and]] assumes that multiplication is done [[before]]
[[addition]].  Can [[you]] [[design]] appropriate predicates, selectors, [[and]]
constructors for this notation such that [[our]] derivative program still
works?

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p1 -->

## 2.3.3 · In the previous

> [!summary] Takeaway
> In the previous examples we built representations for two kinds of compound data objects: rational numbers and algebraic expressions.

**Key:** In the previous examples we built representations for two kinds of compound data objects: rational numbers and algebraic expressions. In one of these examples we had the choice of simplifying (reducing) the expressions at either construction time or selection time, but other than that the choice of a representation for these structures in terms of lists was straightforward.

<details><summary>Brief (verbatim)</summary>

- In the previous examples we built representations for two kinds of compound data objects: rational numbers and algebraic expressions.
- In one of these examples we had the choice of simplifying (reducing) the expressions at either construction time or selection time, but other than that the choice of a representation for these structures in terms of lists was straightforward.

</details>

<details><summary>Full source</summary>

In the previous examples we built representations for [[two]] kinds of
[[compound]] [[data]] [[objects]]: rational [[numbers]] [[and]] [[algebraic]] expressions.  In
[[one]] of these examples we had the choice of simplifying (reducing) the
expressions at [[either]] construction time or selection time, [[but]] other
than that the choice of a representation for these structures in [[terms]]
of lists was straightforward. When we turn to the representation of
sets, the choice of a representation is not so obvious.  [[Indeed]], there
[[are]] a number of possible representations, [[and]] [[they]] differ
significantly from [[one]] [[another]] in several ways.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p2 -->

## 2.3.3 · Informally, a set

> [!summary] Takeaway
> Informally, a set is simply a collection of distinct objects.

**Key:** Informally, a set is simply a collection of distinct objects. To give a more precise definition we can employ the method of data abstraction.

<details><summary>Brief (verbatim)</summary>

- Informally, a set is simply a collection of distinct objects.
- To give a more precise definition we can employ the method of data abstraction.

</details>

<details><summary>Full source</summary>

Informally, a set is simply a collection of distinct [[objects]].  To [[give]]
a more precise definition we can employ the method of [[data]]
abstraction.  That is, we define “set” by specifying the operations
that [[are]] to be used on sets.  These [[are]] [[union-set]] , [[intersection-set]] , [[element-of-set]]? , [[and]] [[adjoin-set]] . [[Element-of-set]]? is a predicate that determines whether a [[given]]
element is a member of a set. [[Adjoin-set]] takes an object [[and]] a
set as arguments [[and]] returns a set that contains the [[elements]] of the
original set [[and]] also the adjoined element. [[Union-set]] computes
the union of [[two]] sets, which is the set containing each element that
appears in [[either]] [[argument]]. [[Intersection-set]] computes the
intersection of [[two]] sets, which is the set containing only [[elements]]
that appear in [[both]] arguments.  From the viewpoint of [[data]] abstraction, we
[[are]] free to [[design]] [[any]] representation that implements these operations
in a way consistent with the interpretations [[given]] above. 37

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p3 -->

## 2.3.3 · One way to

> [!summary] Takeaway
> One way to represent a set is as a list of its elements in which no element appears more than once.

**Key:** One way to represent a set is as a list of its elements in which no element appears more than once. The empty set is represented by the empty list.

<details><summary>Brief (verbatim)</summary>

- One way to represent a set is as a list of its elements in which no element appears more than once.
- The empty set is represented by the empty list.

</details>

<details><summary>Full source</summary>

[[One]] way to represent a set is as a [[list]] of [[its]] [[elements]] in which no
element appears more than [[once]].  The [[empty]] set is represented by the
[[empty]] [[list]].  In this representation, [[element-of-set]]? is similar
to the procedure memq of [[section]] 2.3.1 .  It uses equal? [[instead]] of eq? so that the set [[elements]] need not be symbols:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p4 -->

## 2.3.3 · define (element-of-set? x

> [!summary] Takeaway
> (define (element-of-set? x set) (cond ((null? set) false) ((equal? x (car set)) true) (else (element-of-set? x (cdr set)))))

**Key:** (define (element-of-set? x set) (cond ((null? set) false) ((equal? x (car set)) true) (else (element-of-set? x (cdr set))))) The source illustrates define (element-of-set? x.

<details><summary>Brief (verbatim)</summary>

- (define (element-of-set? x set) (cond ((null? set) false) ((equal? x (car set)) true) (else (element-of-set? x (cdr set)))))

</details>

<details><summary>Full source</summary>

(define ([[element-of-set]]? x set)

  (cond ((null? set) false)

        ((equal? x (car set)) true)

        ([[else]] ([[element-of-set]]? x (cdr set)))))

</details>

```scheme
(define (element-of-set? x set)

  (cond ((null? set) false)

        ((equal? x (car set)) true)

        (else (element-of-set? x (cdr set)))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p5 -->

## 2.3.3 · Using this, we

> [!summary] Takeaway
> Using this, we can write adjoin-set .

**Key:** Using this, we can write adjoin-set . If the object to be adjoined is already in the set, we just return the set.

<details><summary>Brief (verbatim)</summary>

- Using this, we can write adjoin-set .
- If the object to be adjoined is already in the set, we just return the set.

</details>

<details><summary>Full source</summary>

[[Using]] this, we can [[write]] [[adjoin-set]] .  If the object to be adjoined
is [[already]] in the set, we [[just]] return the set.  [[Otherwise]], we [[use]] [[cons]] to [[add]] the object to the [[list]] that represents the set:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p6 -->

## 2.3.3 · define (adjoin-set x

> [!summary] Takeaway
> (define (adjoin-set x set) (if (element-of-set? x set) set (cons x set)))

**Key:** (define (adjoin-set x set) (if (element-of-set? x set) set (cons x set))) The source illustrates define (adjoin-set x.

<details><summary>Brief (verbatim)</summary>

- (define (adjoin-set x set) (if (element-of-set? x set) set (cons x set)))

</details>

<details><summary>Full source</summary>

(define ([[adjoin-set]] x set)

  (if ([[element-of-set]]? x set)

      set

      ([[cons]] x set)))

</details>

```scheme
(define (adjoin-set x set)

  (if (element-of-set? x set)

      set

      (cons x set)))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p7 -->

## 2.3.3 · For intersection-set we

> [!summary] Takeaway
> For intersection-set we can use a recursive strategy.

**Key:** For intersection-set we can use a recursive strategy. If we know how to form the intersection of set2 and the cdr of set1 , we only need to decide whether to include the car of set1 in this.

<details><summary>Brief (verbatim)</summary>

- For intersection-set we can use a recursive strategy.
- If we know how to form the intersection of set2 and the cdr of set1 , we only need to decide whether to include the car of set1 in this.

</details>

<details><summary>Full source</summary>

For [[intersection-set]] we can [[use]] a [[recursive]] strategy.  If we
know [[how]] to form the intersection of set2 [[and]] the cdr of set1 , we only need to decide whether to include
the car of set1 in this.  [[But]] this depends on whether (car
set1) is also in set2 .  [[Here]] is the resulting procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p8 -->

## 2.3.3 · define (intersection-set set1

> [!summary] Takeaway
> (define (intersection-set set1 set2) (cond ((or (null? set1) (null? set2)) '()) ((element-of-set? (car set1) set2) (cons (car set1) (intersection-set (cdr set1) set2))) (else (intersection-set (cdr set1) set2))))

**Key:** (define (intersection-set set1 set2) (cond ((or (null? set1) (null? set2)) '()) ((element-of-set? (car set1) set2) (cons (car set1) (intersection-set (cdr set1) set2))) (else (intersection-set (cdr set1) set2)))) The source illustrates define (intersection-set set1.

<details><summary>Brief (verbatim)</summary>

- (define (intersection-set set1 set2) (cond ((or (null? set1) (null? set2)) '()) ((element-of-set? (car set1) set2) (cons (car set1) (intersection-set (cdr set1) set2))) (else (intersection-set (cdr set1) set2))))

</details>

<details><summary>Full source</summary>

(define ([[intersection-set]] set1 set2)

  (cond ((or (null? set1) (null? set2)) '())

        (([[element-of-set]]? (car set1) set2)

         ([[cons]] (car set1)

               ([[intersection-set]] (cdr set1) set2)))

        ([[else]] ([[intersection-set]] (cdr set1) set2))))

</details>

```scheme
(define (intersection-set set1 set2)

  (cond ((or (null? set1) (null? set2)) '())

        ((element-of-set? (car set1) set2)

         (cons (car set1)

               (intersection-set (cdr set1) set2)))

        (else (intersection-set (cdr set1) set2))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p9 -->

## 2.3.3 · In designing a

> [!summary] Takeaway
> In designing a representation, one of the issues we should be concerned with is efficiency.

**Key:** In designing a representation, one of the issues we should be concerned with is efficiency. Consider the number of steps required by our set operations.

<details><summary>Brief (verbatim)</summary>

- In designing a representation, one of the issues we should be concerned with is efficiency.
- Consider the number of steps required by our set operations.

</details>

<details><summary>Full source</summary>

In designing a representation, [[one]] of the issues we should be
concerned with is efficiency.  Consider the number of steps required by [[our]] set
operations.  [[Since]] [[they]] all [[use]] [[element-of-set]]? , the speed
of this operation has a major impact on the efficiency of the set
implementation as a whole.  Now, in order to [[check]] whether an object
is a member of a set, [[element-of-set]]? may have to scan the
entire set. (In the worst case, the object turns out not to be in the
set.)  [[Hence]], if the set has n [[elements]], [[element-of-set]]? might take up to n steps.  Thus, the number of steps
required grows as θ( n ).
The number of steps required by [[adjoin-set]] , which uses this operation,
also grows as θ( n ).  For [[intersection-set]] , which [[does]] an [[element-of-set]]? [[check]] for each element of set1 , the number of steps
required grows as the product of the sizes of the sets involved, or
θ( n 2 ) for [[two]] sets of size n .  The same will be true of [[union-set]] .

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p10 -->

## 2.3.3 · Exercise 2.59

> [!summary] Takeaway
> Exercise 2.59.

**Key:** Exercise 2.59. Implement the union-set operation for the unordered-list representation of sets.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.59.
- Implement the union-set operation for the unordered-list representation of sets.

</details>

<details><summary>Full source</summary>

Exercise 2.59. [[Implement]] the [[union-set]] operation for the unordered-[[list]]
representation of sets.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p11 -->

## 2.3.3 · Exercise 2.60

> [!summary] Takeaway
> Exercise 2.60.

**Key:** Exercise 2.60. We specified that a set would be represented as a list with no duplicates.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.60.
- We specified that a set would be represented as a list with no duplicates.

</details>

<details><summary>Full source</summary>

Exercise 2.60. We specified that a set would be represented as a [[list]] with no
duplicates.  Now [[suppose]] we allow duplicates.  For instance,
the set {1,2,3} could be represented as the [[list]] (2 3 2 1 3 2
2) .  [[Design]] [[procedures]] [[element-of-set]]? , [[adjoin-set]] , [[union-set]] , [[and]] [[intersection-set]] that operate on this
representation.  [[How]] [[does]] the efficiency of each [[compare]] with the
corresponding procedure for the non-duplicate representation?  [[Are]]
there applications for which [[you]] would [[use]] this representation in
preference to the non-duplicate [[one]]?

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p12 -->

## 2.3.3 · One way to

> [!summary] Takeaway
> One way to speed up our set operations is to change the representation so that the set elements are listed in increasing order.

**Key:** One way to speed up our set operations is to change the representation so that the set elements are listed in increasing order. To do this, we need some way to compare two objects so that we can say which is bigger.

<details><summary>Brief (verbatim)</summary>

- One way to speed up our set operations is to change the representation so that the set elements are listed in increasing order.
- To do this, we need some way to compare two objects so that we can say which is bigger.

</details>

<details><summary>Full source</summary>

[[One]] way to speed up [[our]] set operations is to [[change]] the representation
so that the set [[elements]] [[are]] listed in [[increasing]] order.  To do this,
we need some way to [[compare]] [[two]] [[objects]] so that we can say which is
bigger.  For example, we could [[compare]] symbols lexicographically, or
we could agree on some method for assigning a [[unique]] number to an
object [[and]] then [[compare]] the [[elements]] by [[comparing]] the corresponding
[[numbers]].  To keep [[our]] discussion simple, we will consider only the
case where the set [[elements]] [[are]] [[numbers]], so that we can [[compare]]
[[elements]] [[using]] > [[and]] < .  We will represent a set of
[[numbers]] by listing [[its]] [[elements]] in [[increasing]] order.  [[Whereas]] [[our]]
first representation above allowed us to represent the set
{1,3,6,10} by listing the [[elements]] in [[any]] order, [[our]] new
representation allows only the [[list]] (1 3 6 10) .

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p13 -->

## 2.3.3 · One advantage of

> [!summary] Takeaway
> One advantage of ordering shows up in element-of-set? : In checking for the presence of an item, we no longer have to scan the entire set.

**Key:** One advantage of ordering shows up in element-of-set? : In checking for the presence of an item, we no longer have to scan the entire set. If we reach a set element that is larger than the item we are looking for, then we know that the item is not in the set:

<details><summary>Brief (verbatim)</summary>

- One advantage of ordering shows up in element-of-set? : In checking for the presence of an item, we no longer have to scan the entire set.
- If we reach a set element that is larger than the item we are looking for, then we know that the item is not in the set:

</details>

<details><summary>Full source</summary>

[[One]] advantage of ordering shows up in [[element-of-set]]? : In
checking for the presence of an item, we no longer have to scan the
entire set.  If we reach a set element that is larger than the item we
[[are]] looking for, then we know that the item is not in the set:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p14 -->

## 2.3.3 · define (element-of-set? x

> [!summary] Takeaway
> (define (element-of-set? x set) (cond ((null? set) false) ((= x (car set)) true) ((< x (car set)) false) (else (element-of-set? x (cdr set)))))

**Key:** (define (element-of-set? x set) (cond ((null? set) false) ((= x (car set)) true) ((< x (car set)) false) (else (element-of-set? x (cdr set))))) The source illustrates define (element-of-set? x.

<details><summary>Brief (verbatim)</summary>

- (define (element-of-set? x set) (cond ((null? set) false) ((= x (car set)) true) ((< x (car set)) false) (else (element-of-set? x (cdr set)))))

</details>

<details><summary>Full source</summary>

(define ([[element-of-set]]? x set)

  (cond ((null? set) false)

        ((= x (car set)) true)

        ((< x (car set)) false)

        ([[else]] ([[element-of-set]]? x (cdr set)))))

</details>

```scheme
(define (element-of-set? x set)

  (cond ((null? set) false)

        ((= x (car set)) true)

        ((< x (car set)) false)

        (else (element-of-set? x (cdr set)))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p15 -->

## 2.3.3 · How many steps

> [!summary] Takeaway
> How many steps does this save?

**Key:** How many steps does this save? In the worst case, the item we are looking for may be the largest one in the set, so the number of steps is the same as for the unordered representation.

<details><summary>Brief (verbatim)</summary>

- How many steps does this save?
- In the worst case, the item we are looking for may be the largest one in the set, so the number of steps is the same as for the unordered representation.

</details>

<details><summary>Full source</summary>

[[How]] many steps [[does]] this save?  In the worst case, the item we [[are]]
looking for may be the largest [[one]] in the set, so the number of steps
is the same as for the unordered representation.  On the other hand,
if we search for items of many different sizes we can expect that
[[sometimes]] we will be able to stop searching at a point near the
beginning of the [[list]] [[and]] that other times we will still need to
[[examine]] most of the [[list]].  On the [[average]] we should expect to have to
[[examine]] about half of the items in the set.  Thus, the [[average]]
number of steps required will be about n /2.
This is still θ( n ) growth, [[but]]
it [[does]] save us, on the [[average]], a factor of 2 in number of steps over the
previous implementation.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p16 -->

## 2.3.3 · We obtain a

> [!summary] Takeaway
> We obtain a more impressive speedup with intersection-set .

**Key:** We obtain a more impressive speedup with intersection-set . In the unordered representation this operation required θ( n 2 ) steps, because we performed a complete scan of set2 for each element of set1 .

<details><summary>Brief (verbatim)</summary>

- We obtain a more impressive speedup with intersection-set .
- In the unordered representation this operation required θ( n 2 ) steps, because we performed a complete scan of set2 for each element of set1 .

</details>

<details><summary>Full source</summary>

We obtain a more impressive speedup with [[intersection-set]] .  In
the unordered representation this operation required
θ( n 2 ) steps, because we performed a [[complete]] scan of set2 for
each element of set1 .  [[But]] with the [[ordered]] representation, we
can [[use]] a more clever method.  [[Begin]] by [[comparing]] the initial
[[elements]], x1 [[and]] x2 , of the [[two]] sets.  If x1 equals x2 , then that gives an element of the intersection, [[and]]
the rest of the intersection is the intersection of the cdr s of
the [[two]] sets.  [[Suppose]], however, that x1 is less than x2 .
[[Since]] x2 is the smallest element in set2 , we can
immediately conclude that x1 cannot appear anywhere in set2 [[and]] [[hence]] is not in the intersection.  [[Hence]], the intersection
is equal to the intersection of set2 with the cdr of set1 .  [[Similarly]], if x2 is less than x1 , then the
intersection is [[given]] by the intersection of set1 with the cdr of set2 .  [[Here]] is the procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p17 -->

## 2.3.3 · define (intersection-set set1

> [!summary] Takeaway
> (define (intersection-set set1 set2) (if (or (null? set1) (null? set2)) '() (let ((x1 (car set1)) (x2 (car set2))) (cond ((= x1 x2) (cons x1 (intersection-set (cdr set1) (cdr set2)))) ((< x1 x2) (intersection-set (cdr set1) set2)) ((< x2 x1) (intersection-set set1 (cdr set2)))))))

**Key:** (define (intersection-set set1 set2) (if (or (null? set1) (null? set2)) '() (let ((x1 (car set1)) (x2 (car set2))) (cond ((= x1 x2) (cons x1 (intersection-set (cdr set1) (cdr set2)))) ((< x1 x2) (intersection-set (cdr set1) set2)) ((< x2 x1) (intersection-set set1 (cdr set2))))))) The source illustrates define (intersection-set set1.

<details><summary>Brief (verbatim)</summary>

- (define (intersection-set set1 set2) (if (or (null? set1) (null? set2)) '() (let ((x1 (car set1)) (x2 (car set2))) (cond ((= x1 x2) (cons x1 (intersection-set (cdr set1) (cdr set2)))) ((< x1 x2) (intersection-set (cdr set1) set2)) ((< x2 x1) (intersection-set set1 (cdr set2)))))))

</details>

<details><summary>Full source</summary>

(define ([[intersection-set]] set1 set2)

  (if (or (null? set1) (null? set2))

      '()

      ([[let]] ((x1 (car set1)) (x2 (car set2)))

        (cond ((= x1 x2)

               ([[cons]] x1

                     ([[intersection-set]] (cdr set1)

                                       (cdr set2))))

              ((< x1 x2)

               ([[intersection-set]] (cdr set1) set2))

              ((< x2 x1)

               ([[intersection-set]] set1 (cdr set2)))))))

</details>

```scheme
(define (intersection-set set1 set2)

  (if (or (null? set1) (null? set2))

      '()

      (let ((x1 (car set1)) (x2 (car set2)))

        (cond ((= x1 x2)

               (cons x1

                     (intersection-set (cdr set1)

                                       (cdr set2))))

              ((< x1 x2)

               (intersection-set (cdr set1) set2))

              ((< x2 x1)

               (intersection-set set1 (cdr set2)))))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p18 -->

## 2.3.3 · To estimate the

> [!summary] Takeaway
> To estimate the number of steps required by this process, observe that at each step we reduce the intersection problem to computing intersections of smaller sets – removing the first element from set1 or set2 or both.

**Key:** To estimate the number of steps required by this process, observe that at each step we reduce the intersection problem to computing intersections of smaller sets – removing the first element from set1 or set2 or both. Thus, the number of steps required is at most the sum of the sizes of set1 and set2 , rather than the product of the sizes as with the unordered representation.

<details><summary>Brief (verbatim)</summary>

- To estimate the number of steps required by this process, observe that at each step we reduce the intersection problem to computing intersections of smaller sets – removing the first element from set1 or set2 or both.
- Thus, the number of steps required is at most the sum of the sizes of set1 and set2 , rather than the product of the sizes as with the unordered representation.

</details>

<details><summary>Full source</summary>

To [[estimate]] the number of steps required by this process, observe that at each
step we reduce the intersection problem to [[computing]] intersections of
smaller sets – removing the first element from set1 or set2 or [[both]].  Thus, the number of steps required is at most the sum
of the sizes of set1 [[and]] set2 , [[rather]] than the product of
the sizes as with the unordered representation.  This is θ( n ) growth
[[rather]] than θ( n 2 ) – a considerable speedup, [[even]] for sets of
moderate size.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p19 -->

## 2.3.3 · Exercise 2.61

> [!summary] Takeaway
> Exercise 2.61.

**Key:** Exercise 2.61. Give an implementation of adjoin-set using the ordered representation.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.61.
- Give an implementation of adjoin-set using the ordered representation.

</details>

<details><summary>Full source</summary>

Exercise 2.61. [[Give]] an implementation of [[adjoin-set]] [[using]] the [[ordered]]
representation.  By analogy with [[element-of-set]]? [[show]] [[how]] to
take advantage of the ordering to [[produce]] a procedure that requires on
the [[average]] about half as many steps as with the unordered
representation.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p20 -->

## 2.3.3 · Exercise 2.62

> [!summary] Takeaway
> Exercise 2.62.

**Key:** Exercise 2.62. Give a θ( n ) implementation of union-set for sets represented as ordered lists.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.62.
- Give a θ( n ) implementation of union-set for sets represented as ordered lists.

</details>

<details><summary>Full source</summary>

Exercise 2.62. [[Give]] a θ( n ) implementation of [[union-set]] for sets
represented as [[ordered]] lists.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p21 -->

## 2.3.3 · We can do

> [!summary] Takeaway
> We can do better than the ordered-list representation by arranging the set elements in the form of a tree.

**Key:** We can do better than the ordered-list representation by arranging the set elements in the form of a tree. Each node of the tree holds one element of the set, called the “entry” at that node, and a link to each of two other (possibly empty) nodes.

<details><summary>Brief (verbatim)</summary>

- We can do better than the ordered-list representation by arranging the set elements in the form of a tree.
- Each node of the tree holds one element of the set, called the “entry” at that node, and a link to each of two other (possibly empty) nodes.

</details>

<details><summary>Full source</summary>

We can do [[better]] than the [[ordered-list]] representation by arranging the
set [[elements]] in the form of a tree.  Each node of the tree holds [[one]]
element of the set, called the “entry” at that node, [[and]] a link to
each of [[two]] other (possibly [[empty]]) nodes.  The “left” link points to
[[elements]] smaller than the [[one]] at the node, [[and]] the “right” link to
[[elements]] greater than the [[one]] at the node.
[[Figure]] 2.16 shows some trees that represent the set
{1,3,5,7,9,11}.  The same set may be represented by a tree in a
number of different ways.  The only thing we require for a valid
representation is that all [[elements]] in the left subtree be smaller
than the node entry [[and]] that all [[elements]] in the right subtree be
larger.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p22 -->

## 2.3.3 · The advantage of

> [!summary] Takeaway
> The advantage of the tree representation is this: Suppose we want to check whether a number x is contained in a set.

**Key:** The advantage of the tree representation is this: Suppose we want to check whether a number x is contained in a set. We begin by comparing x with the entry in the top node.

<details><summary>Brief (verbatim)</summary>

- The advantage of the tree representation is this: Suppose we want to check whether a number x is contained in a set.
- We begin by comparing x with the entry in the top node.

</details>

<details><summary>Full source</summary>

The advantage of the tree representation is this: [[Suppose]] we want to
[[check]] whether a number x is contained in a set.  We [[begin]] by
[[comparing]] x with the entry in the top node.  If x is less than
this, we know that we need only search the left subtree; if x is
greater, we need only search the right subtree.  Now, if the tree is
“balanced,” each of these subtrees will be about half the size of
the original.  Thus, in [[one]] step we have reduced the problem of
searching a tree of size n to searching a tree of size n /2.  [[Since]]
the size of the tree is halved at each step, we should expect that the
number of steps needed to search a tree of size n grows as θ( log n ). 38 For large sets, this will
be a significant speedup over the previous representations.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p23 -->

## 2.3.3 · We can represent

> [!summary] Takeaway
> We can represent trees by using lists.

**Key:** We can represent trees by using lists. Each node will be a list of three items: the entry at the node, the left subtree, and the right subtree.

<details><summary>Brief (verbatim)</summary>

- We can represent trees by using lists.
- Each node will be a list of three items: the entry at the node, the left subtree, and the right subtree.

</details>

<details><summary>Full source</summary>

We can represent trees by [[using]] lists.  Each node will be a [[list]] of
three items: the entry at the node, the left subtree, [[and]] the right
subtree.  A left or a right subtree of the [[empty]] [[list]] will indicate
that there is no subtree connected there.  We can [[describe]] this
representation by the following [[procedures]]: 39

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p24 -->

## 2.3.3 · define (entry tree

> [!summary] Takeaway
> (define (entry tree) (car tree)) (define (left-branch tree) (cadr tree)) (define (right-branch tree) (caddr tree)) (define (make-tree entry left right) (list entry left right))

**Key:** (define (entry tree) (car tree)) (define (left-branch tree) (cadr tree)) (define (right-branch tree) (caddr tree)) (define (make-tree entry left right) (list entry left right)) The source illustrates define (entry tree.

<details><summary>Brief (verbatim)</summary>

- (define (entry tree) (car tree)) (define (left-branch tree) (cadr tree)) (define (right-branch tree) (caddr tree)) (define (make-tree entry left right) (list entry left right))

</details>

<details><summary>Full source</summary>

(define (entry tree) (car tree))
(define ([[left-branch]] tree) (cadr tree))
(define ([[right-branch]] tree) (caddr tree))
(define ([[make-tree]] entry left right)

  ([[list]] entry left right))

</details>

```scheme
(define (entry tree) (car tree))
(define (left-branch tree) (cadr tree))
(define (right-branch tree) (caddr tree))
(define (make-tree entry left right)

  (list entry left right))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p25 -->

## 2.3.3 · Now we can

> [!summary] Takeaway
> Now we can write the element-of-set? procedure using the strategy described above:

**Key:** Now we can write the element-of-set? procedure using the strategy described above: The source illustrates now we can.

<details><summary>Brief (verbatim)</summary>

- Now we can write the element-of-set? procedure using the strategy described above:

</details>

<details><summary>Full source</summary>

Now we can [[write]] the [[element-of-set]]? procedure [[using]] the strategy
described above:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p26 -->

## 2.3.3 · define (element-of-set? x

> [!summary] Takeaway
> (define (element-of-set? x set) (cond ((null? set) false) ((= x (entry set)) true) ((< x (entry set)) (element-of-set? x (left-branch set))) ((> x (entry set)) (element-of-set? x (right-branch set)))))

**Key:** (define (element-of-set? x set) (cond ((null? set) false) ((= x (entry set)) true) ((< x (entry set)) (element-of-set? x (left-branch set))) ((> x (entry set)) (element-of-set? x (right-branch set))))) The source illustrates define (element-of-set? x.

<details><summary>Brief (verbatim)</summary>

- (define (element-of-set? x set) (cond ((null? set) false) ((= x (entry set)) true) ((< x (entry set)) (element-of-set? x (left-branch set))) ((> x (entry set)) (element-of-set? x (right-branch set)))))

</details>

<details><summary>Full source</summary>

(define ([[element-of-set]]? x set)

  (cond ((null? set) false)

        ((= x (entry set)) true)

        ((< x (entry set))

         ([[element-of-set]]? x ([[left-branch]] set)))

        ((> x (entry set))

         ([[element-of-set]]? x ([[right-branch]] set)))))

</details>

```scheme
(define (element-of-set? x set)

  (cond ((null? set) false)

        ((= x (entry set)) true)

        ((< x (entry set))

         (element-of-set? x (left-branch set)))

        ((> x (entry set))

         (element-of-set? x (right-branch set)))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p27 -->

## 2.3.3 · Adjoining an item

> [!summary] Takeaway
> Adjoining an item to a set is implemented similarly and also requires θ( log n ) steps.

**Key:** Adjoining an item to a set is implemented similarly and also requires θ( log n ) steps. To adjoin an item x , we compare x with the node entry to determine whether x should be added to the right or to the left branch, and having adjoined x to the appropriate branch we piece this newly constructed branch together with the original entry and the other branch.

<details><summary>Brief (verbatim)</summary>

- Adjoining an item to a set is implemented similarly and also requires θ( log n ) steps.
- To adjoin an item x , we compare x with the node entry to determine whether x should be added to the right or to the left branch, and having adjoined x to the appropriate branch we piece this newly constructed branch together with the original entry and the other branch.

</details>

<details><summary>Full source</summary>

[[Adjoining]] an item to a set is implemented [[similarly]] [[and]] also requires
θ( log n ) steps.  To adjoin an item x , we [[compare]] x with
the node entry to [[determine]] whether x should be added to the
right or to the left [[branch]], [[and]] [[having]] adjoined x to the
appropriate [[branch]] we piece this newly constructed [[branch]] together
with the original entry [[and]] the other [[branch]].  If x is equal to
the entry, we [[just]] return the node.  If we [[are]] asked to adjoin x to an [[empty]] tree, we generate a tree that has x as the
entry [[and]] [[empty]] right [[and]] left branches.  [[Here]] is the procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p28 -->

## 2.3.3 · define (adjoin-set x

> [!summary] Takeaway
> (define (adjoin-set x set) (cond ((null? set) (make-tree x '() '())) ((= x (entry set)) set) ((< x (entry set)) (make-tree (entry set) (adjoin-set x (left-branch set)) (right-branch set))) ((> x (entry set)) (make-tree (entry set) (left-branch set) (adjoin-set x (right-branch set))))))

**Key:** (define (adjoin-set x set) (cond ((null? set) (make-tree x '() '())) ((= x (entry set)) set) ((< x (entry set)) (make-tree (entry set) (adjoin-set x (left-branch set)) (right-branch set))) ((> x (entry set)) (make-tree (entry set) (left-branch set) (adjoin-set x (right-branch set)))))) The source illustrates define (adjoin-set x.

<details><summary>Brief (verbatim)</summary>

- (define (adjoin-set x set) (cond ((null? set) (make-tree x '() '())) ((= x (entry set)) set) ((< x (entry set)) (make-tree (entry set) (adjoin-set x (left-branch set)) (right-branch set))) ((> x (entry set)) (make-tree (entry set) (left-branch set) (adjoin-set x (right-branch set))))))

</details>

<details><summary>Full source</summary>

(define ([[adjoin-set]] x set)

  (cond ((null? set) ([[make-tree]] x '() '()))

        ((= x (entry set)) set)

        ((< x (entry set))

         ([[make-tree]] (entry set)

                    ([[adjoin-set]] x ([[left-branch]] set))

                    ([[right-branch]] set)))

        ((> x (entry set))

         ([[make-tree]] (entry set)

                    ([[left-branch]] set)

                    ([[adjoin-set]] x ([[right-branch]] set))))))

</details>

```scheme
(define (adjoin-set x set)

  (cond ((null? set) (make-tree x '() '()))

        ((= x (entry set)) set)

        ((< x (entry set))

         (make-tree (entry set)

                    (adjoin-set x (left-branch set))

                    (right-branch set)))

        ((> x (entry set))

         (make-tree (entry set)

                    (left-branch set)

                    (adjoin-set x (right-branch set))))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p29 -->

## 2.3.3 · The above claim

> [!summary] Takeaway
> The above claim that searching the tree can be performed in a logarithmic number of steps rests on the assumption that the tree is “balanced,” i.e., that the left and the right subtree of every tree have approximately the same number of elements, so that each subtree contains about half the elements of its parent.

**Key:** The above claim that searching the tree can be performed in a logarithmic number of steps rests on the assumption that the tree is “balanced,” i.e., that the left and the right subtree of every tree have approximately the same number of elements, so that each subtree contains about half the elements of its parent. But how can we be certain that the trees we construct will be balanced?

<details><summary>Brief (verbatim)</summary>

- The above claim that searching the tree can be performed in a logarithmic number of steps rests on the assumption that the tree is “balanced,” i.e., that the left and the right subtree of every tree have approximately the same number of elements, so that each subtree contains about half the elements of its parent.
- But how can we be certain that the trees we construct will be balanced?

</details>

<details><summary>Full source</summary>

The above claim that searching the tree can be performed in a logarithmic
number of steps
rests on the assumption that the tree is “balanced,” i.e., that the
left [[and]] the right subtree of every tree have approximately the same
number of [[elements]], so that each subtree contains about half the
[[elements]] of [[its]] parent.  [[But]] [[how]] can we be certain that the trees we
construct will be balanced?  [[Even]] if we [[start]] with a balanced tree,
adding [[elements]] with [[adjoin-set]] may [[produce]] an unbalanced
result.  [[Since]] the position of a newly adjoined element depends on [[how]]
the element compares with the items [[already]] in the set, we can expect
that if we [[add]] [[elements]] “randomly” the tree will tend to be balanced
on the [[average]].  [[But]] this is not a guarantee.  For example, if we
[[start]] with an [[empty]] set [[and]] adjoin the [[numbers]] 1 through 7 in sequence
we end up with the highly unbalanced tree shown in
[[figure]] 2.17 .  In this tree all the left subtrees
[[are]] [[empty]], so it has no advantage over a simple [[ordered]] [[list]].  [[One]]
way to solve this problem is to define an operation that transforms an
arbitrary tree into a balanced tree with the same [[elements]].  Then we
can perform this transformation after every few [[adjoin-set]] operations to keep [[our]] set in balance.  There [[are]] also other ways to
solve this problem, most of which involve designing new [[data]]
structures for which searching [[and]] insertion [[both]] can be done in
θ( log n ) steps. 40

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p30 -->

## 2.3.3 · Exercise 2.63

> [!summary] Takeaway
> Exercise 2.63.

**Key:** Exercise 2.63. Each of the following two procedures converts a binary tree to a list.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.63.
- Each of the following two procedures converts a binary tree to a list.

</details>

<details><summary>Full source</summary>

Exercise 2.63. Each of the following [[two]] [[procedures]] converts a binary tree to a [[list]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p31 -->

## 2.3.3 · define (tree->list-1

> [!summary] Takeaway
> (define (tree->list-1 tree) (if (null? tree) '() (append (tree->list-1 (left-branch tree)) (cons (entry tree) (tree->list-1 (right-branch tree)))))) (define (tree->list-2 tree) (define (copy-to-list tree result-list) (if (null? tree) result-list (copy-to-list (left-branch tree) (cons (entry tree) (copy-to-list (right-branch tree) result-list))))) (copy-to-list tree '()))

**Key:** (define (tree->list-1 tree) (if (null? tree) '() (append (tree->list-1 (left-branch tree)) (cons (entry tree) (tree->list-1 (right-branch tree)))))) (define (tree->list-2 tree) (define (copy-to-list tree result-list) (if (null? tree) result-list (copy-to-list (left-branch tree) (cons (entry tree) (copy-to-list (right-branch tree) result-list))))) (copy-to-list tree '())) The source illustrates define (tree->list-1.

<details><summary>Brief (verbatim)</summary>

- (define (tree->list-1 tree) (if (null? tree) '() (append (tree->list-1 (left-branch tree)) (cons (entry tree) (tree->list-1 (right-branch tree)))))) (define (tree->list-2 tree) (define (copy-to-list tree result-list) (if (null? tree) result-list (copy-to-list (left-branch tree) (cons (entry tree) (copy-to-list (right-branch tree) result-list))))) (copy-to-list tree '()))

</details>

<details><summary>Full source</summary>

(define (tree->[[list]]-1 tree)

  (if (null? tree)

      '()

      (append (tree->[[list]]-1 ([[left-branch]] tree))

              ([[cons]] (entry tree)

                    (tree->[[list]]-1 ([[right-branch]] tree))))))

(define (tree->[[list]]-2 tree)

  (define ([[copy-to-list]] tree result-[[list]])

    (if (null? tree)

        result-[[list]]

        ([[copy-to-list]] ([[left-branch]] tree)

                      ([[cons]] (entry tree)

                            ([[copy-to-list]] ([[right-branch]] tree)

                                          result-[[list]])))))

  ([[copy-to-list]] tree '()))

</details>

```scheme
(define (tree->list-1 tree)

  (if (null? tree)

      '()

      (append (tree->list-1 (left-branch tree))

              (cons (entry tree)

                    (tree->list-1 (right-branch tree))))))

(define (tree->list-2 tree)

  (define (copy-to-list tree result-list)

    (if (null? tree)

        result-list

        (copy-to-list (left-branch tree)

                      (cons (entry tree)

                            (copy-to-list (right-branch tree)

                                          result-list)))))

  (copy-to-list tree '()))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p32 -->

## 2.3.3 · Do the two

> [!summary] Takeaway
> Do the two procedures produce the same result for every tree?

**Key:** Do the two procedures produce the same result for every tree? If not, how do the results differ?

<details><summary>Brief (verbatim)</summary>

- Do the two procedures produce the same result for every tree?
- If not, how do the results differ?

</details>

<details><summary>Full source</summary>

a. Do the [[two]] [[procedures]] [[produce]] the same result for every tree?  If
not, [[how]] do the results differ?  What lists do the [[two]] [[procedures]]
[[produce]] for the trees in [[figure]] 2.16 ?

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p33 -->

## 2.3.3 · Do the two

> [!summary] Takeaway
> Do the two procedures have the same order of growth in the number of steps required to convert a balanced tree with n elements to a list?

**Key:** Do the two procedures have the same order of growth in the number of steps required to convert a balanced tree with n elements to a list? If not, which one grows more slowly?

<details><summary>Brief (verbatim)</summary>

- Do the two procedures have the same order of growth in the number of steps required to convert a balanced tree with n elements to a list?
- If not, which one grows more slowly?

</details>

<details><summary>Full source</summary>

b. Do the [[two]] [[procedures]] have the same order of growth in the number
of steps required to convert a balanced tree with n [[elements]] to a [[list]]?
If not, which [[one]] grows more slowly?

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p34 -->

## 2.3.3 · Exercise 2.64

> [!summary] Takeaway
> Exercise 2.64.

**Key:** Exercise 2.64. The following procedure list->tree converts an ordered list to a balanced binary tree.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.64.
- The following procedure list->tree converts an ordered list to a balanced binary tree.

</details>

<details><summary>Full source</summary>

Exercise 2.64. The following procedure [[list]]->tree converts an [[ordered]] [[list]] to a
balanced binary tree.  The helper procedure [[partial-tree]] takes
as arguments an integer n [[and]] [[list]] of at least n [[elements]] [[and]]
constructs a balanced tree containing the first n [[elements]] of the
[[list]].  The result returned by [[partial-tree]] is a pair (formed
with [[cons]] ) whose car is the constructed tree [[and]] whose cdr is the [[list]] of [[elements]] not included in the tree.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p35 -->

## 2.3.3 · define (list->tree

> [!summary] Takeaway
> (define (list->tree elements) (car (partial-tree elements (length elements)))) (define (partial-tree elts n) (if (= n 0) (cons '() elts) (let ((left-size (quotient (- n 1) 2))) (let ((left-result (partial-tree elts left-size))) (let ((left-tree (car left-result)) (non-left-elts (cdr left-result)) (right-size (- n (+ left-size 1)))) (let ((this-entry (car non-left-elts)) (right-result (partial-tree (cdr non-left-elts) right-size))) (let ((right-tree (car right-result)) (remaining-elts (cdr right-result))) (cons (make-tree this-entry left-tree right-tree) remaining-elts))))))))

**Key:** (define (list->tree elements) (car (partial-tree elements (length elements)))) (define (partial-tree elts n) (if (= n 0) (cons '() elts) (let ((left-size (quotient (- n 1) 2))) (let ((left-result (partial-tree elts left-size))) (let ((left-tree (car left-result)) (non-left-elts (cdr left-result)) (right-size (- n (+ left-size 1)))) (let ((this-entry (car non-left-elts)) (right-result (partial-tree (cdr non-left-elts) right-size))) (let ((right-tree (car right-result)) (remaining-elts (cdr right-result))) (cons (make-tree this-entry left-tree right-tree) remaining-elts)))))))) The source illustrates define (list->tree.

<details><summary>Brief (verbatim)</summary>

- (define (list->tree elements) (car (partial-tree elements (length elements)))) (define (partial-tree elts n) (if (= n 0) (cons '() elts) (let ((left-size (quotient (- n 1) 2))) (let ((left-result (partial-tree elts left-size))) (let ((left-tree (car left-result)) (non-left-elts (cdr left-result)) (right-size (- n (+ left-size 1)))) (let ((this-entry (car non-left-elts)) (right-result (partial-tree (cdr non-left-elts) right-size))) (let ((right-tree (car right-result)) (remaining-elts (cdr right-result))) (cons (make-tree this-entry left-tree right-tree) remaining-elts))))))))

</details>

<details><summary>Full source</summary>

(define ([[list]]->tree [[elements]])

  (car ([[partial-tree]] [[elements]] (length [[elements]]))))


(define ([[partial-tree]] elts n)

  (if (= n 0)

      ([[cons]] '() elts)

      ([[let]] (([[left-size]] (quotient (- n 1) 2)))

        ([[let]] (([[left-result]] ([[partial-tree]] elts [[left-size]])))

          ([[let]] ((left-tree (car [[left-result]]))

                (non-left-elts (cdr [[left-result]]))

                (right-size (- n (+ [[left-size]] 1))))

            ([[let]] ((this-entry (car non-left-elts))

                  (right-result ([[partial-tree]] (cdr non-left-elts)

                                              right-size)))

              ([[let]] ((right-tree (car right-result))

                    (remaining-elts (cdr right-result)))

                ([[cons]] ([[make-tree]] this-entry left-tree right-tree)

                      remaining-elts))))))))

</details>

```scheme
(define (list->tree elements)

  (car (partial-tree elements (length elements))))


(define (partial-tree elts n)

  (if (= n 0)

      (cons '() elts)

      (let ((left-size (quotient (- n 1) 2)))

        (let ((left-result (partial-tree elts left-size)))

          (let ((left-tree (car left-result))

                (non-left-elts (cdr left-result))

                (right-size (- n (+ left-size 1))))

            (let ((this-entry (car non-left-elts))

                  (right-result (partial-tree (cdr non-left-elts)

                                              right-size)))

              (let ((right-tree (car right-result))

                    (remaining-elts (cdr right-result)))

                (cons (make-tree this-entry left-tree right-tree)

                      remaining-elts))))))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p36 -->

## 2.3.3 · Write a short

> [!summary] Takeaway
> Write a short paragraph explaining as clearly as you can how partial-tree works.

**Key:** Write a short paragraph explaining as clearly as you can how partial-tree works. Draw the tree produced by list->tree for the list (1 3 5 7 9 11) .

<details><summary>Brief (verbatim)</summary>

- Write a short paragraph explaining as clearly as you can how partial-tree works.
- Draw the tree produced by list->tree for the list (1 3 5 7 9 11) .

</details>

<details><summary>Full source</summary>

a. [[Write]] a short paragraph explaining as [[clearly]] as [[you]] can [[how]] [[partial-tree]] works.  [[Draw]] the tree produced by [[list]]->tree for
the [[list]] (1 3 5 7 9 11) .

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p37 -->

## 2.3.3 · What is the

> [!summary] Takeaway
> What is the order of growth in the number of steps required by list->tree to convert a list of n elements?

**Key:** What is the order of growth in the number of steps required by list->tree to convert a list of n elements? The source illustrates what is the.

<details><summary>Brief (verbatim)</summary>

- What is the order of growth in the number of steps required by list->tree to convert a list of n elements?

</details>

<details><summary>Full source</summary>

b. What is the order of growth in the number of steps required by [[list]]->tree to convert a [[list]] of n [[elements]]?

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p38 -->

## 2.3.3 · Exercise 2.65

> [!summary] Takeaway
> Exercise 2.65.

**Key:** Exercise 2.65. Use the results of exercises 2.63 and 2.64 to give θ( n ) implementations of union-set and intersection-set for sets implemented as (balanced) binary trees.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.65.
- Use the results of exercises 2.63 and 2.64 to give θ( n ) implementations of union-set and intersection-set for sets implemented as (balanced) binary trees.

</details>

<details><summary>Full source</summary>

Exercise 2.65. [[Use]] the results of [[exercises]] 2.63 [[and]] 2.64 to [[give]] θ( n ) implementations of [[union-set]] [[and]] [[intersection-set]] for sets implemented as
(balanced) binary trees. 41

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p39 -->

## 2.3.3 · We have examined

> [!summary] Takeaway
> We have examined options for using lists to represent sets and have seen how the choice of representation for a data object can have a large impact on the performance of the programs that use the data.

**Key:** We have examined options for using lists to represent sets and have seen how the choice of representation for a data object can have a large impact on the performance of the programs that use the data. Another reason for concentrating on sets is that the techniques discussed here appear again and again in applications involving information retrieval.

<details><summary>Brief (verbatim)</summary>

- We have examined options for using lists to represent sets and have seen how the choice of representation for a data object can have a large impact on the performance of the programs that use the data.
- Another reason for concentrating on sets is that the techniques discussed here appear again and again in applications involving information retrieval.

</details>

<details><summary>Full source</summary>

We have examined options for [[using]] lists to represent sets [[and]] have
seen [[how]] the choice of representation for a [[data]] object can have a
large impact on the performance of the [[programs]] that [[use]] the [[data]].
[[Another]] reason for concentrating on sets is that the techniques
discussed [[here]] appear [[again]] [[and]] [[again]] in applications involving
information retrieval.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p40 -->

## 2.3.3 · Consider a data

> [!summary] Takeaway
> Consider a data base containing a large number of individual records, such as the personnel files for a company or the transactions in an accounting system.

**Key:** Consider a data base containing a large number of individual records, such as the personnel files for a company or the transactions in an accounting system. A typical data-management system spends a large amount of time accessing or modifying the data in the records and therefore requires an efficient method for accessing records.

<details><summary>Brief (verbatim)</summary>

- Consider a data base containing a large number of individual records, such as the personnel files for a company or the transactions in an accounting system.
- A typical data-management system spends a large amount of time accessing or modifying the data in the records and therefore requires an efficient method for accessing records.

</details>

<details><summary>Full source</summary>

Consider a [[data]] base containing a large number of individual records, such as the personnel files for a company or the transactions in an
accounting system.  A [[typical]] [[data-management]] system spends a large
[[amount]] of time accessing or modifying the [[data]] in the records [[and]]
[[therefore]] requires an efficient method for accessing records.  This is
done by identifying a [[part]] of each [[record]] to serve as an identifying key .  A key can be anything that uniquely identifies the
[[record]].  For a personnel file, it might be an employee's ID number.
For an accounting system, it might be a transaction number.  [[Whatever]]
the key is, when we define the [[record]] as a [[data]] structure we should
include a key selector procedure that retrieves the key
associated with a [[given]] [[record]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p41 -->

## 2.3.3 · Now we represent

> [!summary] Takeaway
> Now we represent the data base as a set of records.

**Key:** Now we represent the data base as a set of records. To locate the record with a given key we use a procedure lookup , which takes as arguments a key and a data base and which returns the record that has that key, or false if there is no such record.

<details><summary>Brief (verbatim)</summary>

- Now we represent the data base as a set of records.
- To locate the record with a given key we use a procedure lookup , which takes as arguments a key and a data base and which returns the record that has that key, or false if there is no such record.

</details>

<details><summary>Full source</summary>

Now we represent the [[data]] base as a set of records. To locate the
[[record]] with a [[given]] key we [[use]] a procedure [[lookup]] , which takes
as arguments a key [[and]] a [[data]] base [[and]] which returns the [[record]] that
has that key, or false if there is no such [[record]]. [[Lookup]] is implemented in [[almost]] the same way as [[element-of-set]]? .  For
example, if the set of records is implemented as an unordered [[list]], we
could [[use]]

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p42 -->

## 2.3.3 · define (lookup given-key

> [!summary] Takeaway
> (define (lookup given-key set-of-records) (cond ((null? set-of-records) false) ((equal? given-key (key (car set-of-records))) (car set-of-records)) (else (lookup given-key (cdr set-of-records)))))

**Key:** (define (lookup given-key set-of-records) (cond ((null? set-of-records) false) ((equal? given-key (key (car set-of-records))) (car set-of-records)) (else (lookup given-key (cdr set-of-records))))) The source illustrates define (lookup given-key.

<details><summary>Brief (verbatim)</summary>

- (define (lookup given-key set-of-records) (cond ((null? set-of-records) false) ((equal? given-key (key (car set-of-records))) (car set-of-records)) (else (lookup given-key (cdr set-of-records)))))

</details>

<details><summary>Full source</summary>

(define ([[lookup]] [[given-key]] [[set-of-records]])

  (cond ((null? [[set-of-records]]) false)

        ((equal? [[given-key]] (key (car [[set-of-records]])))

         (car [[set-of-records]]))

        ([[else]] ([[lookup]] [[given-key]] (cdr [[set-of-records]])))))

</details>

```scheme
(define (lookup given-key set-of-records)

  (cond ((null? set-of-records) false)

        ((equal? given-key (key (car set-of-records)))

         (car set-of-records))

        (else (lookup given-key (cdr set-of-records)))))
```

<!-- uri: book://sicp/ch2/sec2.3.3/p43 -->

## 2.3.3 · Of course, there

> [!summary] Takeaway
> Of course, there are better ways to represent large sets than as unordered lists.

**Key:** Of course, there are better ways to represent large sets than as unordered lists. Information-retrieval systems in which records have to be “randomly accessed” are typically implemented by a tree-based method, such as the binary-tree representation discussed previously.

<details><summary>Brief (verbatim)</summary>

- Of course, there are better ways to represent large sets than as unordered lists.
- Information-retrieval systems in which records have to be “randomly accessed” are typically implemented by a tree-based method, such as the binary-tree representation discussed previously.

</details>

<details><summary>Full source</summary>

Of course, there [[are]] [[better]] ways to represent large sets than as
unordered lists.  [[Information-retrieval]] systems in which records have
to be “randomly accessed” [[are]] typically implemented by a tree-based
method, such as the [[binary-tree]] representation discussed previously.
In designing such a system the methodology of [[data]] abstraction
can be a great [[help]].  The designer can create an initial
implementation [[using]] a simple, straightforward representation such as
unordered lists.  This will be unsuitable for the eventual system, [[but]]
it can be useful in providing a “quick [[and]] dirty” [[data]] base with
which to [[test]] the rest of the system.  Later on, the [[data]]
representation can be modified to be more sophisticated.  If the [[data]]
base is accessed in [[terms]] of [[abstract]] selectors [[and]] constructors, this
[[change]] in representation will not require [[any]] changes to the rest of
the system.

</details>

<!-- uri: book://sicp/ch2/sec2.3.3/p44 -->

## 2.3.3 · Exercise 2.66

> [!summary] Takeaway
> Exercise 2.66.

**Key:** Exercise 2.66. Implement the lookup procedure for the case where the set of records is structured as a binary tree, ordered by the numerical values of the keys.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.66.
- Implement the lookup procedure for the case where the set of records is structured as a binary tree, ordered by the numerical values of the keys.

</details>

<details><summary>Full source</summary>

Exercise 2.66. [[Implement]] the [[lookup]] procedure for the case
where the set of records is structured as a binary tree, [[ordered]] by
the numerical values of the keys.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p1 -->

## 2.3.4 · This section provides

> [!summary] Takeaway
> This section provides practice in the use of list structure and data abstraction to manipulate sets and trees.

**Key:** This section provides practice in the use of list structure and data abstraction to manipulate sets and trees. The application is to methods for representing data as sequences of ones and zeros (bits).

<details><summary>Brief (verbatim)</summary>

- This section provides practice in the use of list structure and data abstraction to manipulate sets and trees.
- The application is to methods for representing data as sequences of ones and zeros (bits).

</details>

<details><summary>Full source</summary>

This [[section]] provides practice in the [[use]] of [[list]] structure [[and]] [[data]]
abstraction to manipulate sets [[and]] trees.  The [[application]] is to
methods for [[representing]] [[data]] as [[sequences]] of ones [[and]] zeros (bits).
For example, the [[ASCII]] standard code used to represent text in
[[computers]] encodes each character as a sequence of seven bits.  [[Using]]
seven bits allows us to distinguish 2 7 , or 128, possible different
characters.  In general, if we want to distinguish n different
symbols, we will need to [[use]] log 2 n bits per symbol.  If all [[our]]
messages [[are]] made up of the eight symbols A, B, C, D, E, F, G, [[and]] H,
we can [[choose]] a code with three bits per character, for example

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p2 -->

## 2.3.4 · BACADAEAFABBAAAGAH

> [!summary] Takeaway
> BACADAEAFABBAAAGAH

**Key:** BACADAEAFABBAAAGAH The source illustrates bacadaeafabbaaagah.

<details><summary>Brief (verbatim)</summary>

- BACADAEAFABBAAAGAH

</details>

<details><summary>Full source</summary>

BACADAEAFABBAAAGAH

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p3 -->

## 2.3.4 · is encoded as

> [!summary] Takeaway
> is encoded as the string of 54 bits

**Key:** is encoded as the string of 54 bits The source illustrates is encoded as.

<details><summary>Brief (verbatim)</summary>

- is encoded as the string of 54 bits

</details>

<details><summary>Full source</summary>

is encoded as the string of 54 bits

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p4 -->

## 2.3.4 · 001000010000011000100000101000001001000000000110000111

> [!summary] Takeaway
> 001000010000011000100000101000001001000000000110000111

**Key:** 001000010000011000100000101000001001000000000110000111 The source illustrates 001000010000011000100000101000001001000000000110000111.

<details><summary>Brief (verbatim)</summary>

- 001000010000011000100000101000001001000000000110000111

</details>

<details><summary>Full source</summary>

001000010000011000100000101000001001000000000110000111

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p5 -->

## 2.3.4 · Codes such as

> [!summary] Takeaway
> Codes such as ASCII and the A-through-H code above are known as fixed-length codes, because they represent each symbol in the message with the same number of bits.

**Key:** Codes such as ASCII and the A-through-H code above are known as fixed-length codes, because they represent each symbol in the message with the same number of bits. It is sometimes advantageous to use variable-length codes, in which different symbols may be represented by different numbers of bits.

<details><summary>Brief (verbatim)</summary>

- Codes such as ASCII and the A-through-H code above are known as fixed-length codes, because they represent each symbol in the message with the same number of bits.
- It is sometimes advantageous to use variable-length codes, in which different symbols may be represented by different numbers of bits.

</details>

<details><summary>Full source</summary>

Codes such as [[ASCII]] [[and]] the [[A-through-H]] code above [[are]] known as [[fixed-length]] codes, because [[they]] represent each symbol in the message
with the same number of bits.  It is [[sometimes]] advantageous to [[use]] variable-length codes, in which different symbols may be
represented by different [[numbers]] of bits.  For example, [[Morse]] code
[[does]] not [[use]] the same number of dots [[and]] dashes for each letter of the
alphabet.  In particular, E, the most frequent letter, is represented
by a single dot.  In general, if [[our]] messages [[are]] such that some
symbols appear very frequently [[and]] some very rarely, we can encode
[[data]] more efficiently (i.e., [[using]] fewer bits per message) if we
assign shorter codes to the frequent symbols.  Consider the following
alternative code for the letters A through H:

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p6 -->

## 2.3.4 · 100010100101101100011010100100000111001111

> [!summary] Takeaway
> 100010100101101100011010100100000111001111

**Key:** 100010100101101100011010100100000111001111 The source illustrates 100010100101101100011010100100000111001111.

<details><summary>Brief (verbatim)</summary>

- 100010100101101100011010100100000111001111

</details>

<details><summary>Full source</summary>

100010100101101100011010100100000111001111

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p7 -->

## 2.3.4 · This string contains

> [!summary] Takeaway
> This string contains 42 bits, so it saves more than 20% in space in comparison with the fixed-length code shown above.

**Key:** This string contains 42 bits, so it saves more than 20% in space in comparison with the fixed-length code shown above. The source illustrates this string contains.

<details><summary>Brief (verbatim)</summary>

- This string contains 42 bits, so it saves more than 20% in space in comparison with the fixed-length code shown above.

</details>

<details><summary>Full source</summary>

This string contains 42 bits, so it saves more than 20% in space in
comparison with the [[fixed-length]] code shown above.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p8 -->

## 2.3.4 · One of the

> [!summary] Takeaway
> One of the difficulties of using a variable-length code is knowing when you have reached the end of a symbol in reading a sequence of zeros and ones.

**Key:** One of the difficulties of using a variable-length code is knowing when you have reached the end of a symbol in reading a sequence of zeros and ones. Morse code solves this problem by using a special separator code (in this case, a pause) after the sequence of dots and dashes for each letter.

<details><summary>Brief (verbatim)</summary>

- One of the difficulties of using a variable-length code is knowing when you have reached the end of a symbol in reading a sequence of zeros and ones.
- Morse code solves this problem by using a special separator code (in this case, a pause) after the sequence of dots and dashes for each letter.

</details>

<details><summary>Full source</summary>

[[One]] of the difficulties of [[using]] a variable-length code is knowing
when [[you]] have reached the end of a symbol in reading a sequence of
zeros [[and]] ones.  [[Morse]] code solves this problem by [[using]] a special separator code (in this case, a pause) after the sequence of
dots [[and]] dashes for each letter.  [[Another]] solution is to [[design]] the
code in such a way that no [[complete]] code for [[any]] symbol is the
beginning (or [[prefix]] ) of the code for [[another]] symbol.  Such a
code is called a [[prefix]] code .  In the example above, A is
encoded by 0 [[and]] B is encoded by 100, so no other symbol can have a
code that begins with 0 or with 100.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p9 -->

## 2.3.4 · In general, we

> [!summary] Takeaway
> In general, we can attain significant savings if we use variable-length prefix codes that take advantage of the relative frequencies of the symbols in the messages to be encoded.

**Key:** In general, we can attain significant savings if we use variable-length prefix codes that take advantage of the relative frequencies of the symbols in the messages to be encoded. One particular scheme for doing this is called the Huffman encoding method, after its discoverer, David Huffman.

<details><summary>Brief (verbatim)</summary>

- In general, we can attain significant savings if we use variable-length prefix codes that take advantage of the relative frequencies of the symbols in the messages to be encoded.
- One particular scheme for doing this is called the Huffman encoding method, after its discoverer, David Huffman.

</details>

<details><summary>Full source</summary>

In general, we can attain significant savings if we [[use]]
variable-length [[prefix]] codes that take advantage of the relative
frequencies of the symbols in the messages to be encoded.  [[One]]
particular [[scheme]] for doing this is called the [[Huffman]] encoding
method, after [[its]] discoverer, [[David Huffman]].  A [[Huffman]] code can be
represented as a binary tree whose leaves [[are]] the symbols that [[are]]
encoded.  At each [[non-leaf]] node of the tree there is a set containing
all the symbols in the leaves that lie below the node.  In [[addition]],
each symbol at a leaf is assigned a weight (which is [[its]]
relative frequency), [[and]] each [[non-leaf]]
node contains a weight that is the sum of all the weights of the
leaves lying below it.  The weights [[are]] not used in the encoding or
the decoding process.  We will [[see]] below [[how]] [[they]] [[are]] used to [[help]]
construct the tree.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p10 -->

## 2.3.4 · Figure 2.18

> [!summary] Takeaway
> Figure 2.18 shows the Huffman tree for the A-through-H code given above.

**Key:** Figure 2.18 shows the Huffman tree for the A-through-H code given above. The weights at the leaves indicate that the tree was designed for messages in which A appears with relative frequency 8, B with relative frequency 3, and the other letters each with relative frequency 1.

<details><summary>Brief (verbatim)</summary>

- Figure 2.18 shows the Huffman tree for the A-through-H code given above.
- The weights at the leaves indicate that the tree was designed for messages in which A appears with relative frequency 8, B with relative frequency 3, and the other letters each with relative frequency 1.

</details>

<details><summary>Full source</summary>

[[Figure]] 2.18 shows the [[Huffman]] tree for the [[A-through-H]]
code [[given]] above.  The weights at the leaves
indicate that the tree was designed for messages in which A appears
with relative frequency 8, B with relative frequency 3, [[and]] the
other letters each with relative frequency 1.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p11 -->

## 2.3.4 · Given a Huffman

> [!summary] Takeaway
> Given a Huffman tree, we can find the encoding of any symbol by starting at the root and moving down until we reach the leaf that holds the symbol.

**Key:** Given a Huffman tree, we can find the encoding of any symbol by starting at the root and moving down until we reach the leaf that holds the symbol. Each time we move down a left branch we add a 0 to the code, and each time we move down a right branch we add a 1.

<details><summary>Brief (verbatim)</summary>

- Given a Huffman tree, we can find the encoding of any symbol by starting at the root and moving down until we reach the leaf that holds the symbol.
- Each time we move down a left branch we add a 0 to the code, and each time we move down a right branch we add a 1.

</details>

<details><summary>Full source</summary>

[[Given]] a [[Huffman]] tree, we can [[find]] the encoding of [[any]] symbol by
starting at the root [[and]] moving down until we reach the leaf that
holds the symbol.  Each time we move down a left [[branch]] we [[add]] a 0 to
the code, [[and]] each time we move down a right [[branch]] we [[add]] a 1.  (We
decide which [[branch]] to follow by testing to [[see]] which [[branch]] [[either]] is
the leaf node for the symbol or contains the symbol in [[its]] set.)  For
example, starting from the root of the tree in
[[figure]] 2.18 , we arrive at the leaf for D by following a
right [[branch]], then a left [[branch]], then a right [[branch]], then a right
[[branch]]; [[hence]], the code for D is 1011.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p12 -->

## 2.3.4 · To decode a

> [!summary] Takeaway
> To decode a bit sequence using a Huffman tree, we begin at the root and use the successive zeros and ones of the bit sequence to determine whether to move down the left or the right branch.

**Key:** To decode a bit sequence using a Huffman tree, we begin at the root and use the successive zeros and ones of the bit sequence to determine whether to move down the left or the right branch. Each time we come to a leaf, we have generated a new symbol in the message, at which point we start over from the root of the tree to find the next symbol.

<details><summary>Brief (verbatim)</summary>

- To decode a bit sequence using a Huffman tree, we begin at the root and use the successive zeros and ones of the bit sequence to determine whether to move down the left or the right branch.
- Each time we come to a leaf, we have generated a new symbol in the message, at which point we start over from the root of the tree to find the next symbol.

</details>

<details><summary>Full source</summary>

To decode a bit sequence [[using]] a [[Huffman]] tree, we [[begin]] at the root
[[and]] [[use]] the successive zeros [[and]] ones of the bit sequence to [[determine]]
whether to move down the left or the right [[branch]].  Each time we come
to a leaf, we have generated a new symbol in the message, at which
point we [[start]] over from the root of the tree to [[find]] the [[next]] symbol.
For example, [[suppose]] we [[are]] [[given]] the tree above [[and]] the sequence
10001010.  Starting at the root, we move down the right [[branch]], ([[since]]
the first bit of the string is 1), then down the left [[branch]] ([[since]]
the second bit is 0), then down the left [[branch]] ([[since]] the third bit
is also 0).  This brings us to the leaf for B, so the first symbol of
the decoded message is B.  Now we [[start]] [[again]] at the root, [[and]] we [[make]]
a left move because the [[next]] bit in the string is 0.  This brings us
to the leaf for A.  Then we [[start]] [[again]] at the root with the rest of
the string 1010, so we move right, left, right, left [[and]] reach C.
Thus, the entire message is [[BAC]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p13 -->

## 2.3.4 · Given an “alphabet

> [!summary] Takeaway
> Given an “alphabet” of symbols and their relative frequencies, how do we construct the “best” code?

**Key:** Given an “alphabet” of symbols and their relative frequencies, how do we construct the “best” code? (In other words, which tree will encode messages with the fewest bits?) Huffman gave an algorithm for doing this and showed that the resulting code is indeed the best variable-length code for messages where the relative frequency of the symbols matches the frequencies with which the code was constructed.

<details><summary>Brief (verbatim)</summary>

- Given an “alphabet” of symbols and their relative frequencies, how do we construct the “best” code?
- (In other words, which tree will encode messages with the fewest bits?) Huffman gave an algorithm for doing this and showed that the resulting code is indeed the best variable-length code for messages where the relative frequency of the symbols matches the frequencies with which the code was constructed.

</details>

<details><summary>Full source</summary>

[[Given]] an “alphabet” of symbols [[and]] [[their]] relative frequencies, [[how]]
do we construct the “best” code?  (In other words, which tree will
encode messages with the fewest bits?)  [[Huffman]] gave an [[algorithm]] for
doing this [[and]] showed that the resulting code is [[indeed]] the best
variable-length code for messages where the relative frequency of the
symbols matches the frequencies with which the code was constructed. We will not prove this optimality of [[Huffman]] codes [[here]], [[but]] we will
[[show]] [[how]] [[Huffman]] trees [[are]] constructed. 42

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p14 -->

## 2.3.4 · The algorithm for

> [!summary] Takeaway
> The algorithm for generating a Huffman tree is very simple.

**Key:** The algorithm for generating a Huffman tree is very simple. The idea is to arrange the tree so that the symbols with the lowest frequency appear farthest away from the root.

<details><summary>Brief (verbatim)</summary>

- The algorithm for generating a Huffman tree is very simple.
- The idea is to arrange the tree so that the symbols with the lowest frequency appear farthest away from the root.

</details>

<details><summary>Full source</summary>

The [[algorithm]] for generating a [[Huffman]] tree is very simple. The idea
is to arrange the tree so that the symbols with the lowest frequency
appear farthest away from the root. [[Begin]] with the set of leaf nodes,
containing symbols [[and]] [[their]] frequencies, as determined by the initial [[data]]
from which the code is to be constructed. Now [[find]] [[two]] leaves with
the lowest weights [[and]] merge them to [[produce]] a node that has these
[[two]] nodes as [[its]] left [[and]] right branches. The weight of the new node
is the sum of the [[two]] weights. Remove the [[two]] leaves from the
original set [[and]] replace them by this new node. Now continue this
process. At each step, merge [[two]] nodes with the smallest weights,
removing them from the set [[and]] replacing them with a node that has
these [[two]] as [[its]] left [[and]] right branches. The process stops when
there is only [[one]] node left, which is the root of the entire tree.
[[Here]] is [[how]] the [[Huffman]] tree of [[figure]] 2.18 was generated:

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p15 -->

## 2.3.4 · Merge

> [!summary] Takeaway
> Merge

**Key:** Merge The source illustrates merge.

<details><summary>Brief (verbatim)</summary>

- Merge

</details>

<details><summary>Full source</summary>

Merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p16 -->

## 2.3.4 · Merge

> [!summary] Takeaway
> Merge

**Key:** Merge The source illustrates merge.

<details><summary>Brief (verbatim)</summary>

- Merge

</details>

<details><summary>Full source</summary>

Merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p17 -->

## 2.3.4 · Merge

> [!summary] Takeaway
> Merge

**Key:** Merge The source illustrates merge.

<details><summary>Brief (verbatim)</summary>

- Merge

</details>

<details><summary>Full source</summary>

Merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p18 -->

## 2.3.4 · Merge

> [!summary] Takeaway
> Merge

**Key:** Merge The source illustrates merge.

<details><summary>Brief (verbatim)</summary>

- Merge

</details>

<details><summary>Full source</summary>

Merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p19 -->

## 2.3.4 · Merge

> [!summary] Takeaway
> Merge

**Key:** Merge The source illustrates merge.

<details><summary>Brief (verbatim)</summary>

- Merge

</details>

<details><summary>Full source</summary>

Merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p20 -->

## 2.3.4 · Merge

> [!summary] Takeaway
> Merge

**Key:** Merge The source illustrates merge.

<details><summary>Brief (verbatim)</summary>

- Merge

</details>

<details><summary>Full source</summary>

Merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p21 -->

## 2.3.4 · Final merge

> [!summary] Takeaway
> Final merge

**Key:** Final merge The source illustrates final merge.

<details><summary>Brief (verbatim)</summary>

- Final merge

</details>

<details><summary>Full source</summary>

Final merge

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p22 -->

## 2.3.4 · In the exercises

> [!summary] Takeaway
> In the exercises below we will work with a system that uses Huffman trees to encode and decode messages and generates Huffman trees according to the algorithm outlined above.

**Key:** In the exercises below we will work with a system that uses Huffman trees to encode and decode messages and generates Huffman trees according to the algorithm outlined above. We will begin by discussing how trees are represented.

<details><summary>Brief (verbatim)</summary>

- In the exercises below we will work with a system that uses Huffman trees to encode and decode messages and generates Huffman trees according to the algorithm outlined above.
- We will begin by discussing how trees are represented.

</details>

<details><summary>Full source</summary>

In the [[exercises]] below we will work with a system that uses
[[Huffman]] trees to encode [[and]] decode messages [[and]] generates [[Huffman]]
trees [[according]] to the [[algorithm]] outlined above.  We will [[begin]] by
discussing [[how]] trees [[are]] represented.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p23 -->

## 2.3.4 · Leaves of the

> [!summary] Takeaway
> Leaves of the tree are represented by a list consisting of the symbol leaf , the symbol at the leaf, and the weight:

**Key:** Leaves of the tree are represented by a list consisting of the symbol leaf , the symbol at the leaf, and the weight: The source illustrates leaves of the.

<details><summary>Brief (verbatim)</summary>

- Leaves of the tree are represented by a list consisting of the symbol leaf , the symbol at the leaf, and the weight:

</details>

<details><summary>Full source</summary>

Leaves of the tree [[are]] represented by a [[list]] consisting of the
symbol leaf , the symbol at the leaf, [[and]] the weight:

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p24 -->

## 2.3.4 · define (make-leaf symbol

> [!summary] Takeaway
> (define (make-leaf symbol weight) (list 'leaf symbol weight)) (define (leaf? object) (eq? (car object) 'leaf)) (define (symbol-leaf x) (cadr x)) (define (weight-leaf x) (caddr x))

**Key:** (define (make-leaf symbol weight) (list 'leaf symbol weight)) (define (leaf? object) (eq? (car object) 'leaf)) (define (symbol-leaf x) (cadr x)) (define (weight-leaf x) (caddr x)) The source illustrates define (make-leaf symbol.

<details><summary>Brief (verbatim)</summary>

- (define (make-leaf symbol weight) (list 'leaf symbol weight)) (define (leaf? object) (eq? (car object) 'leaf)) (define (symbol-leaf x) (cadr x)) (define (weight-leaf x) (caddr x))

</details>

<details><summary>Full source</summary>

(define ([[make-leaf]] symbol weight)

  ([[list]] 'leaf symbol weight))
(define (leaf? object)

  (eq? (car object) 'leaf))
(define ([[symbol-leaf]] x) (cadr x))
(define (weight-leaf x) (caddr x))

</details>

```scheme
(define (make-leaf symbol weight)

  (list 'leaf symbol weight))
(define (leaf? object)

  (eq? (car object) 'leaf))
(define (symbol-leaf x) (cadr x))
(define (weight-leaf x) (caddr x))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p25 -->

## 2.3.4 · A general tree

> [!summary] Takeaway
> A general tree will be a list of a left branch, a right branch, a set of symbols, and a weight.

**Key:** A general tree will be a list of a left branch, a right branch, a set of symbols, and a weight. The set of symbols will be simply a list of the symbols, rather than some more sophisticated set representation.

<details><summary>Brief (verbatim)</summary>

- A general tree will be a list of a left branch, a right branch, a set of symbols, and a weight.
- The set of symbols will be simply a list of the symbols, rather than some more sophisticated set representation.

</details>

<details><summary>Full source</summary>

A general tree will be a [[list]] of a left [[branch]], a right [[branch]], a set
of symbols, [[and]] a weight.  The set of symbols will be simply a [[list]] of
the symbols, [[rather]] than some more sophisticated set representation.
When we [[make]] a tree by merging [[two]] nodes, we obtain the weight of the
tree as the sum of the weights of the nodes, [[and]] the set of symbols as
the union of the sets of symbols for the nodes.  [[Since]] [[our]] symbol sets [[are]]
represented as lists, we can form the union by [[using]] the append procedure we defined in [[section]] 2.2.1 :

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p26 -->

## 2.3.4 · define (make-code-tree left

> [!summary] Takeaway
> (define (make-code-tree left right) (list left right (append (symbols left) (symbols right)) (+ (weight left) (weight right))))

**Key:** (define (make-code-tree left right) (list left right (append (symbols left) (symbols right)) (+ (weight left) (weight right)))) The source illustrates define (make-code-tree left.

<details><summary>Brief (verbatim)</summary>

- (define (make-code-tree left right) (list left right (append (symbols left) (symbols right)) (+ (weight left) (weight right))))

</details>

<details><summary>Full source</summary>

(define ([[make-code-tree]] left right)

  ([[list]] left

        right

        (append (symbols left) (symbols right))

        (+ (weight left) (weight right))))

</details>

```scheme
(define (make-code-tree left right)

  (list left

        right

        (append (symbols left) (symbols right))

        (+ (weight left) (weight right))))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p27 -->

## 2.3.4 · If we make

> [!summary] Takeaway
> If we make a tree in this way, we have the following selectors:

**Key:** If we make a tree in this way, we have the following selectors: The source illustrates if we make.

<details><summary>Brief (verbatim)</summary>

- If we make a tree in this way, we have the following selectors:

</details>

<details><summary>Full source</summary>

If we [[make]] a tree in this way, we have the following selectors:

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p28 -->

## 2.3.4 · define (left-branch tree

> [!summary] Takeaway
> (define (left-branch tree) (car tree)) (define (right-branch tree) (cadr tree)) (define (symbols tree) (if (leaf? tree) (list (symbol-leaf tree)) (caddr tree))) (define (weight tree) (if (leaf? tree) (weight-leaf tree) (cadddr tree)))

**Key:** (define (left-branch tree) (car tree)) (define (right-branch tree) (cadr tree)) (define (symbols tree) (if (leaf? tree) (list (symbol-leaf tree)) (caddr tree))) (define (weight tree) (if (leaf? tree) (weight-leaf tree) (cadddr tree))) The source illustrates define (left-branch tree.

<details><summary>Brief (verbatim)</summary>

- (define (left-branch tree) (car tree)) (define (right-branch tree) (cadr tree)) (define (symbols tree) (if (leaf? tree) (list (symbol-leaf tree)) (caddr tree))) (define (weight tree) (if (leaf? tree) (weight-leaf tree) (cadddr tree)))

</details>

<details><summary>Full source</summary>

(define ([[left-branch]] tree) (car tree))

(define ([[right-branch]] tree) (cadr tree))
(define (symbols tree)

  (if (leaf? tree)

      ([[list]] ([[symbol-leaf]] tree))

      (caddr tree)))
(define (weight tree)

  (if (leaf? tree)

      (weight-leaf tree)

      (cadddr tree)))

</details>

```scheme
(define (left-branch tree) (car tree))

(define (right-branch tree) (cadr tree))
(define (symbols tree)

  (if (leaf? tree)

      (list (symbol-leaf tree))

      (caddr tree)))
(define (weight tree)

  (if (leaf? tree)

      (weight-leaf tree)

      (cadddr tree)))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p29 -->

## 2.3.4 · The procedures symbols

> [!summary] Takeaway
> The procedures symbols and weight must do something slightly different depending on whether they are called with a leaf or a general tree.

**Key:** The procedures symbols and weight must do something slightly different depending on whether they are called with a leaf or a general tree. These are simple examples of generic procedures (procedures that can handle more than one kind of data), which we will have much more to say about in sections 2.4 and 2.5 .

<details><summary>Brief (verbatim)</summary>

- The procedures symbols and weight must do something slightly different depending on whether they are called with a leaf or a general tree.
- These are simple examples of generic procedures (procedures that can handle more than one kind of data), which we will have much more to say about in sections 2.4 and 2.5 .

</details>

<details><summary>Full source</summary>

The [[procedures]] symbols [[and]] weight must do something
slightly different [[depending]] on whether [[they]] [[are]] called with a leaf or
a general tree.  These [[are]] simple examples of generic
[[procedures]] ([[procedures]] that can handle more than [[one]] kind of [[data]]),
which we will have much more to say about in
sections 2.4 [[and]] 2.5 .

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p30 -->

## 2.3.4 · The following procedure

> [!summary] Takeaway
> The following procedure implements the decoding algorithm.

**Key:** The following procedure implements the decoding algorithm. It takes as arguments a list of zeros and ones, together with a Huffman tree.

<details><summary>Brief (verbatim)</summary>

- The following procedure implements the decoding algorithm.
- It takes as arguments a list of zeros and ones, together with a Huffman tree.

</details>

<details><summary>Full source</summary>

The following procedure implements the decoding [[algorithm]].
It takes as arguments a [[list]] of zeros [[and]] ones, together with
a [[Huffman]] tree.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p31 -->

## 2.3.4 · define (decode bits

> [!summary] Takeaway
> (define (decode bits tree) (define (decode-1 bits current-branch) (if (null? bits) '() (let ((next-branch (choose-branch (car bits) current-branch))) (if (leaf? next-branch) (cons (symbol-leaf next-branch) (decode-1 (cdr bits) tree)) (decode-1 (cdr bits) next-branch))))) (decode-1 bits tree)) (define (choose-branch bit branch) (cond ((= bit 0) (left-branch branch)) ((= bit 1) (right-branch branch)) (else (error "bad bit -- CHOOSE-BRANCH" bit))))

**Key:** (define (decode bits tree) (define (decode-1 bits current-branch) (if (null? bits) '() (let ((next-branch (choose-branch (car bits) current-branch))) (if (leaf? next-branch) (cons (symbol-leaf next-branch) (decode-1 (cdr bits) tree)) (decode-1 (cdr bits) next-branch))))) (decode-1 bits tree)) (define (choose-branch bit branch) (cond ((= bit 0) (left-branch branch)) ((= bit 1) (right-branch branch)) (else (error "bad bit -- CHOOSE-BRANCH" bit)))) The source illustrates define (decode bits.

<details><summary>Brief (verbatim)</summary>

- (define (decode bits tree) (define (decode-1 bits current-branch) (if (null? bits) '() (let ((next-branch (choose-branch (car bits) current-branch))) (if (leaf? next-branch) (cons (symbol-leaf next-branch) (decode-1 (cdr bits) tree)) (decode-1 (cdr bits) next-branch))))) (decode-1 bits tree)) (define (choose-branch bit branch) (cond ((= bit 0) (left-branch branch)) ((= bit 1) (right-branch branch)) (else (error "bad bit -- CHOOSE-BRANCH" bit))))

</details>

<details><summary>Full source</summary>

(define (decode bits tree)

  (define (decode-1 bits current-[[branch]])

    (if (null? bits)

        '()

        ([[let]] (([[next]]-[[branch]]

               ([[choose-branch]] (car bits) current-[[branch]])))

          (if (leaf? [[next]]-[[branch]])

              ([[cons]] ([[symbol-leaf]] [[next]]-[[branch]])

                    (decode-1 (cdr bits) tree))

              (decode-1 (cdr bits) [[next]]-[[branch]])))))

  (decode-1 bits tree))

(define ([[choose-branch]] bit [[branch]])

  (cond ((= bit 0) ([[left-branch]] [[branch]]))

        ((= bit 1) ([[right-branch]] [[branch]]))

        ([[else]] ([[error]] "[[bad]] bit -- [[CHOOSE-BRANCH]]" bit))))

</details>

```scheme
(define (decode bits tree)

  (define (decode-1 bits current-branch)

    (if (null? bits)

        '()

        (let ((next-branch

               (choose-branch (car bits) current-branch)))

          (if (leaf? next-branch)

              (cons (symbol-leaf next-branch)

                    (decode-1 (cdr bits) tree))

              (decode-1 (cdr bits) next-branch)))))

  (decode-1 bits tree))

(define (choose-branch bit branch)

  (cond ((= bit 0) (left-branch branch))

        ((= bit 1) (right-branch branch))

        (else (error "bad bit -- CHOOSE-BRANCH" bit))))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p32 -->

## 2.3.4 · The procedure decode-1

> [!summary] Takeaway
> The procedure decode-1 takes two arguments: the list of remaining bits and the current position in the tree.

**Key:** The procedure decode-1 takes two arguments: the list of remaining bits and the current position in the tree. It keeps moving “down” the tree, choosing a left or a right branch according to whether the next bit in the list is a zero or a one.

<details><summary>Brief (verbatim)</summary>

- The procedure decode-1 takes two arguments: the list of remaining bits and the current position in the tree.
- It keeps moving “down” the tree, choosing a left or a right branch according to whether the next bit in the list is a zero or a one.

</details>

<details><summary>Full source</summary>

The procedure decode-1 takes [[two]] arguments: the [[list]] of remaining bits
[[and]] the current position in the tree.  It keeps moving
“down” the tree, choosing a left or a right [[branch]] [[according]] to
whether the [[next]] bit in the [[list]] is a zero or a [[one]].  (This is done
with the procedure [[choose-branch]] .)  When it reaches a leaf, it
returns the symbol at that leaf as the [[next]] symbol in the message by [[cons]] ing it onto the result of decoding
the rest of the message, starting at the root of the tree.
[[Note]] the [[error]] [[check]] in the final clause of [[choose-branch]] , which
complains if the procedure finds something other than a zero or a [[one]] in the
input [[data]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p33 -->

## 2.3.4 · In our representation

> [!summary] Takeaway
> In our representation of trees, each non-leaf node contains a set of symbols, which we have represented as a simple list.

**Key:** In our representation of trees, each non-leaf node contains a set of symbols, which we have represented as a simple list. However, the tree-generating algorithm discussed above requires that we also work with sets of leaves and trees, successively merging the two smallest items.

<details><summary>Brief (verbatim)</summary>

- In our representation of trees, each non-leaf node contains a set of symbols, which we have represented as a simple list.
- However, the tree-generating algorithm discussed above requires that we also work with sets of leaves and trees, successively merging the two smallest items.

</details>

<details><summary>Full source</summary>

In [[our]] representation of trees, each [[non-leaf]] node contains a set of
symbols, which we have represented as a simple [[list]].  However, the
tree-generating [[algorithm]] discussed above requires that we also work
with sets of leaves [[and]] trees, successively merging the [[two]] smallest
items.  [[Since]] we will be required to repeatedly [[find]] the smallest item
in a set, it is convenient to [[use]] an [[ordered]] representation for this
kind of set.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p34 -->

## 2.3.4 · We will represent

> [!summary] Takeaway
> We will represent a set of leaves and trees as a list of elements, arranged in increasing order of weight.

**Key:** We will represent a set of leaves and trees as a list of elements, arranged in increasing order of weight. The following adjoin-set procedure for constructing sets is similar to the one described in exercise 2.61 ; however, items are compared by their weights, and the element being added to the set is never already in it.

<details><summary>Brief (verbatim)</summary>

- We will represent a set of leaves and trees as a list of elements, arranged in increasing order of weight.
- The following adjoin-set procedure for constructing sets is similar to the one described in exercise 2.61 ; however, items are compared by their weights, and the element being added to the set is never already in it.

</details>

<details><summary>Full source</summary>

We will represent a set of leaves [[and]] trees as a [[list]] of [[elements]],
arranged in [[increasing]] order of weight.  The following [[adjoin-set]] procedure for [[constructing]] sets is similar to the [[one]]
described in exercise 2.61 ; however, items [[are]] compared
by [[their]] weights, [[and]] the element being added to the set is
never [[already]] in it.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p35 -->

## 2.3.4 · define (adjoin-set x

> [!summary] Takeaway
> (define (adjoin-set x set) (cond ((null? set) (list x)) ((< (weight x) (weight (car set))) (cons x set)) (else (cons (car set) (adjoin-set x (cdr set))))))

**Key:** (define (adjoin-set x set) (cond ((null? set) (list x)) ((< (weight x) (weight (car set))) (cons x set)) (else (cons (car set) (adjoin-set x (cdr set)))))) The source illustrates define (adjoin-set x.

<details><summary>Brief (verbatim)</summary>

- (define (adjoin-set x set) (cond ((null? set) (list x)) ((< (weight x) (weight (car set))) (cons x set)) (else (cons (car set) (adjoin-set x (cdr set))))))

</details>

<details><summary>Full source</summary>

(define ([[adjoin-set]] x set)

  (cond ((null? set) ([[list]] x))

        ((< (weight x) (weight (car set))) ([[cons]] x set))

        ([[else]] ([[cons]] (car set)

                    ([[adjoin-set]] x (cdr set))))))

</details>

```scheme
(define (adjoin-set x set)

  (cond ((null? set) (list x))

        ((< (weight x) (weight (car set))) (cons x set))

        (else (cons (car set)

                    (adjoin-set x (cdr set))))))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p36 -->

## 2.3.4 · The following procedure

> [!summary] Takeaway
> The following procedure takes a list of symbol-frequency pairs such as ((A 4) (B 2) (C 1) (D 1)) and constructs an initial ordered set of leaves, ready to be merged according to the Huffman algorithm:

**Key:** The following procedure takes a list of symbol-frequency pairs such as ((A 4) (B 2) (C 1) (D 1)) and constructs an initial ordered set of leaves, ready to be merged according to the Huffman algorithm: The source illustrates the following procedure.

<details><summary>Brief (verbatim)</summary>

- The following procedure takes a list of symbol-frequency pairs such as ((A 4) (B 2) (C 1) (D 1)) and constructs an initial ordered set of leaves, ready to be merged according to the Huffman algorithm:

</details>

<details><summary>Full source</summary>

The following procedure takes a [[list]] of
[[symbol-frequency]] [[pairs]] such as ((A 4) (B 2) (C 1) (D 1)) [[and]]
constructs an initial [[ordered]] set of leaves, ready to be merged
[[according]] to the [[Huffman]] [[algorithm]]:

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p37 -->

## 2.3.4 · define (make-leaf-set pairs

> [!summary] Takeaway
> (define (make-leaf-set pairs) (if (null? pairs) '() (let ((pair (car pairs))) (adjoin-set (make-leaf (car pair) ; symbol (cadr pair)) ; frequency (make-leaf-set (cdr pairs))))))

**Key:** (define (make-leaf-set pairs) (if (null? pairs) '() (let ((pair (car pairs))) (adjoin-set (make-leaf (car pair) ; symbol (cadr pair)) ; frequency (make-leaf-set (cdr pairs)))))) The source illustrates define (make-leaf-set pairs.

<details><summary>Brief (verbatim)</summary>

- (define (make-leaf-set pairs) (if (null? pairs) '() (let ((pair (car pairs))) (adjoin-set (make-leaf (car pair) ; symbol (cadr pair)) ; frequency (make-leaf-set (cdr pairs))))))

</details>

<details><summary>Full source</summary>

(define ([[make-leaf-set]] [[pairs]])

  (if (null? [[pairs]])

      '()

      ([[let]] ((pair (car [[pairs]])))

        ([[adjoin-set]] ([[make-leaf]] (car pair)    ; symbol

                               (cadr pair))  ; frequency

                    ([[make-leaf-set]] (cdr [[pairs]]))))))

</details>

```scheme
(define (make-leaf-set pairs)

  (if (null? pairs)

      '()

      (let ((pair (car pairs)))

        (adjoin-set (make-leaf (car pair)    ; symbol

                               (cadr pair))  ; frequency

                    (make-leaf-set (cdr pairs))))))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p38 -->

## 2.3.4 · Exercise 2.67

> [!summary] Takeaway
> Exercise 2.67.

**Key:** Exercise 2.67. Define an encoding tree and a sample message:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.67.
- Define an encoding tree and a sample message:

</details>

<details><summary>Full source</summary>

Exercise 2.67. Define an encoding tree [[and]] a sample message:

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p39 -->

## 2.3.4 · define sample-tree (make-code-tree

> [!summary] Takeaway
> (define sample-tree (make-code-tree (make-leaf 'A 4) (make-code-tree (make-leaf 'B 2) (make-code-tree (make-leaf 'D 1) (make-leaf 'C 1))))) (define sample-message '(0 1 1 0 0 1 0 1 0 1 1 1 0))

**Key:** (define sample-tree (make-code-tree (make-leaf 'A 4) (make-code-tree (make-leaf 'B 2) (make-code-tree (make-leaf 'D 1) (make-leaf 'C 1))))) (define sample-message '(0 1 1 0 0 1 0 1 0 1 1 1 0)) The source illustrates define sample-tree (make-code-tree.

<details><summary>Brief (verbatim)</summary>

- (define sample-tree (make-code-tree (make-leaf 'A 4) (make-code-tree (make-leaf 'B 2) (make-code-tree (make-leaf 'D 1) (make-leaf 'C 1))))) (define sample-message '(0 1 1 0 0 1 0 1 0 1 1 1 0))

</details>

<details><summary>Full source</summary>

(define sample-tree

  ([[make-code-tree]] ([[make-leaf]] 'A 4)

                  ([[make-code-tree]]

                   ([[make-leaf]] 'B 2)

                   ([[make-code-tree]] ([[make-leaf]] 'D 1)

                                   ([[make-leaf]] 'C 1)))))


(define sample-message '(0 1 1 0 0 1 0 1 0 1 1 1 0))

</details>

```scheme
(define sample-tree

  (make-code-tree (make-leaf 'A 4)

                  (make-code-tree

                   (make-leaf 'B 2)

                   (make-code-tree (make-leaf 'D 1)

                                   (make-leaf 'C 1)))))


(define sample-message '(0 1 1 0 0 1 0 1 0 1 1 1 0))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p40 -->

## 2.3.4 · Use the decode

> [!summary] Takeaway
> Use the decode procedure to decode the message, and give the result.

**Key:** Use the decode procedure to decode the message, and give the result. The source illustrates use the decode.

<details><summary>Brief (verbatim)</summary>

- Use the decode procedure to decode the message, and give the result.

</details>

<details><summary>Full source</summary>

[[Use]] the decode procedure to decode the
message, [[and]] [[give]] the result.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p41 -->

## 2.3.4 · Exercise 2.68

> [!summary] Takeaway
> Exercise 2.68.

**Key:** Exercise 2.68. The encode procedure takes as arguments a message and a tree and produces the list of bits that gives the encoded message.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.68.
- The encode procedure takes as arguments a message and a tree and produces the list of bits that gives the encoded message.

</details>

<details><summary>Full source</summary>

Exercise 2.68. The encode procedure takes as arguments a message [[and]] a tree [[and]]
produces the [[list]] of bits that gives the encoded message.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p42 -->

## 2.3.4 · define (encode message

> [!summary] Takeaway
> (define (encode message tree) (if (null? message) '() (append (encode-symbol (car message) tree) (encode (cdr message) tree))))

**Key:** (define (encode message tree) (if (null? message) '() (append (encode-symbol (car message) tree) (encode (cdr message) tree)))) The source illustrates define (encode message.

<details><summary>Brief (verbatim)</summary>

- (define (encode message tree) (if (null? message) '() (append (encode-symbol (car message) tree) (encode (cdr message) tree))))

</details>

<details><summary>Full source</summary>

(define (encode message tree)

  (if (null? message)

      '()

      (append ([[encode-symbol]] (car message) tree)

              (encode (cdr message) tree))))

</details>

```scheme
(define (encode message tree)

  (if (null? message)

      '()

      (append (encode-symbol (car message) tree)

              (encode (cdr message) tree))))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p43 -->

## 2.3.4 · Encode-symbol is a

> [!summary] Takeaway
> Encode-symbol is a procedure, which you must write, that returns the list of bits that encodes a given symbol according to a given tree.

**Key:** Encode-symbol is a procedure, which you must write, that returns the list of bits that encodes a given symbol according to a given tree. You should design encode-symbol so that it signals an error if the symbol is not in the tree at all.

<details><summary>Brief (verbatim)</summary>

- Encode-symbol is a procedure, which you must write, that returns the list of bits that encodes a given symbol according to a given tree.
- You should design encode-symbol so that it signals an error if the symbol is not in the tree at all.

</details>

<details><summary>Full source</summary>

[[Encode-symbol]] is a procedure, which [[you]] must [[write]], that returns
the [[list]] of bits that encodes a [[given]] symbol [[according]] to a [[given]]
tree.  [[You]] should [[design]] [[encode-symbol]] so that it signals an
[[error]] if the symbol is not in the tree at all.  [[Test]] [[your]] procedure by
encoding the result [[you]] obtained in exercise 2.67 with
the sample tree [[and]] seeing whether it is the same as the original
sample message.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p44 -->

## 2.3.4 · Exercise 2.69

> [!summary] Takeaway
> Exercise 2.69.

**Key:** Exercise 2.69. The following procedure takes as its argument a list of symbol-frequency pairs (where no symbol appears in more than one pair) and generates a Huffman encoding tree according to the Huffman algorithm.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.69.
- The following procedure takes as its argument a list of symbol-frequency pairs (where no symbol appears in more than one pair) and generates a Huffman encoding tree according to the Huffman algorithm.

</details>

<details><summary>Full source</summary>

Exercise 2.69. The following procedure takes as [[its]] [[argument]] a [[list]] of
[[symbol-frequency]] [[pairs]] (where no symbol appears in more than [[one]] pair)
[[and]] generates a [[Huffman]] encoding tree [[according]] to the [[Huffman]]
[[algorithm]].

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p45 -->

## 2.3.4 · define (generate-huffman-tree pairs

> [!summary] Takeaway
> (define (generate-huffman-tree pairs) (successive-merge (make-leaf-set pairs)))

**Key:** (define (generate-huffman-tree pairs) (successive-merge (make-leaf-set pairs))) The source illustrates define (generate-huffman-tree pairs.

<details><summary>Brief (verbatim)</summary>

- (define (generate-huffman-tree pairs) (successive-merge (make-leaf-set pairs)))

</details>

<details><summary>Full source</summary>

(define ([[generate-huffman-tree]] [[pairs]])

  (successive-merge ([[make-leaf-set]] [[pairs]])))

</details>

```scheme
(define (generate-huffman-tree pairs)

  (successive-merge (make-leaf-set pairs)))
```

<!-- uri: book://sicp/ch2/sec2.3.4/p46 -->

## 2.3.4 · Make-leaf-set is the

> [!summary] Takeaway
> Make-leaf-set is the procedure given above that transforms the list of pairs into an ordered set of leaves.

**Key:** Make-leaf-set is the procedure given above that transforms the list of pairs into an ordered set of leaves. Successive-merge is the procedure you must write, using make-code-tree to successively merge the smallest-weight elements of the set until there is only one element left, which is the desired Huffman tree.

<details><summary>Brief (verbatim)</summary>

- Make-leaf-set is the procedure given above that transforms the list of pairs into an ordered set of leaves.
- Successive-merge is the procedure you must write, using make-code-tree to successively merge the smallest-weight elements of the set until there is only one element left, which is the desired Huffman tree.

</details>

<details><summary>Full source</summary>

[[Make-leaf-set]] is the procedure [[given]] above that transforms the
[[list]] of [[pairs]] into an [[ordered]] set of leaves. Successive-merge is the procedure [[you]] must [[write]], [[using]] [[make-code-tree]] to
successively merge the smallest-weight [[elements]] of the set until there
is only [[one]] element left, which is the desired [[Huffman]] tree.  (This
procedure is slightly tricky, [[but]] not really complicated.  If [[you]] [[find]]
yourself designing a complex procedure, then [[you]] [[are]] [[almost]] certainly
doing something wrong.  [[You]] can take significant advantage of the fact
that we [[are]] [[using]] an [[ordered]] set representation.)

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p47 -->

## 2.3.4 · Exercise 2.70

> [!summary] Takeaway
> Exercise 2.70.

**Key:** Exercise 2.70. The following eight-symbol alphabet with associated relative frequencies was designed to efficiently encode the lyrics of 1950s rock songs.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.70.
- The following eight-symbol alphabet with associated relative frequencies was designed to efficiently encode the lyrics of 1950s rock songs.

</details>

<details><summary>Full source</summary>

Exercise 2.70. The following [[eight-symbol]] alphabet with associated relative
frequencies was designed to efficiently encode the lyrics of 1950s
rock songs.  ([[Note]] that the “symbols” of an “alphabet” need not be
individual letters.)

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p48 -->

## 2.3.4 · Get a job

> [!summary] Takeaway
> Get a job

**Key:** Get a job The source illustrates get a job.

<details><summary>Brief (verbatim)</summary>

- Get a job

</details>

<details><summary>Full source</summary>

[[Get]] a job

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p49 -->

## 2.3.4 · Sha na na

> [!summary] Takeaway
> Sha na na na na na na na na

**Key:** Sha na na na na na na na na The source illustrates sha na na.

<details><summary>Brief (verbatim)</summary>

- Sha na na na na na na na na

</details>

<details><summary>Full source</summary>

Sha na na na na na na na na

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p50 -->

## 2.3.4 · Get a job

> [!summary] Takeaway
> Get a job

**Key:** Get a job The source illustrates get a job.

<details><summary>Brief (verbatim)</summary>

- Get a job

</details>

<details><summary>Full source</summary>

[[Get]] a job

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p51 -->

## 2.3.4 · Sha na na

> [!summary] Takeaway
> Sha na na na na na na na na

**Key:** Sha na na na na na na na na The source illustrates sha na na.

<details><summary>Brief (verbatim)</summary>

- Sha na na na na na na na na

</details>

<details><summary>Full source</summary>

Sha na na na na na na na na

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p52 -->

## 2.3.4 · Wah yip yip

> [!summary] Takeaway
> Wah yip yip yip yip yip yip yip yip yip

**Key:** Wah yip yip yip yip yip yip yip yip yip The source illustrates wah yip yip.

<details><summary>Brief (verbatim)</summary>

- Wah yip yip yip yip yip yip yip yip yip

</details>

<details><summary>Full source</summary>

Wah yip yip yip yip yip yip yip yip yip

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p53 -->

## 2.3.4 · Sha boom

> [!summary] Takeaway
> Sha boom

**Key:** Sha boom The source illustrates sha boom.

<details><summary>Brief (verbatim)</summary>

- Sha boom

</details>

<details><summary>Full source</summary>

Sha boom

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p54 -->

## 2.3.4 · How many bits

> [!summary] Takeaway
> How many bits are required for the encoding?

**Key:** How many bits are required for the encoding? What is the smallest number of bits that would be needed to encode this song if we used a fixed-length code for the eight-symbol alphabet?

<details><summary>Brief (verbatim)</summary>

- How many bits are required for the encoding?
- What is the smallest number of bits that would be needed to encode this song if we used a fixed-length code for the eight-symbol alphabet?

</details>

<details><summary>Full source</summary>

[[How]] many bits [[are]] required for the encoding?  What is the smallest
number of bits that would be needed to encode this song if we
used a [[fixed-length]] code for the [[eight-symbol]] alphabet?

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p55 -->

## 2.3.4 · Exercise 2.71

> [!summary] Takeaway
> Exercise 2.71.

**Key:** Exercise 2.71. Suppose we have a Huffman tree for an alphabet of n symbols, and that the relative frequencies of the symbols are 1, 2, 4, ... , 2 n -1 .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.71.
- Suppose we have a Huffman tree for an alphabet of n symbols, and that the relative frequencies of the symbols are 1, 2, 4, ... , 2 n -1 .

</details>

<details><summary>Full source</summary>

Exercise 2.71. [[Suppose]] we have a [[Huffman]] tree for an alphabet of n symbols, [[and]]
that the relative frequencies of the symbols [[are]] 1, 2, 4, ... ,
2 n -1 .  [[Sketch]] the tree for n =5; for n =10.  In such a tree
(for general n ) [[how]] may bits [[are]] required to encode the most
frequent symbol?  the least frequent symbol?

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p56 -->

## 2.3.4 · Exercise 2.72

> [!summary] Takeaway
> Exercise 2.72.

**Key:** Exercise 2.72. Consider the encoding procedure that you designed in exercise 2.68 .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.72.
- Consider the encoding procedure that you designed in exercise 2.68 .

</details>

<details><summary>Full source</summary>

Exercise 2.72. Consider the encoding procedure that [[you]] designed in
exercise 2.68 .  What is the order of growth in the
number of steps needed to encode a symbol?  Be sure to include the
number of steps needed to search the symbol [[list]] at each node
encountered.  To answer this question in general is difficult.
Consider the special case where the relative frequencies of the n symbols [[are]] as described in exercise 2.71 , [[and]] [[give]]
the order of growth (as a function of n ) of the number of steps
needed to encode the most frequent [[and]] least frequent symbols in the
alphabet.

</details>

<!-- uri: book://sicp/ch2/sec2.3.4/p57 -->

## 2.3.4 · 32 Allowing quotation

> [!summary] Takeaway
> 32 Allowing quotation in a language wreaks havoc with the ability to reason about the language in simple terms, because it destroys the notion that equals can be substituted for equals.

**Key:** 32 Allowing quotation in a language wreaks havoc with the ability to reason about the language in simple terms, because it destroys the notion that equals can be substituted for equals. For example, three is one plus two, but the word “three” is not the phrase “one plus two.” Quotation is powerful because it gives us a way to build expressions that manipulate other expressions (as we will see when we write an interpreter in chapter 4).

<details><summary>Brief (verbatim)</summary>

- 32 Allowing quotation in a language wreaks havoc with the ability to reason about the language in simple terms, because it destroys the notion that equals can be substituted for equals.
- For example, three is one plus two, but the word “three” is not the phrase “one plus two.” Quotation is powerful because it gives us a way to build expressions that manipulate other expressions (as we will see when we write an interpreter in chapter 4).

</details>

<details><summary>Full source</summary>

32 Allowing quotation in a language wreaks havoc
with the ability to reason about the language in simple [[terms]], because
it destroys the notion that equals can be substituted for equals.  For
example, three is [[one]] plus [[two]], [[but]] the word “three” is not the
phrase “[[one]] plus [[two]].”  Quotation is powerful because it gives us a way
to [[build]] expressions that manipulate other expressions (as we will [[see]]
when we [[write]] an interpreter in chapter 4). [[But]] allowing statements in
a language that talk about other statements in that language makes it
very difficult to maintain [[any]] coherent principle of what “equals can
be substituted for equals” should mean.  For example, if we know that the evening star is the morning star, then from the statement “the
evening star is Venus” we can deduce “the morning star is Venus.”
However, [[given]] that “[[John]] knows that the evening star is Venus” we
cannot infer that “[[John]] knows that the morning star is Venus.” 33 The single quote is different from the double quote we have
been [[using]] to enclose character strings to be printed.  [[Whereas]] the
single quote can be used to denote lists or symbols, the double quote
is used only with character strings.  In this [[book]], the only [[use]] for
character strings is as items to be printed. 34 Strictly, [[our]]
[[use]] of the quotation mark violates the general [[rule]] that all [[compound]]
expressions in [[our]] language should be delimited by parentheses
[[and]] look [[like]] lists.  We can recover this consistency by introducing a special form quote , which serves the same purpose as the quotation mark.  Thus, we
would [[type]] (quote a) [[instead]] of 'a , [[and]] we would [[type]] (quote (a b c)) [[instead]] of '(a b c) .  This is precisely [[how]] the
interpreter works.  The quotation mark is [[just]] a single-character
abbreviation for wrapping the [[next]] [[complete]] expression with quote to form (quote < expression >) .  This is important
because it maintains the principle that [[any]] expression seen by the
interpreter can be manipulated as a [[data]] object.  For instance, we
could construct the expression (car '(a b c)) , which is the same as (car (quote (a b c))) ,
by evaluating ([[list]] 'car ([[list]] 'quote '(a b c))) . 35 We can consider [[two]] symbols to be “the same” if [[they]]
consist of the same characters in the same order.  Such a definition
skirts a deep issue that we [[are]] not [[yet]] ready to [[address]]: the meaning
of “sameness” in a programming language.  We will return to this in
chapter 3 ([[section]] 3.1.3 ). 36 In practice, programmers
[[use]] equal? to [[compare]] lists that contain [[numbers]] as well as
symbols.  [[Numbers]] [[are]] not considered to be symbols.  The question of whether [[two]] numerically equal [[numbers]] (as tested by = ) [[are]] also eq? is highly implementation-dependent.  A [[better]] definition
of equal? (such as the [[one]] that comes as a primitive in [[Scheme]])
would also stipulate that if a [[and]] b [[are]]
[[both]] [[numbers]], then a [[and]] b [[are]] equal? if [[they]] [[are]]
numerically equal. 37 If
we want to be more formal, we can specify “consistent with the
interpretations [[given]] above” to mean that the operations satisfy a
collection of [[rules]] such as these: For [[any]] set S [[and]] [[any]] object x , ([[element-of-set]]? x ([[adjoin-set]] x S)) is true (informally: “[[Adjoining]] an object to a
set produces a set that contains the object”). For [[any]] sets S [[and]] T [[and]] [[any]] object x , ([[element-of-set]]? x ([[union-set]] S T)) is equal to (or ([[element-of-set]]? x S) ([[element-of-set]]? x T)) (informally: “The [[elements]] of (union S T) [[are]] the [[elements]] that
[[are]] in S or in T ”). For [[any]] object x , ([[element-of-set]]? x '()) is false (informally: “No object is an element of the [[empty]] set”). 38 Halving the size of the problem at each step is the
distinguishing characteristic of logarithmic growth, as we saw with
the fast-exponentiation [[algorithm]] of [[section]] 1.2.4 [[and]] the [[half-interval]] search method of
[[section]] 1.3.3 . 39 We [[are]]
[[representing]] sets in [[terms]] of trees, [[and]] trees in [[terms]] of lists – in
effect, a [[data]] abstraction built upon a [[data]] abstraction.  We can
regard the [[procedures]] entry , [[left-branch]] , [[right-branch]] , [[and]] [[make-tree]] as a way of isolating the
abstraction of a “binary tree” from the particular way we might wish
to represent such a tree in [[terms]] of [[list]] structure. 40 Examples of such structures include B-trees [[and]] red-black trees .  There is a large literature on
[[data]] structures devoted to this problem.  [[See]] Cormen, Leiserson, [[and]] Rivest 1990. 41 [[Exercises]] 2.63 - 2.65 [[are]] due to [[Paul]] Hilfinger. 42 [[See]] [[Hamming]] 1980 for a discussion of the mathematical properties of [[Huffman]] codes.

</details>

<!-- uri: book://sicp/ch2/sec2.4/p1 -->

## 2.4 · We have introduced

> [!summary] Takeaway
> We have introduced data abstraction, a methodology for structuring systems in such a way that much of a program can be specified independent of the choices involved in implementing the data objects that the program manipulates.

**Key:** We have introduced data abstraction, a methodology for structuring systems in such a way that much of a program can be specified independent of the choices involved in implementing the data objects that the program manipulates. For example, we saw in section 2.1.1 how to separate the task of designing a program that uses rational numbers from the task of implementing rational numbers in terms of the computer language's primitive mechanisms for constructing compound data.

<details><summary>Brief (verbatim)</summary>

- We have introduced data abstraction, a methodology for structuring systems in such a way that much of a program can be specified independent of the choices involved in implementing the data objects that the program manipulates.
- For example, we saw in section 2.1.1 how to separate the task of designing a program that uses rational numbers from the task of implementing rational numbers in terms of the computer language's primitive mechanisms for constructing compound data.

</details>

<details><summary>Full source</summary>

We have introduced [[data]] abstraction, a methodology for structuring
systems in such a way that much of a program can be specified
independent of the choices involved in [[implementing]] the [[data]] [[objects]]
that the program manipulates.  For example, we saw in
[[section]] 2.1.1 [[how]] to separate the task of designing a
program that uses rational [[numbers]] from the task of [[implementing]]
rational [[numbers]] in [[terms]] of the [[computer]] language's primitive
[[mechanisms]] for [[constructing]] [[compound]] [[data]].  The key idea was to erect
an abstraction barrier – in this case, the selectors [[and]] constructors
for rational [[numbers]] ( [[make-rat]] , numer , denom ) – that
isolates the way rational [[numbers]] [[are]] used from [[their]] underlying
representation in [[terms]] of [[list]] structure.  A similar abstraction
barrier isolates the details of the [[procedures]] that perform rational
arithmetic ( [[add-rat]] , [[sub-rat]] , mul-rat , [[and]] [[div-rat]] ) from the “[[higher-level]]” [[procedures]] that [[use]] rational
[[numbers]].  The resulting program has the structure shown in
[[figure]] 2.1 .

</details>

<!-- uri: book://sicp/ch2/sec2.4/p2 -->

## 2.4 · These data-abstraction barriers

> [!summary] Takeaway
> These data-abstraction barriers are powerful tools for controlling complexity.

**Key:** These data-abstraction barriers are powerful tools for controlling complexity. By isolating the underlying representations of data objects, we can divide the task of designing a large program into smaller tasks that can be performed separately.

<details><summary>Brief (verbatim)</summary>

- These data-abstraction barriers are powerful tools for controlling complexity.
- By isolating the underlying representations of data objects, we can divide the task of designing a large program into smaller tasks that can be performed separately.

</details>

<details><summary>Full source</summary>

These [[data-abstraction]] barriers [[are]] powerful tools for controlling
complexity.  By isolating the underlying representations of [[data]]
[[objects]], we can divide the task of designing a large program into
smaller tasks that can be performed separately.  [[But]] this kind of [[data]]
abstraction is not [[yet]] powerful enough, because it may not always [[make]]
sense to speak of “the underlying representation” for a [[data]] object.

</details>

<!-- uri: book://sicp/ch2/sec2.4/p3 -->

## 2.4 · For one thing

> [!summary] Takeaway
> For one thing, there might be more than one useful representation for a data object, and we might like to design systems that can deal with multiple representations.

**Key:** For one thing, there might be more than one useful representation for a data object, and we might like to design systems that can deal with multiple representations. To take a simple example, complex numbers may be represented in two almost equivalent ways: in rectangular form (real and imaginary parts) and in polar form (magnitude and angle).

<details><summary>Brief (verbatim)</summary>

- For one thing, there might be more than one useful representation for a data object, and we might like to design systems that can deal with multiple representations.
- To take a simple example, complex numbers may be represented in two almost equivalent ways: in rectangular form (real and imaginary parts) and in polar form (magnitude and angle).

</details>

<details><summary>Full source</summary>

For [[one]] thing, there might be more than [[one]] useful representation for
a [[data]] object, [[and]] we might [[like]] to [[design]] systems that can deal with
multiple representations.  To take a simple example, complex [[numbers]]
may be represented in [[two]] [[almost]] equivalent ways: in rectangular form
(real [[and]] imaginary parts) [[and]] in polar form (magnitude [[and]] [[angle]]).
[[Sometimes]] rectangular form is more appropriate [[and]] [[sometimes]] polar
form is more appropriate.  [[Indeed]], it is perfectly plausible to
[[imagine]] a system in which complex [[numbers]] [[are]] represented in [[both]]
ways, [[and]] in which the [[procedures]] for manipulating complex [[numbers]] work
with [[either]] representation.

</details>

<!-- uri: book://sicp/ch2/sec2.4/p4 -->

## 2.4 · More importantly, programming

> [!summary] Takeaway
> More importantly, programming systems are often designed by many people working over extended periods of time, subject to requirements that change over time.

**Key:** More importantly, programming systems are often designed by many people working over extended periods of time, subject to requirements that change over time. In such an environment, it is simply not possible for everyone to agree in advance on choices of data representation.

<details><summary>Brief (verbatim)</summary>

- More importantly, programming systems are often designed by many people working over extended periods of time, subject to requirements that change over time.
- In such an environment, it is simply not possible for everyone to agree in advance on choices of data representation.

</details>

<details><summary>Full source</summary>

More importantly, programming systems [[are]] [[often]] designed by many
[[people]] working over extended periods of time, subject to requirements
that [[change]] over time.  In such an environment, it is simply not
possible for everyone to agree in advance on choices of [[data]]
representation.  So in [[addition]] to the [[data-abstraction]] barriers that
isolate representation from [[use]], we need abstraction barriers that
isolate different [[design]] choices from each other [[and]] permit different
choices to coexist in a single program.  [[Furthermore]], [[since]] large
[[programs]] [[are]] [[often]] created by [[combining]] pre-existing modules that were
designed in isolation, we need conventions that permit programmers to
incorporate modules into larger systems additively , that is,
without [[having]] to [[redesign]] or reimplement these modules.

</details>

<!-- uri: book://sicp/ch2/sec2.4/p5 -->

## 2.4 · In this section

> [!summary] Takeaway
> In this section, we will learn how to cope with data that may be represented in different ways by different parts of a program.

**Key:** In this section, we will learn how to cope with data that may be represented in different ways by different parts of a program. This requires constructing generic procedures – procedures that can operate on data that may be represented in more than one way.

<details><summary>Brief (verbatim)</summary>

- In this section, we will learn how to cope with data that may be represented in different ways by different parts of a program.
- This requires constructing generic procedures – procedures that can operate on data that may be represented in more than one way.

</details>

<details><summary>Full source</summary>

In this [[section]], we will learn [[how]] to cope with [[data]] that may be
represented in different ways by different parts of a program.  This
requires [[constructing]] generic [[procedures]] – [[procedures]] that can
operate on [[data]] that may be represented in more than [[one]] way.  [[Our]]
main technique for [[building]] generic [[procedures]] will be to work in [[terms]]
of [[data]] [[objects]] that have [[type]] tags , that is, [[data]] [[objects]]
that include [[explicit]] information about [[how]] [[they]] [[are]] to be processed.
We will also discuss [[data-directed]] programming, a powerful [[and]]
convenient implementation strategy for additively assembling systems
with generic operations.

</details>

<!-- uri: book://sicp/ch2/sec2.4/p6 -->

## 2.4 · We begin with

> [!summary] Takeaway
> We begin with the simple complex-number example.

**Key:** We begin with the simple complex-number example. We will see how type tags and data-directed style enable us to design separate rectangular and polar representations for complex numbers while maintaining the notion of an abstract “complex-number” data object.

<details><summary>Brief (verbatim)</summary>

- We begin with the simple complex-number example.
- We will see how type tags and data-directed style enable us to design separate rectangular and polar representations for complex numbers while maintaining the notion of an abstract “complex-number” data object.

</details>

<details><summary>Full source</summary>

We [[begin]] with the simple [[complex-number]] example. We will [[see]] [[how]]
[[type]] tags [[and]] [[data-directed]] style enable us to [[design]] separate
rectangular [[and]] polar representations for complex [[numbers]] while
[[maintaining]] the notion of an [[abstract]] “[[complex-number]]” [[data]] object. We will accomplish this by [[defining]] arithmetic [[procedures]] for complex
[[numbers]] ( [[add-complex]] , sub-complex , mul-complex , [[and]] [[div-complex]] ) in [[terms]] of generic selectors that access parts of
a complex number independent of [[how]] the number is represented.  The
resulting [[complex-number]] system, as shown in
[[figure]] 2.19 , contains [[two]] different kinds of abstraction barriers.  The “horizontal” abstraction barriers play
the same role as the ones in
[[figure]] 2.1 .  [[They]] isolate “[[higher-level]]”
operations from “lower-level” representations.  In [[addition]], there
is a “vertical” barrier that gives us the ability to separately
[[design]] [[and]] [[install]] alternative representations.

</details>

<!-- uri: book://sicp/ch2/sec2.4/p7 -->

## 2.4 · In section 2

> [!summary] Takeaway
> In section 2.5 we will show how to use type tags and data-directed style to develop a generic arithmetic package.

**Key:** In section 2.5 we will show how to use type tags and data-directed style to develop a generic arithmetic package. This provides procedures ( add , mul , and so on) that can be used to manipulate all sorts of “numbers” and can be easily extended when a new kind of number is needed.

<details><summary>Brief (verbatim)</summary>

- In section 2.5 we will show how to use type tags and data-directed style to develop a generic arithmetic package.
- This provides procedures ( add , mul , and so on) that can be used to manipulate all sorts of “numbers” and can be easily extended when a new kind of number is needed.

</details>

<details><summary>Full source</summary>

In [[section]] 2.5 we will [[show]] [[how]] to [[use]]
[[type]] tags [[and]] [[data-directed]] style to [[develop]] a generic arithmetic
package.  This provides [[procedures]] ( [[add]] , mul , [[and]] so on)
that can be used to manipulate all sorts of “[[numbers]]” [[and]] can be
easily extended when a new kind of number is needed.
In [[section]] 2.5.3 , we'll [[show]] [[how]] to [[use]] generic
arithmetic in a system that performs symbolic algebra.

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p1 -->

## 2.4.1 · We will develop

> [!summary] Takeaway
> We will develop a system that performs arithmetic operations on complex numbers as a simple but unrealistic example of a program that uses generic operations.

**Key:** We will develop a system that performs arithmetic operations on complex numbers as a simple but unrealistic example of a program that uses generic operations. We begin by discussing two plausible representations for complex numbers as ordered pairs: rectangular form (real part and imaginary part) and polar form (magnitude and angle).

<details><summary>Brief (verbatim)</summary>

- We will develop a system that performs arithmetic operations on complex numbers as a simple but unrealistic example of a program that uses generic operations.
- We begin by discussing two plausible representations for complex numbers as ordered pairs: rectangular form (real part and imaginary part) and polar form (magnitude and angle).

</details>

<details><summary>Full source</summary>

We will [[develop]] a system that performs arithmetic operations on
complex [[numbers]] as a simple [[but]] unrealistic example of a program that
uses generic operations.  We [[begin]] by discussing [[two]] plausible
representations for complex [[numbers]] as [[ordered]] [[pairs]]: rectangular form
(real [[part]] [[and]] imaginary [[part]]) [[and]] polar form (magnitude [[and]]
[[angle]]). 43 [[Section]] 2.4.2 will [[show]] [[how]] [[both]] representations can be made to coexist in a single
system through the [[use]] of [[type]] tags [[and]] generic operations.

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p2 -->

## 2.4.1 · Like rational numbers

> [!summary] Takeaway
> Like rational numbers, complex numbers are naturally represented as ordered pairs.

**Key:** Like rational numbers, complex numbers are naturally represented as ordered pairs. The set of complex numbers can be thought of as a two-dimensional space with two orthogonal axes, the “real” axis and the “imaginary” axis.

<details><summary>Brief (verbatim)</summary>

- Like rational numbers, complex numbers are naturally represented as ordered pairs.
- The set of complex numbers can be thought of as a two-dimensional space with two orthogonal axes, the “real” axis and the “imaginary” axis.

</details>

<details><summary>Full source</summary>

[[Like]] rational [[numbers]], complex [[numbers]] [[are]] naturally represented as
[[ordered]] [[pairs]].  The set of complex [[numbers]] can be thought of as a
[[two-dimensional]] space with [[two]] orthogonal axes, the “real” axis [[and]]
the “imaginary” axis. ([[See]] [[figure]] 2.20 .)  From
this point of view, the complex number z = x + i y (where i 2 =  - 1)
can be thought of as the point in the plane whose real coordinate is x [[and]] whose
imaginary coordinate is y .  [[Addition]] of complex [[numbers]] reduces in
this representation to [[addition]] of coordinates:

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p3 -->

## 2.4.1 · Real-part( z 1

> [!summary] Takeaway
> Real-part( z 1 + z 2 ) = Real-part( z 1 ) + Real-part( z 2 )

**Key:** Real-part( z 1 + z 2 ) = Real-part( z 1 ) + Real-part( z 2 ) The source illustrates real-part( z 1.

<details><summary>Brief (verbatim)</summary>

- Real-part( z 1 + z 2 ) = Real-part( z 1 ) + Real-part( z 2 )

</details>

<details><summary>Full source</summary>

[[Real-part]]( z 1 + z 2 ) = [[Real-part]]( z 1 ) + [[Real-part]]( z 2 )

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p4 -->

## 2.4.1 · Imaginary-part( z 1

> [!summary] Takeaway
> Imaginary-part( z 1 + z 2 ) = Imaginary-part( z 1 ) + Imaginary-part( z 2 )

**Key:** Imaginary-part( z 1 + z 2 ) = Imaginary-part( z 1 ) + Imaginary-part( z 2 ) The source illustrates imaginary-part( z 1.

<details><summary>Brief (verbatim)</summary>

- Imaginary-part( z 1 + z 2 ) = Imaginary-part( z 1 ) + Imaginary-part( z 2 )

</details>

<details><summary>Full source</summary>

Imaginary-[[part]]( z 1 + z 2 ) = Imaginary-[[part]]( z 1 ) + Imaginary-[[part]]( z 2 )

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p5 -->

## 2.4.1 · When multiplying complex

> [!summary] Takeaway
> When multiplying complex numbers, it is more natural to think in terms of representing a complex number in polar form, as a magnitude and an angle ( r and A in figure 2.20 ).

**Key:** When multiplying complex numbers, it is more natural to think in terms of representing a complex number in polar form, as a magnitude and an angle ( r and A in figure 2.20 ). The product of two complex numbers is the vector obtained by stretching one complex number by the length of the other and then rotating it through the angle of the other:

<details><summary>Brief (verbatim)</summary>

- When multiplying complex numbers, it is more natural to think in terms of representing a complex number in polar form, as a magnitude and an angle ( r and A in figure 2.20 ).
- The product of two complex numbers is the vector obtained by stretching one complex number by the length of the other and then rotating it through the angle of the other:

</details>

<details><summary>Full source</summary>

When [[multiplying]] complex [[numbers]], it is more natural to [[think]] in [[terms]]
of [[representing]] a complex number in polar form, as a magnitude [[and]] an
[[angle]] ( r [[and]] A in [[figure]] 2.20 ).
The product of [[two]] complex [[numbers]] is the vector obtained by
stretching [[one]] complex number by the length of the other [[and]] then
rotating it through the [[angle]] of the other:

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p6 -->

## 2.4.1 · Magnitude( z 1

> [!summary] Takeaway
> Magnitude( z 1 · z 2 ) = Magnitude( z 1 ) · Magnitude( z 2 )

**Key:** Magnitude( z 1 · z 2 ) = Magnitude( z 1 ) · Magnitude( z 2 ) The source illustrates magnitude( z 1.

<details><summary>Brief (verbatim)</summary>

- Magnitude( z 1 · z 2 ) = Magnitude( z 1 ) · Magnitude( z 2 )

</details>

<details><summary>Full source</summary>

Magnitude( z 1 · z 2 ) = Magnitude( z 1 ) · Magnitude( z 2 )

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p7 -->

## 2.4.1 · Angle( z 1

> [!summary] Takeaway
> Angle( z 1 · z 2 ) = Angle( z 1 ) + Angle( z 2 )

**Key:** Angle( z 1 · z 2 ) = Angle( z 1 ) + Angle( z 2 ) The source illustrates angle( z 1.

<details><summary>Brief (verbatim)</summary>

- Angle( z 1 · z 2 ) = Angle( z 1 ) + Angle( z 2 )

</details>

<details><summary>Full source</summary>

[[Angle]]( z 1 · z 2 ) = [[Angle]]( z 1 ) + [[Angle]]( z 2 )

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p8 -->

## 2.4.1 · Thus, there are

> [!summary] Takeaway
> Thus, there are two different representations for complex numbers, which are appropriate for different operations.

**Key:** Thus, there are two different representations for complex numbers, which are appropriate for different operations. Yet, from the viewpoint of someone writing a program that uses complex numbers, the principle of data abstraction suggests that all the operations for manipulating complex numbers should be available regardless of which representation is used by the computer.

<details><summary>Brief (verbatim)</summary>

- Thus, there are two different representations for complex numbers, which are appropriate for different operations.
- Yet, from the viewpoint of someone writing a program that uses complex numbers, the principle of data abstraction suggests that all the operations for manipulating complex numbers should be available regardless of which representation is used by the computer.

</details>

<details><summary>Full source</summary>

Thus, there [[are]] [[two]] different representations for complex [[numbers]],
which [[are]] appropriate for different operations.  [[Yet]], from the
viewpoint of someone writing a program that uses complex [[numbers]], the
principle of [[data]] abstraction suggests that all the operations for
manipulating complex [[numbers]] should be available regardless of which
representation is used by the [[computer]].  For example, it is [[often]]
useful to be able to [[find]] the magnitude of a complex number that is
specified by rectangular coordinates.  [[Similarly]], it is [[often]] useful
to be able to [[determine]] the real [[part]] of a complex number that is
specified by polar coordinates.

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p9 -->

## 2.4.1 · To design such

> [!summary] Takeaway
> To design such a system, we can follow the same data-abstraction strategy we followed in designing the rational-number package in section 2.1.1 .

**Key:** To design such a system, we can follow the same data-abstraction strategy we followed in designing the rational-number package in section 2.1.1 . Assume that the operations on complex numbers are implemented in terms of four selectors: real-part , imag-part , magnitude , and angle .

<details><summary>Brief (verbatim)</summary>

- To design such a system, we can follow the same data-abstraction strategy we followed in designing the rational-number package in section 2.1.1 .
- Assume that the operations on complex numbers are implemented in terms of four selectors: real-part , imag-part , magnitude , and angle .

</details>

<details><summary>Full source</summary>

To [[design]] such a system, we can follow the same [[data-abstraction]]
strategy we followed in designing the [[rational-number]] package in
[[section]] 2.1.1 .  Assume that the operations on complex [[numbers]] [[are]]
implemented in [[terms]] of four selectors: [[real-part]] , [[imag-part]] , magnitude , [[and]] [[angle]] .  Also assume that
we have [[two]] [[procedures]] for [[constructing]] complex [[numbers]]: [[make-from-real-imag]] returns a complex number with specified real [[and]]
imaginary parts, [[and]] [[make-from-mag-ang]] returns a complex number with
specified magnitude [[and]] [[angle]].  These [[procedures]] have the property that,
for [[any]] complex number z , [[both]]

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p10 -->

## 2.4.1 · make-from-real-imag (real-part z

> [!summary] Takeaway
> (make-from-real-imag (real-part z) (imag-part z))

**Key:** (make-from-real-imag (real-part z) (imag-part z)) The source illustrates make-from-real-imag (real-part z.

<details><summary>Brief (verbatim)</summary>

- (make-from-real-imag (real-part z) (imag-part z))

</details>

<details><summary>Full source</summary>

([[make-from-real-imag]] ([[real-part]] z) ([[imag-part]] z))

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p11 -->

## 2.4.1 · and

> [!summary] Takeaway
> and

**Key:** and The source illustrates and.

<details><summary>Brief (verbatim)</summary>

- and

</details>

<details><summary>Full source</summary>

[[and]]

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p12 -->

## 2.4.1 · make-from-mag-ang (magnitude z

> [!summary] Takeaway
> (make-from-mag-ang (magnitude z) (angle z))

**Key:** (make-from-mag-ang (magnitude z) (angle z)) The source illustrates make-from-mag-ang (magnitude z.

<details><summary>Brief (verbatim)</summary>

- (make-from-mag-ang (magnitude z) (angle z))

</details>

<details><summary>Full source</summary>

([[make-from-mag-ang]] (magnitude z) ([[angle]] z))

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p13 -->

## 2.4.1 · produce complex numbers

> [!summary] Takeaway
> produce complex numbers that are equal to z .

**Key:** produce complex numbers that are equal to z . The source illustrates produce complex numbers.

<details><summary>Brief (verbatim)</summary>

- produce complex numbers that are equal to z .

</details>

<details><summary>Full source</summary>

[[produce]] complex [[numbers]] that [[are]] equal to z .

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p14 -->

## 2.4.1 · Using these constructors

> [!summary] Takeaway
> Using these constructors and selectors, we can implement arithmetic on complex numbers using the “abstract data” specified by the constructors and selectors, just as we did for rational numbers in section 2.1.1 .

**Key:** Using these constructors and selectors, we can implement arithmetic on complex numbers using the “abstract data” specified by the constructors and selectors, just as we did for rational numbers in section 2.1.1 . As shown in the formulas above, we can add and subtract complex numbers in terms of real and imaginary parts while multiplying and dividing complex numbers in terms of magnitudes and angles:

<details><summary>Brief (verbatim)</summary>

- Using these constructors and selectors, we can implement arithmetic on complex numbers using the “abstract data” specified by the constructors and selectors, just as we did for rational numbers in section 2.1.1 .
- As shown in the formulas above, we can add and subtract complex numbers in terms of real and imaginary parts while multiplying and dividing complex numbers in terms of magnitudes and angles:

</details>

<details><summary>Full source</summary>

[[Using]] these constructors [[and]] selectors, we can [[implement]]
arithmetic on complex [[numbers]] [[using]] the “[[abstract]] [[data]]” specified by
the constructors [[and]] selectors, [[just]] as we did for rational [[numbers]] in
[[section]] 2.1.1 .  As shown in the formulas above, we can [[add]] [[and]]
subtract complex [[numbers]] in [[terms]] of real [[and]] imaginary parts while
[[multiplying]] [[and]] dividing complex [[numbers]] in [[terms]] of magnitudes [[and]]
angles:

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p15 -->

## 2.4.1 · define (add-complex z1

> [!summary] Takeaway
> (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) (define (sub-complex z1 z2) (make-from-real-imag (- (real-part z1) (real-part z2)) (- (imag-part z1) (imag-part z2)))) (define (mul-complex z1 z2) (make-from-mag-ang (* (magnitude z1) (magnitude z2)) (+ (angle z1) (angle z2)))) (define (div-complex z1 z2) (make-from-mag-ang (/ (magnitude z1) (magnitude z2)) (- (angle z1) (angle z2))))

**Key:** (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) (define (sub-complex z1 z2) (make-from-real-imag (- (real-part z1) (real-part z2)) (- (imag-part z1) (imag-part z2)))) (define (mul-complex z1 z2) (make-from-mag-ang (* (magnitude z1) (magnitude z2)) (+ (angle z1) (angle z2)))) (define (div-complex z1 z2) (make-from-mag-ang (/ (magnitude z1) (magnitude z2)) (- (angle z1) (angle z2)))) The source illustrates define (add-complex z1.

<details><summary>Brief (verbatim)</summary>

- (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) (define (sub-complex z1 z2) (make-from-real-imag (- (real-part z1) (real-part z2)) (- (imag-part z1) (imag-part z2)))) (define (mul-complex z1 z2) (make-from-mag-ang (* (magnitude z1) (magnitude z2)) (+ (angle z1) (angle z2)))) (define (div-complex z1 z2) (make-from-mag-ang (/ (magnitude z1) (magnitude z2)) (- (angle z1) (angle z2))))

</details>

<details><summary>Full source</summary>

(define ([[add-complex]] z1 z2)

  ([[make-from-real-imag]] (+ ([[real-part]] z1) ([[real-part]] z2))

                       (+ ([[imag-part]] z1) ([[imag-part]] z2))))
(define (sub-complex z1 z2)

  ([[make-from-real-imag]] (- ([[real-part]] z1) ([[real-part]] z2))

                       (- ([[imag-part]] z1) ([[imag-part]] z2))))
(define (mul-complex z1 z2)

  ([[make-from-mag-ang]] (* (magnitude z1) (magnitude z2))

                     (+ ([[angle]] z1) ([[angle]] z2))))
(define ([[div-complex]] z1 z2)

  ([[make-from-mag-ang]] (/ (magnitude z1) (magnitude z2))

                     (- ([[angle]] z1) ([[angle]] z2))))

</details>

```scheme
(define (add-complex z1 z2)

  (make-from-real-imag (+ (real-part z1) (real-part z2))

                       (+ (imag-part z1) (imag-part z2))))
(define (sub-complex z1 z2)

  (make-from-real-imag (- (real-part z1) (real-part z2))

                       (- (imag-part z1) (imag-part z2))))
(define (mul-complex z1 z2)

  (make-from-mag-ang (* (magnitude z1) (magnitude z2))

                     (+ (angle z1) (angle z2))))
(define (div-complex z1 z2)

  (make-from-mag-ang (/ (magnitude z1) (magnitude z2))

                     (- (angle z1) (angle z2))))
```

<!-- uri: book://sicp/ch2/sec2.4.1/p16 -->

## 2.4.1 · To complete the

> [!summary] Takeaway
> To complete the complex-number package, we must choose a representation and we must implement the constructors and selectors in terms of primitive numbers and primitive list structure.

**Key:** To complete the complex-number package, we must choose a representation and we must implement the constructors and selectors in terms of primitive numbers and primitive list structure. There are two obvious ways to do this: We can represent a complex number in “rectangular form” as a pair (real part, imaginary part) or in “polar form” as a pair (magnitude, angle).

<details><summary>Brief (verbatim)</summary>

- To complete the complex-number package, we must choose a representation and we must implement the constructors and selectors in terms of primitive numbers and primitive list structure.
- There are two obvious ways to do this: We can represent a complex number in “rectangular form” as a pair (real part, imaginary part) or in “polar form” as a pair (magnitude, angle).

</details>

<details><summary>Full source</summary>

To [[complete]] the [[complex-number]] package, we must [[choose]] a
representation [[and]] we must [[implement]] the constructors [[and]] selectors in
[[terms]] of primitive [[numbers]] [[and]] primitive [[list]] structure.
There [[are]] [[two]] obvious ways to do this: We can represent a complex
number in “rectangular form” as a pair (real [[part]], imaginary [[part]])
or in “polar form” as a pair (magnitude, [[angle]]).  Which shall we
[[choose]]?

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p17 -->

## 2.4.1 · In order to

> [!summary] Takeaway
> In order to make the different choices concrete, imagine that there are two programmers, Ben Bitdiddle and Alyssa P.

**Key:** In order to make the different choices concrete, imagine that there are two programmers, Ben Bitdiddle and Alyssa P. Hacker, who are independently designing representations for the complex-number system.

<details><summary>Brief (verbatim)</summary>

- In order to make the different choices concrete, imagine that there are two programmers, Ben Bitdiddle and Alyssa P.
- Hacker, who are independently designing representations for the complex-number system.

</details>

<details><summary>Full source</summary>

In order to [[make]] the different choices concrete, [[imagine]] that there
[[are]] [[two]] programmers, [[Ben Bitdiddle]] [[and]] [[Alyssa]] P. [[Hacker]], who [[are]]
independently designing representations for the [[complex-number]] system. [[Ben]] chooses to represent complex [[numbers]] in rectangular form.  With
this choice, selecting the real [[and]] imaginary parts of a complex
number is straightforward, as is [[constructing]] a complex number with
[[given]] real [[and]] imaginary parts.  To [[find]] the magnitude [[and]] the [[angle]],
or to construct a complex number with a [[given]] magnitude [[and]] [[angle]], he
uses the trigonometric relations

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p18 -->

## 2.4.1 · which relate the

> [!summary] Takeaway
> which relate the real and imaginary parts ( x , y ) to the magnitude and the angle ( r , A ).

**Key:** which relate the real and imaginary parts ( x , y ) to the magnitude and the angle ( r , A ). 44 Ben's representation is therefore given by the following selectors and constructors:

<details><summary>Brief (verbatim)</summary>

- which relate the real and imaginary parts ( x , y ) to the magnitude and the angle ( r , A ).
- 44 Ben's representation is therefore given by the following selectors and constructors:

</details>

<details><summary>Full source</summary>

which relate the real [[and]] imaginary parts ( x , y ) to the magnitude
[[and]] the [[angle]] ( r , A ). 44 [[Ben]]'s representation is
[[therefore]] [[given]] by the following selectors [[and]] constructors:

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p19 -->

## 2.4.1 · define (real-part z

> [!summary] Takeaway
> (define (real-part z) (car z)) (define (imag-part z) (cdr z)) (define (magnitude z) (sqrt (+ (square (real-part z)) (square (imag-part z))))) (define (angle z) (atan (imag-part z) (real-part z))) (define (make-from-real-imag x y) (cons x y)) (define (make-from-mag-ang r a) (cons (* r (cos a)) (* r (sin a))))

**Key:** (define (real-part z) (car z)) (define (imag-part z) (cdr z)) (define (magnitude z) (sqrt (+ (square (real-part z)) (square (imag-part z))))) (define (angle z) (atan (imag-part z) (real-part z))) (define (make-from-real-imag x y) (cons x y)) (define (make-from-mag-ang r a) (cons (* r (cos a)) (* r (sin a)))) The source illustrates define (real-part z.

<details><summary>Brief (verbatim)</summary>

- (define (real-part z) (car z)) (define (imag-part z) (cdr z)) (define (magnitude z) (sqrt (+ (square (real-part z)) (square (imag-part z))))) (define (angle z) (atan (imag-part z) (real-part z))) (define (make-from-real-imag x y) (cons x y)) (define (make-from-mag-ang r a) (cons (* r (cos a)) (* r (sin a))))

</details>

<details><summary>Full source</summary>

(define ([[real-part]] z) (car z))
(define ([[imag-part]] z) (cdr z))
(define (magnitude z)

  ([[sqrt]] (+ (square ([[real-part]] z)) (square ([[imag-part]] z)))))
(define ([[angle]] z)

  (atan ([[imag-part]] z) ([[real-part]] z)))
(define ([[make-from-real-imag]] x y) ([[cons]] x y))
(define ([[make-from-mag-ang]] r a)

  ([[cons]] (* r (cos a)) (* r (sin a))))

</details>

```scheme
(define (real-part z) (car z))
(define (imag-part z) (cdr z))
(define (magnitude z)

  (sqrt (+ (square (real-part z)) (square (imag-part z)))))
(define (angle z)

  (atan (imag-part z) (real-part z)))
(define (make-from-real-imag x y) (cons x y))
(define (make-from-mag-ang r a)

  (cons (* r (cos a)) (* r (sin a))))
```

<!-- uri: book://sicp/ch2/sec2.4.1/p20 -->

## 2.4.1 · Alyssa, in contrast

> [!summary] Takeaway
> Alyssa, in contrast, chooses to represent complex numbers in polar form.

**Key:** Alyssa, in contrast, chooses to represent complex numbers in polar form. For her, selecting the magnitude and angle is straightforward, but she has to use the trigonometric relations to obtain the real and imaginary parts.

<details><summary>Brief (verbatim)</summary>

- Alyssa, in contrast, chooses to represent complex numbers in polar form.
- For her, selecting the magnitude and angle is straightforward, but she has to use the trigonometric relations to obtain the real and imaginary parts.

</details>

<details><summary>Full source</summary>

[[Alyssa]], in [[contrast]], chooses to represent complex [[numbers]] in polar
form.  For her, selecting the magnitude [[and]] [[angle]] is straightforward,
[[but]] she has to [[use]] the trigonometric relations to obtain the real [[and]]
imaginary parts.  [[Alyssa]]'s representation is:

</details>

<!-- uri: book://sicp/ch2/sec2.4.1/p21 -->

## 2.4.1 · define (real-part z

> [!summary] Takeaway
> (define (real-part z) (* (magnitude z) (cos (angle z)))) (define (imag-part z) (* (magnitude z) (sin (angle z)))) (define (magnitude z) (car z)) (define (angle z) (cdr z)) (define (make-from-real-imag x y) (cons (sqrt (+ (square x) (square y))) (atan y x))) (define (make-from-mag-ang r a) (cons r a))

**Key:** (define (real-part z) (* (magnitude z) (cos (angle z)))) (define (imag-part z) (* (magnitude z) (sin (angle z)))) (define (magnitude z) (car z)) (define (angle z) (cdr z)) (define (make-from-real-imag x y) (cons (sqrt (+ (square x) (square y))) (atan y x))) (define (make-from-mag-ang r a) (cons r a)) The source illustrates define (real-part z.

<details><summary>Brief (verbatim)</summary>

- (define (real-part z) (* (magnitude z) (cos (angle z)))) (define (imag-part z) (* (magnitude z) (sin (angle z)))) (define (magnitude z) (car z)) (define (angle z) (cdr z)) (define (make-from-real-imag x y) (cons (sqrt (+ (square x) (square y))) (atan y x))) (define (make-from-mag-ang r a) (cons r a))

</details>

<details><summary>Full source</summary>

(define ([[real-part]] z)

  (* (magnitude z) (cos ([[angle]] z))))
(define ([[imag-part]] z)

  (* (magnitude z) (sin ([[angle]] z))))
(define (magnitude z) (car z))
(define ([[angle]] z) (cdr z))
(define ([[make-from-real-imag]] x y)

  ([[cons]] ([[sqrt]] (+ (square x) (square y)))

        (atan y x)))
(define ([[make-from-mag-ang]] r a) ([[cons]] r a))

</details>

```scheme
(define (real-part z)

  (* (magnitude z) (cos (angle z))))
(define (imag-part z)

  (* (magnitude z) (sin (angle z))))
(define (magnitude z) (car z))
(define (angle z) (cdr z))
(define (make-from-real-imag x y)

  (cons (sqrt (+ (square x) (square y)))

        (atan y x)))
(define (make-from-mag-ang r a) (cons r a))
```

<!-- uri: book://sicp/ch2/sec2.4.1/p22 -->

## 2.4.1 · The discipline of

> [!summary] Takeaway
> The discipline of data abstraction ensures that the same implementation of add-complex , sub-complex , mul-complex , and div-complex will work with either Ben's representation or Alyssa's representation.

**Key:** The discipline of data abstraction ensures that the same implementation of add-complex , sub-complex , mul-complex , and div-complex will work with either Ben's representation or Alyssa's representation. The source illustrates the discipline of.

<details><summary>Brief (verbatim)</summary>

- The discipline of data abstraction ensures that the same implementation of add-complex , sub-complex , mul-complex , and div-complex will work with either Ben's representation or Alyssa's representation.

</details>

<details><summary>Full source</summary>

The discipline of [[data]] abstraction ensures that the same implementation of [[add-complex]] , sub-complex , mul-complex , [[and]] [[div-complex]] will work with [[either]] [[Ben]]'s representation or [[Alyssa]]'s
representation.

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p1 -->

## 2.4.2 · One way to

> [!summary] Takeaway
> One way to view data abstraction is as an application of the “principle of least commitment.” In implementing the complex-number system in section 2.4.1 , we can use either Ben's rectangular representation or Alyssa's polar representation.

**Key:** One way to view data abstraction is as an application of the “principle of least commitment.” In implementing the complex-number system in section 2.4.1 , we can use either Ben's rectangular representation or Alyssa's polar representation. The abstraction barrier formed by the selectors and constructors permits us to defer to the last possible moment the choice of a concrete representation for our data objects and thus retain maximum flexibility in our system design.

<details><summary>Brief (verbatim)</summary>

- One way to view data abstraction is as an application of the “principle of least commitment.” In implementing the complex-number system in section 2.4.1 , we can use either Ben's rectangular representation or Alyssa's polar representation.
- The abstraction barrier formed by the selectors and constructors permits us to defer to the last possible moment the choice of a concrete representation for our data objects and thus retain maximum flexibility in our system design.

</details>

<details><summary>Full source</summary>

[[One]] way to view [[data]] abstraction is as an [[application]] of the “principle of least commitment.”  In [[implementing]] the [[complex-number]]
system in [[section]] 2.4.1 , we can
[[use]] [[either]] [[Ben]]'s rectangular representation or [[Alyssa]]'s polar
representation.  The abstraction barrier formed by the selectors [[and]]
constructors permits us to defer to the last possible moment the
choice of a concrete representation for [[our]] [[data]] [[objects]] [[and]] thus
retain maximum flexibility in [[our]] system [[design]].

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p2 -->

## 2.4.2 · The principle of

> [!summary] Takeaway
> The principle of least commitment can be carried to even further extremes.

**Key:** The principle of least commitment can be carried to even further extremes. If we desire, we can maintain the ambiguity of representation even after we have designed the selectors and constructors, and elect to use both Ben's representation and Alyssa's representation.

<details><summary>Brief (verbatim)</summary>

- The principle of least commitment can be carried to even further extremes.
- If we desire, we can maintain the ambiguity of representation even after we have designed the selectors and constructors, and elect to use both Ben's representation and Alyssa's representation.

</details>

<details><summary>Full source</summary>

The principle of least commitment can be carried to [[even]] further
extremes.  If we desire, we can maintain the ambiguity of
representation [[even]] after we have designed the selectors [[and]]
constructors, [[and]] elect to [[use]] [[both]] [[Ben]]'s representation [[and]] [[Alyssa]]'s representation.  If [[both]] representations [[are]] included in a
single system, however, we will need some way to distinguish [[data]] in
polar form from [[data]] in rectangular form.  [[Otherwise]], if we were
asked, for instance, to [[find]] the magnitude of the pair (3,4),
we wouldn't know whether to answer 5 (interpreting the number in
rectangular form) or 3 (interpreting the number in polar form).  A
straightforward way to accomplish this distinction is to include a [[type]] tag – the symbol rectangular or polar – as
[[part]] of each complex number.  Then when we need to manipulate a
complex number we can [[use]] the tag to decide which selector to [[apply]].

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p3 -->

## 2.4.2 · In order to

> [!summary] Takeaway
> In order to manipulate tagged data, we will assume that we have procedures type-tag and contents that extract from a data object the tag and the actual contents (the polar or rectangular coordinates, in the case of a complex number).

**Key:** In order to manipulate tagged data, we will assume that we have procedures type-tag and contents that extract from a data object the tag and the actual contents (the polar or rectangular coordinates, in the case of a complex number). We will also postulate a procedure attach-tag that takes a tag and contents and produces a tagged data object.

<details><summary>Brief (verbatim)</summary>

- In order to manipulate tagged data, we will assume that we have procedures type-tag and contents that extract from a data object the tag and the actual contents (the polar or rectangular coordinates, in the case of a complex number).
- We will also postulate a procedure attach-tag that takes a tag and contents and produces a tagged data object.

</details>

<details><summary>Full source</summary>

In order to manipulate tagged [[data]],
we will assume that we have [[procedures]] [[type-tag]] [[and]] [[contents]] that extract from a [[data]] object the tag [[and]] the actual
[[contents]] (the polar or rectangular coordinates, in the case of a
complex number).  We will also postulate a procedure [[attach-tag]] that takes a tag [[and]] [[contents]] [[and]] produces a tagged [[data]]
object.  A straightforward way to [[implement]] this is to [[use]] ordinary
[[list]] structure:

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p4 -->

## 2.4.2 · define (attach-tag type-tag

> [!summary] Takeaway
> (define (attach-tag type-tag contents) (cons type-tag contents)) (define (type-tag datum) (if (pair? datum) (car datum) (error "Bad tagged datum -- TYPE-TAG" datum))) (define (contents datum) (if (pair? datum) (cdr datum) (error "Bad tagged datum -- CONTENTS" datum)))

**Key:** (define (attach-tag type-tag contents) (cons type-tag contents)) (define (type-tag datum) (if (pair? datum) (car datum) (error "Bad tagged datum -- TYPE-TAG" datum))) (define (contents datum) (if (pair? datum) (cdr datum) (error "Bad tagged datum -- CONTENTS" datum))) The source illustrates define (attach-tag type-tag.

<details><summary>Brief (verbatim)</summary>

- (define (attach-tag type-tag contents) (cons type-tag contents)) (define (type-tag datum) (if (pair? datum) (car datum) (error "Bad tagged datum -- TYPE-TAG" datum))) (define (contents datum) (if (pair? datum) (cdr datum) (error "Bad tagged datum -- CONTENTS" datum)))

</details>

<details><summary>Full source</summary>

(define ([[attach-tag]] [[type-tag]] [[contents]])

  ([[cons]] [[type-tag]] [[contents]]))
(define ([[type-tag]] datum)

  (if (pair? datum)

      (car datum)

      ([[error]] "[[Bad]] tagged datum -- [[TYPE-TAG]]" datum)))
(define ([[contents]] datum)

  (if (pair? datum)

      (cdr datum)

      ([[error]] "[[Bad]] tagged datum -- [[CONTENTS]]" datum)))

</details>

```scheme
(define (attach-tag type-tag contents)

  (cons type-tag contents))
(define (type-tag datum)

  (if (pair? datum)

      (car datum)

      (error "Bad tagged datum -- TYPE-TAG" datum)))
(define (contents datum)

  (if (pair? datum)

      (cdr datum)

      (error "Bad tagged datum -- CONTENTS" datum)))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p5 -->

## 2.4.2 · Using these procedures

> [!summary] Takeaway
> Using these procedures, we can define predicates rectangular? and polar? , which recognize polar and rectangular numbers, respectively:

**Key:** Using these procedures, we can define predicates rectangular? and polar? , which recognize polar and rectangular numbers, respectively: The source illustrates using these procedures.

<details><summary>Brief (verbatim)</summary>

- Using these procedures, we can define predicates rectangular? and polar? , which recognize polar and rectangular numbers, respectively:

</details>

<details><summary>Full source</summary>

[[Using]] these [[procedures]], we can define predicates rectangular? [[and]] polar? , which recognize polar [[and]] rectangular [[numbers]],
respectively:

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p6 -->

## 2.4.2 · define (rectangular? z

> [!summary] Takeaway
> (define (rectangular? z) (eq? (type-tag z) 'rectangular)) (define (polar? z) (eq? (type-tag z) 'polar))

**Key:** (define (rectangular? z) (eq? (type-tag z) 'rectangular)) (define (polar? z) (eq? (type-tag z) 'polar)) The source illustrates define (rectangular? z.

<details><summary>Brief (verbatim)</summary>

- (define (rectangular? z) (eq? (type-tag z) 'rectangular)) (define (polar? z) (eq? (type-tag z) 'polar))

</details>

<details><summary>Full source</summary>

(define (rectangular? z)

  (eq? ([[type-tag]] z) 'rectangular))
(define (polar? z)

  (eq? ([[type-tag]] z) 'polar))

</details>

```scheme
(define (rectangular? z)

  (eq? (type-tag z) 'rectangular))
(define (polar? z)

  (eq? (type-tag z) 'polar))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p7 -->

## 2.4.2 · With type tags

> [!summary] Takeaway
> With type tags, Ben and Alyssa can now modify their code so that their two different representations can coexist in the same system.

**Key:** With type tags, Ben and Alyssa can now modify their code so that their two different representations can coexist in the same system. Whenever Ben constructs a complex number, he tags it as rectangular.

<details><summary>Brief (verbatim)</summary>

- With type tags, Ben and Alyssa can now modify their code so that their two different representations can coexist in the same system.
- Whenever Ben constructs a complex number, he tags it as rectangular.

</details>

<details><summary>Full source</summary>

With [[type]] tags, [[Ben]] [[and]] [[Alyssa]] can now [[modify]] [[their]] code so that
[[their]] [[two]] different representations can coexist in the same system.
Whenever [[Ben]] constructs a complex number, he tags it as rectangular.
Whenever [[Alyssa]] constructs a complex number, she tags it as polar.
In [[addition]], [[Ben]] [[and]] [[Alyssa]] must [[make]] sure that the names of [[their]]
[[procedures]] do not conflict.  [[One]] way to do this is for [[Ben]] to append
the suffix rectangular to the name of each of [[his]] representation
[[procedures]] [[and]] for [[Alyssa]] to append polar to the names of hers.
[[Here]] is [[Ben]]'s revised rectangular representation from
[[section]] 2.4.1 :

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p8 -->

## 2.4.2 · define (real-part-rectangular z

> [!summary] Takeaway
> (define (real-part-rectangular z) (car z)) (define (imag-part-rectangular z) (cdr z)) (define (magnitude-rectangular z) (sqrt (+ (square (real-part-rectangular z)) (square (imag-part-rectangular z))))) (define (angle-rectangular z) (atan (imag-part-rectangular z) (real-part-rectangular z))) (define (make-from-real-imag-rectangular x y) (attach-tag 'rectangular (cons x y))) (define (make-from-mag-ang-rectangular r a) (attach-tag 'rectangular (cons (* r (cos a)) (* r (sin a)))))

**Key:** (define (real-part-rectangular z) (car z)) (define (imag-part-rectangular z) (cdr z)) (define (magnitude-rectangular z) (sqrt (+ (square (real-part-rectangular z)) (square (imag-part-rectangular z))))) (define (angle-rectangular z) (atan (imag-part-rectangular z) (real-part-rectangular z))) (define (make-from-real-imag-rectangular x y) (attach-tag 'rectangular (cons x y))) (define (make-from-mag-ang-rectangular r a) (attach-tag 'rectangular (cons (* r (cos a)) (* r (sin a))))) The source illustrates define (real-part-rectangular z.

<details><summary>Brief (verbatim)</summary>

- (define (real-part-rectangular z) (car z)) (define (imag-part-rectangular z) (cdr z)) (define (magnitude-rectangular z) (sqrt (+ (square (real-part-rectangular z)) (square (imag-part-rectangular z))))) (define (angle-rectangular z) (atan (imag-part-rectangular z) (real-part-rectangular z))) (define (make-from-real-imag-rectangular x y) (attach-tag 'rectangular (cons x y))) (define (make-from-mag-ang-rectangular r a) (attach-tag 'rectangular (cons (* r (cos a)) (* r (sin a)))))

</details>

<details><summary>Full source</summary>

(define ([[real-part]]-rectangular z) (car z))
(define ([[imag-part]]-rectangular z) (cdr z))
(define (magnitude-rectangular z)

  ([[sqrt]] (+ (square ([[real-part]]-rectangular z))

           (square ([[imag-part]]-rectangular z)))))
(define ([[angle-rectangular]] z)

  (atan ([[imag-part]]-rectangular z)

        ([[real-part]]-rectangular z)))
(define ([[make-from-real-imag]]-rectangular x y)

  ([[attach-tag]] 'rectangular ([[cons]] x y)))
(define ([[make-from-mag-ang]]-rectangular r a)

  ([[attach-tag]] 'rectangular

              ([[cons]] (* r (cos a)) (* r (sin a)))))

</details>

```scheme
(define (real-part-rectangular z) (car z))
(define (imag-part-rectangular z) (cdr z))
(define (magnitude-rectangular z)

  (sqrt (+ (square (real-part-rectangular z))

           (square (imag-part-rectangular z)))))
(define (angle-rectangular z)

  (atan (imag-part-rectangular z)

        (real-part-rectangular z)))
(define (make-from-real-imag-rectangular x y)

  (attach-tag 'rectangular (cons x y)))
(define (make-from-mag-ang-rectangular r a)

  (attach-tag 'rectangular

              (cons (* r (cos a)) (* r (sin a)))))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p9 -->

## 2.4.2 · and here is

> [!summary] Takeaway
> and here is Alyssa's revised polar representation:

**Key:** and here is Alyssa's revised polar representation: The source illustrates and here is.

<details><summary>Brief (verbatim)</summary>

- and here is Alyssa's revised polar representation:

</details>

<details><summary>Full source</summary>

[[and]] [[here]] is [[Alyssa]]'s revised polar representation:

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p10 -->

## 2.4.2 · define (real-part-polar z

> [!summary] Takeaway
> (define (real-part-polar z) (* (magnitude-polar z) (cos (angle-polar z)))) (define (imag-part-polar z) (* (magnitude-polar z) (sin (angle-polar z)))) (define (magnitude-polar z) (car z)) (define (angle-polar z) (cdr z)) (define (make-from-real-imag-polar x y) (attach-tag 'polar (cons (sqrt (+ (square x) (square y))) (atan y x)))) (define (make-from-mag-ang-polar r a) (attach-tag 'polar (cons r a)))

**Key:** (define (real-part-polar z) (* (magnitude-polar z) (cos (angle-polar z)))) (define (imag-part-polar z) (* (magnitude-polar z) (sin (angle-polar z)))) (define (magnitude-polar z) (car z)) (define (angle-polar z) (cdr z)) (define (make-from-real-imag-polar x y) (attach-tag 'polar (cons (sqrt (+ (square x) (square y))) (atan y x)))) (define (make-from-mag-ang-polar r a) (attach-tag 'polar (cons r a))) The source illustrates define (real-part-polar z.

<details><summary>Brief (verbatim)</summary>

- (define (real-part-polar z) (* (magnitude-polar z) (cos (angle-polar z)))) (define (imag-part-polar z) (* (magnitude-polar z) (sin (angle-polar z)))) (define (magnitude-polar z) (car z)) (define (angle-polar z) (cdr z)) (define (make-from-real-imag-polar x y) (attach-tag 'polar (cons (sqrt (+ (square x) (square y))) (atan y x)))) (define (make-from-mag-ang-polar r a) (attach-tag 'polar (cons r a)))

</details>

<details><summary>Full source</summary>

(define ([[real-part]]-polar z)

  (* (magnitude-polar z) (cos ([[angle-polar]] z))))
(define ([[imag-part]]-polar z)

  (* (magnitude-polar z) (sin ([[angle-polar]] z))))
(define (magnitude-polar z) (car z))
(define ([[angle-polar]] z) (cdr z))
(define ([[make-from-real-imag]]-polar x y)

  ([[attach-tag]] 'polar

               ([[cons]] ([[sqrt]] (+ (square x) (square y)))

                     (atan y x))))
(define ([[make-from-mag-ang-polar]] r a)

  ([[attach-tag]] 'polar ([[cons]] r a)))

</details>

```scheme
(define (real-part-polar z)

  (* (magnitude-polar z) (cos (angle-polar z))))
(define (imag-part-polar z)

  (* (magnitude-polar z) (sin (angle-polar z))))
(define (magnitude-polar z) (car z))
(define (angle-polar z) (cdr z))
(define (make-from-real-imag-polar x y)

  (attach-tag 'polar

               (cons (sqrt (+ (square x) (square y)))

                     (atan y x))))
(define (make-from-mag-ang-polar r a)

  (attach-tag 'polar (cons r a)))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p11 -->

## 2.4.2 · Each generic selector

> [!summary] Takeaway
> Each generic selector is implemented as a procedure that checks the tag of its argument and calls the appropriate procedure for handling data of that type.

**Key:** Each generic selector is implemented as a procedure that checks the tag of its argument and calls the appropriate procedure for handling data of that type. For example, to obtain the real part of a complex number, real-part examines the tag to determine whether to use Ben's real-part-rectangular or Alyssa's real-part-polar .

<details><summary>Brief (verbatim)</summary>

- Each generic selector is implemented as a procedure that checks the tag of its argument and calls the appropriate procedure for handling data of that type.
- For example, to obtain the real part of a complex number, real-part examines the tag to determine whether to use Ben's real-part-rectangular or Alyssa's real-part-polar .

</details>

<details><summary>Full source</summary>

Each generic selector is implemented as a procedure that checks the
tag of [[its]] [[argument]] [[and]] [[calls]] the appropriate procedure for handling
[[data]] of that [[type]].  For example, to obtain the real [[part]] of a complex
number, [[real-part]] examines the tag to [[determine]] whether to [[use]]
[[Ben]]'s [[real-part]]-rectangular or [[Alyssa]]'s [[real-part]]-polar .
In [[either]] case, we [[use]] [[contents]] to extract the bare, untagged
datum [[and]] send this to the rectangular or polar procedure as required:

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p12 -->

## 2.4.2 · define (real-part z

> [!summary] Takeaway
> (define (real-part z) (cond ((rectangular? z) (real-part-rectangular (contents z))) ((polar? z) (real-part-polar (contents z))) (else (error "Unknown type -- REAL-PART" z)))) (define (imag-part z) (cond ((rectangular? z) (imag-part-rectangular (contents z))) ((polar? z) (imag-part-polar (contents z))) (else (error "Unknown type -- IMAG-PART" z)))) (define (magnitude z) (cond ((rectangular? z) (magnitude-rectangular (contents z))) ((polar? z) (magnitude-polar (contents z))) (else (error "Unknown type -- MAGNITUDE" z)))) (define (angle z) (cond ((rectangular? z) (angle-rectangular (contents z))) ((polar? z) (angle-polar (contents z))) (else (error "Unknown type -- ANGLE" z))))

**Key:** (define (real-part z) (cond ((rectangular? z) (real-part-rectangular (contents z))) ((polar? z) (real-part-polar (contents z))) (else (error "Unknown type -- REAL-PART" z)))) (define (imag-part z) (cond ((rectangular? z) (imag-part-rectangular (contents z))) ((polar? z) (imag-part-polar (contents z))) (else (error "Unknown type -- IMAG-PART" z)))) (define (magnitude z) (cond ((rectangular? z) (magnitude-rectangular (contents z))) ((polar? z) (magnitude-polar (contents z))) (else (error "Unknown type -- MAGNITUDE" z)))) (define (angle z) (cond ((rectangular? z) (angle-rectangular (contents z))) ((polar? z) (angle-polar (contents z))) (else (error "Unknown type -- ANGLE" z)))) The source illustrates define (real-part z.

<details><summary>Brief (verbatim)</summary>

- (define (real-part z) (cond ((rectangular? z) (real-part-rectangular (contents z))) ((polar? z) (real-part-polar (contents z))) (else (error "Unknown type -- REAL-PART" z)))) (define (imag-part z) (cond ((rectangular? z) (imag-part-rectangular (contents z))) ((polar? z) (imag-part-polar (contents z))) (else (error "Unknown type -- IMAG-PART" z)))) (define (magnitude z) (cond ((rectangular? z) (magnitude-rectangular (contents z))) ((polar? z) (magnitude-polar (contents z))) (else (error "Unknown type -- MAGNITUDE" z)))) (define (angle z) (cond ((rectangular? z) (angle-rectangular (contents z))) ((polar? z) (angle-polar (contents z))) (else (error "Unknown type -- ANGLE" z))))

</details>

<details><summary>Full source</summary>

(define ([[real-part]] z)

  (cond ((rectangular? z)

         ([[real-part]]-rectangular ([[contents]] z)))

        ((polar? z)

         ([[real-part]]-polar ([[contents]] z)))

        ([[else]] ([[error]] "Unknown [[type]] -- [[REAL-PART]]" z))))
(define ([[imag-part]] z)

  (cond ((rectangular? z)

         ([[imag-part]]-rectangular ([[contents]] z)))

        ((polar? z)

         ([[imag-part]]-polar ([[contents]] z)))

        ([[else]] ([[error]] "Unknown [[type]] -- [[IMAG-PART]]" z))))
(define (magnitude z)

  (cond ((rectangular? z)

         (magnitude-rectangular ([[contents]] z)))

        ((polar? z)

         (magnitude-polar ([[contents]] z)))

        ([[else]] ([[error]] "Unknown [[type]] -- MAGNITUDE" z))))
(define ([[angle]] z)

  (cond ((rectangular? z)

         ([[angle-rectangular]] ([[contents]] z)))

        ((polar? z)

         ([[angle-polar]] ([[contents]] z)))

        ([[else]] ([[error]] "Unknown [[type]] -- [[ANGLE]]" z))))

</details>

```scheme
(define (real-part z)

  (cond ((rectangular? z)

         (real-part-rectangular (contents z)))

        ((polar? z)

         (real-part-polar (contents z)))

        (else (error "Unknown type -- REAL-PART" z))))
(define (imag-part z)

  (cond ((rectangular? z)

         (imag-part-rectangular (contents z)))

        ((polar? z)

         (imag-part-polar (contents z)))

        (else (error "Unknown type -- IMAG-PART" z))))
(define (magnitude z)

  (cond ((rectangular? z)

         (magnitude-rectangular (contents z)))

        ((polar? z)

         (magnitude-polar (contents z)))

        (else (error "Unknown type -- MAGNITUDE" z))))
(define (angle z)

  (cond ((rectangular? z)

         (angle-rectangular (contents z)))

        ((polar? z)

         (angle-polar (contents z)))

        (else (error "Unknown type -- ANGLE" z))))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p13 -->

## 2.4.2 · To implement the

> [!summary] Takeaway
> To implement the complex-number arithmetic operations, we can use the same procedures add-complex , sub-complex , mul-complex , and div-complex from section 2.4.1 , because the selectors they call are generic, and so will work with either representation.

**Key:** To implement the complex-number arithmetic operations, we can use the same procedures add-complex , sub-complex , mul-complex , and div-complex from section 2.4.1 , because the selectors they call are generic, and so will work with either representation. For example, the procedure add-complex is still

<details><summary>Brief (verbatim)</summary>

- To implement the complex-number arithmetic operations, we can use the same procedures add-complex , sub-complex , mul-complex , and div-complex from section 2.4.1 , because the selectors they call are generic, and so will work with either representation.
- For example, the procedure add-complex is still

</details>

<details><summary>Full source</summary>

To [[implement]] the [[complex-number]] arithmetic operations, we can [[use]] the
same [[procedures]] [[add-complex]] , sub-complex , mul-complex , [[and]] [[div-complex]] from
[[section]] 2.4.1 , because the
selectors [[they]] [[call]] [[are]] generic, [[and]] so will work with [[either]]
representation.  For example, the procedure [[add-complex]] is still

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p14 -->

## 2.4.2 · define (add-complex z1

> [!summary] Takeaway
> (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2))))

**Key:** (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) The source illustrates define (add-complex z1.

<details><summary>Brief (verbatim)</summary>

- (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2))))

</details>

<details><summary>Full source</summary>

(define ([[add-complex]] z1 z2)

  ([[make-from-real-imag]] (+ ([[real-part]] z1) ([[real-part]] z2))

                       (+ ([[imag-part]] z1) ([[imag-part]] z2))))

</details>

```scheme
(define (add-complex z1 z2)

  (make-from-real-imag (+ (real-part z1) (real-part z2))

                       (+ (imag-part z1) (imag-part z2))))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p15 -->

## 2.4.2 · Finally, we must

> [!summary] Takeaway
> Finally, we must choose whether to construct complex numbers using Ben's representation or Alyssa's representation.

**Key:** Finally, we must choose whether to construct complex numbers using Ben's representation or Alyssa's representation. One reasonable choice is to construct rectangular numbers whenever we have real and imaginary parts and to construct polar numbers whenever we have magnitudes and angles:

<details><summary>Brief (verbatim)</summary>

- Finally, we must choose whether to construct complex numbers using Ben's representation or Alyssa's representation.
- One reasonable choice is to construct rectangular numbers whenever we have real and imaginary parts and to construct polar numbers whenever we have magnitudes and angles:

</details>

<details><summary>Full source</summary>

Finally, we must [[choose]] whether to construct complex [[numbers]] [[using]]
[[Ben]]'s representation or [[Alyssa]]'s representation.  [[One]] reasonable
choice is to construct rectangular [[numbers]] whenever we have real [[and]]
imaginary parts [[and]] to construct polar [[numbers]] whenever we have
magnitudes [[and]] angles:

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p16 -->

## 2.4.2 · define (make-from-real-imag x

> [!summary] Takeaway
> (define (make-from-real-imag x y) (make-from-real-imag-rectangular x y)) (define (make-from-mag-ang r a) (make-from-mag-ang-polar r a))

**Key:** (define (make-from-real-imag x y) (make-from-real-imag-rectangular x y)) (define (make-from-mag-ang r a) (make-from-mag-ang-polar r a)) The source illustrates define (make-from-real-imag x.

<details><summary>Brief (verbatim)</summary>

- (define (make-from-real-imag x y) (make-from-real-imag-rectangular x y)) (define (make-from-mag-ang r a) (make-from-mag-ang-polar r a))

</details>

<details><summary>Full source</summary>

(define ([[make-from-real-imag]] x y)

  ([[make-from-real-imag]]-rectangular x y))
(define ([[make-from-mag-ang]] r a)

  ([[make-from-mag-ang-polar]] r a))

</details>

```scheme
(define (make-from-real-imag x y)

  (make-from-real-imag-rectangular x y))
(define (make-from-mag-ang r a)

  (make-from-mag-ang-polar r a))
```

<!-- uri: book://sicp/ch2/sec2.4.2/p17 -->

## 2.4.2 · The resulting complex-number

> [!summary] Takeaway
> The resulting complex-number system has the structure shown in figure 2.21 .

**Key:** The resulting complex-number system has the structure shown in figure 2.21 . The system has been decomposed into three relatively independent parts: the complex-number-arithmetic operations, Alyssa's polar implementation, and Ben's rectangular implementation.

<details><summary>Brief (verbatim)</summary>

- The resulting complex-number system has the structure shown in figure 2.21 .
- The system has been decomposed into three relatively independent parts: the complex-number-arithmetic operations, Alyssa's polar implementation, and Ben's rectangular implementation.

</details>

<details><summary>Full source</summary>

The resulting [[complex-number]] system has the structure shown in
[[figure]] 2.21 .  The system has been
decomposed into three relatively independent parts: the
[[complex-number]]-arithmetic operations, [[Alyssa]]'s polar
implementation, [[and]] [[Ben]]'s rectangular implementation.  The polar [[and]]
rectangular implementations could have been written by [[Ben]] [[and]] [[Alyssa]]
working separately, [[and]] [[both]] of these can be used as underlying
representations by a third programmer [[implementing]] the
[[complex-arithmetic]] [[procedures]] in [[terms]] of the [[abstract]]
constructor/selector interface.

</details>

<!-- uri: book://sicp/ch2/sec2.4.2/p18 -->

## 2.4.2 · Since each data

> [!summary] Takeaway
> Since each data object is tagged with its type, the selectors operate on the data in a generic manner.

**Key:** Since each data object is tagged with its type, the selectors operate on the data in a generic manner. That is, each selector is defined to have a behavior that depends upon the particular type of data it is applied to.

<details><summary>Brief (verbatim)</summary>

- Since each data object is tagged with its type, the selectors operate on the data in a generic manner.
- That is, each selector is defined to have a behavior that depends upon the particular type of data it is applied to.

</details>

<details><summary>Full source</summary>

[[Since]] each [[data]] object is tagged with [[its]] [[type]], the selectors operate
on the [[data]] in a generic manner.  That is, each selector is defined to
have a behavior that depends upon the particular [[type]] of [[data]] it is
applied to.  Notice the general mechanism for interfacing the separate
representations: [[Within]] a [[given]] representation implementation (say,
[[Alyssa]]'s polar package) a complex number is an untyped pair
(magnitude, [[angle]]).  When a generic selector operates on a number of polar [[type]], it strips off the tag [[and]] passes the [[contents]] on to
[[Alyssa]]'s code.  [[Conversely]], when [[Alyssa]] constructs a number for general
[[use]], she tags it with a [[type]] so that it can be appropriately
recognized by the [[higher-level]] [[procedures]].  This discipline of
stripping off [[and]] attaching tags as [[data]] [[objects]] [[are]] passed from level
to level can be an important organizational strategy, as we shall [[see]]
in [[section]] 2.5 .

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p1 -->

## 2.4.3 · The general strategy

> [!summary] Takeaway
> The general strategy of checking the type of a datum and calling an appropriate procedure is called dispatching on type .

**Key:** The general strategy of checking the type of a datum and calling an appropriate procedure is called dispatching on type . This is a powerful strategy for obtaining modularity in system design.

<details><summary>Brief (verbatim)</summary>

- The general strategy of checking the type of a datum and calling an appropriate procedure is called dispatching on type .
- This is a powerful strategy for obtaining modularity in system design.

</details>

<details><summary>Full source</summary>

The general strategy of checking the [[type]] of a datum [[and]] [[calling]] an
appropriate procedure is called dispatching on [[type]] .  This is a
powerful strategy for obtaining [[modularity]] in system [[design]].  On
the other hand, [[implementing]] the dispatch as in
[[section]] 2.4.2 has [[two]] significant weaknesses.  [[One]]
weakness is that the generic interface [[procedures]] ( [[real-part]] , [[imag-part]] , magnitude , [[and]] [[angle]] ) must know about all
the different representations.  For instance, [[suppose]] we wanted to
incorporate a new representation for complex [[numbers]] into [[our]]
[[complex-number]] system.  We would need to identify this new
representation with a [[type]], [[and]] then [[add]] a clause to each of the
generic interface [[procedures]] to [[check]] for the new [[type]] [[and]] [[apply]] the
appropriate selector for that representation.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p2 -->

## 2.4.3 · Another weakness of

> [!summary] Takeaway
> Another weakness of the technique is that even though the individual representations can be designed separately, we must guarantee that no two procedures in the entire system have the same name.

**Key:** Another weakness of the technique is that even though the individual representations can be designed separately, we must guarantee that no two procedures in the entire system have the same name. This is why Ben and Alyssa had to change the names of their original procedures from section 2.4.1 .

<details><summary>Brief (verbatim)</summary>

- Another weakness of the technique is that even though the individual representations can be designed separately, we must guarantee that no two procedures in the entire system have the same name.
- This is why Ben and Alyssa had to change the names of their original procedures from section 2.4.1 .

</details>

<details><summary>Full source</summary>

[[Another]] weakness of the technique is that [[even]] though the individual
representations can be designed separately, we must guarantee that
no [[two]] [[procedures]] in the entire system have the same name.  This is
[[why]] [[Ben]] [[and]] [[Alyssa]] had to [[change]] the names of [[their]] original
[[procedures]] from [[section]] 2.4.1 .

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p3 -->

## 2.4.3 · The issue underlying

> [!summary] Takeaway
> The issue underlying both of these weaknesses is that the technique for implementing generic interfaces is not additive .

**Key:** The issue underlying both of these weaknesses is that the technique for implementing generic interfaces is not additive . The person implementing the generic selector procedures must modify those procedures each time a new representation is installed, and the people interfacing the individual representations must modify their code to avoid name conflicts.

<details><summary>Brief (verbatim)</summary>

- The issue underlying both of these weaknesses is that the technique for implementing generic interfaces is not additive .
- The person implementing the generic selector procedures must modify those procedures each time a new representation is installed, and the people interfacing the individual representations must modify their code to avoid name conflicts.

</details>

<details><summary>Full source</summary>

The issue underlying [[both]] of these weaknesses is that the technique
for [[implementing]] generic interfaces is not additive .  The person
[[implementing]] the generic selector [[procedures]] must [[modify]] those
[[procedures]] each time a new representation is installed, [[and]] the [[people]]
interfacing the individual representations must [[modify]] [[their]]
code to avoid name conflicts.  In each of these cases, the changes
that must be made to the code [[are]] straightforward, [[but]] [[they]] must be
made nonetheless, [[and]] this is a source of inconvenience [[and]] [[error]].
This is not much of a problem for the [[complex-number]] system as it
stands, [[but]] [[suppose]] there were not [[two]] [[but]] hundreds of different
representations for complex [[numbers]].  [[And]] [[suppose]] that there were many
generic selectors to be maintained in the [[abstract-data]] interface.
[[Suppose]], in fact, that no [[one]] programmer knew all the interface
[[procedures]] or all the representations.  The problem is real [[and]] must
be addressed in such [[programs]] as [[large-scale]] [[data-base]]-management
systems.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p4 -->

## 2.4.3 · What we need

> [!summary] Takeaway
> What we need is a means for modularizing the system design even further.

**Key:** What we need is a means for modularizing the system design even further. This is provided by the programming technique known as data-directed programming .

<details><summary>Brief (verbatim)</summary>

- What we need is a means for modularizing the system design even further.
- This is provided by the programming technique known as data-directed programming .

</details>

<details><summary>Full source</summary>

What we need is a means for modularizing the system [[design]] [[even]]
further.  This is provided by the programming technique known as [[data-directed]] programming .  To understand [[how]] [[data-directed]]
programming works, [[begin]] with the observation that whenever we deal
with a set of generic operations that [[are]] common to a set of
different types we [[are]], in effect, [[dealing]] with a [[two-dimensional]]
table that contains the possible operations on [[one]] axis [[and]] the
possible types on the other axis.  The entries in the table [[are]] the
[[procedures]] that [[implement]] each operation for each [[type]] of [[argument]]
presented.  In the [[complex-number]] system developed in the previous
[[section]], the correspondence between operation name, [[data]] [[type]], [[and]]
actual procedure was spread out [[among]] the various conditional clauses
in the generic interface [[procedures]].  [[But]] the same information could
have been organized in a table, as shown in
[[figure]] 2.22 .

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p5 -->

## 2.4.3 · Data-directed programming is

> [!summary] Takeaway
> Data-directed programming is the technique of designing programs to work with such a table directly.

**Key:** Data-directed programming is the technique of designing programs to work with such a table directly. Previously, we implemented the mechanism that interfaces the complex-arithmetic code with the two representation packages as a set of procedures that each perform an explicit dispatch on type.

<details><summary>Brief (verbatim)</summary>

- Data-directed programming is the technique of designing programs to work with such a table directly.
- Previously, we implemented the mechanism that interfaces the complex-arithmetic code with the two representation packages as a set of procedures that each perform an explicit dispatch on type.

</details>

<details><summary>Full source</summary>

[[Data-directed]] programming is the technique of designing [[programs]] to
work with such a table directly.  Previously, we implemented the
mechanism that interfaces the [[complex-arithmetic]] code with the [[two]]
representation packages as a set of [[procedures]] that each perform an
[[explicit]] dispatch on [[type]].  [[Here]] we will [[implement]] the interface as a single
procedure that looks up the combination of the operation name [[and]]
[[argument]] [[type]] in
the table to [[find]] the correct procedure to [[apply]], [[and]] then applies it
to the [[contents]] of the [[argument]].  If we do this, then to [[add]] a new
representation package to the system we need not [[change]] [[any]] existing
[[procedures]]; we need only [[add]] new entries to the table.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p6 -->

## 2.4.3 · To implement this

> [!summary] Takeaway
> To implement this plan, assume that we have two procedures, put and get , for manipulating the operation-and-type table:

**Key:** To implement this plan, assume that we have two procedures, put and get , for manipulating the operation-and-type table: The source illustrates to implement this.

<details><summary>Brief (verbatim)</summary>

- To implement this plan, assume that we have two procedures, put and get , for manipulating the operation-and-type table:

</details>

<details><summary>Full source</summary>

To [[implement]] this plan, assume that we have [[two]] [[procedures]], put [[and]] [[get]] , for manipulating the
[[operation-and-type]] table:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p7 -->

## 2.4.3 · put < op > < type

> [!summary] Takeaway
> (put < op > < type > < item >) installs the < item > in the table, indexed by the < op > and the < type > .

**Key:** (put < op > < type > < item >) installs the < item > in the table, indexed by the < op > and the < type > . The source illustrates put < op > < type.

<details><summary>Brief (verbatim)</summary>

- (put < op > < type > < item >) installs the < item > in the table, indexed by the < op > and the < type > .

</details>

<details><summary>Full source</summary>

(put < op > < [[type]] > < item >) installs the < item > in the table, indexed by the < op > [[and]] the < [[type]] > .

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p8 -->

## 2.4.3 · get < op > < type

> [!summary] Takeaway
> (get < op > < type >) looks up the < op > , < type > entry in the table and returns the item found there.

**Key:** (get < op > < type >) looks up the < op > , < type > entry in the table and returns the item found there. If no item is found, get returns false.

<details><summary>Brief (verbatim)</summary>

- (get < op > < type >) looks up the < op > , < type > entry in the table and returns the item found there.
- If no item is found, get returns false.

</details>

<details><summary>Full source</summary>

([[get]] < op > < [[type]] >) looks up the < op > , < [[type]] > entry in the table
[[and]] returns the item found there.  If no item is found, [[get]] returns false.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p9 -->

## 2.4.3 · For now, we

> [!summary] Takeaway
> For now, we can assume that put and get are included in our language.

**Key:** For now, we can assume that put and get are included in our language. In chapter 3 (section 3.3.3 , exercise 3.24 ) we will see how to implement these and other operations for manipulating tables.

<details><summary>Brief (verbatim)</summary>

- For now, we can assume that put and get are included in our language.
- In chapter 3 (section 3.3.3 , exercise 3.24 ) we will see how to implement these and other operations for manipulating tables.

</details>

<details><summary>Full source</summary>

For now, we can assume that put [[and]] [[get]] [[are]]
included in [[our]] language.  In chapter 3
([[section]] 3.3.3 , exercise 3.24 )
we will [[see]] [[how]] to [[implement]] these [[and]]
other operations for manipulating tables.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p10 -->

## 2.4.3 · Here is how

> [!summary] Takeaway
> Here is how data-directed programming can be used in the complex-number system.

**Key:** Here is how data-directed programming can be used in the complex-number system. Ben, who developed the rectangular representation, implements his code just as he did originally.

<details><summary>Brief (verbatim)</summary>

- Here is how data-directed programming can be used in the complex-number system.
- Ben, who developed the rectangular representation, implements his code just as he did originally.

</details>

<details><summary>Full source</summary>

[[Here]] is [[how]] [[data-directed]] programming can be used in the
[[complex-number]] system.  [[Ben]], who developed the rectangular
representation, implements [[his]] code [[just]] as he did originally.  He
defines a collection of [[procedures]], or a package , [[and]] interfaces
these to the rest of the system by adding entries to the table that
tell the system [[how]] to operate on rectangular [[numbers]].
This is accomplished by [[calling]] the following procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p11 -->

## 2.4.3 · define (install-rectangular-package) ;; internal

> [!summary] Takeaway
> (define (install-rectangular-package) ;; internal procedures (define (real-part z) (car z)) (define (imag-part z) (cdr z)) (define (make-from-real-imag x y) (cons x y)) (define (magnitude z) (sqrt (+ (square (real-part z)) (square (imag-part z))))) (define (angle z) (atan (imag-part z) (real-part z))) (define (make-from-mag-ang r a) (cons (* r (cos a)) (* r (sin a)))) ;; interface to the rest of the system (define (tag x) (attach-tag 'rectangular x)) (put 'real-part '(rectangular) real-part) (put 'imag-part '(rectangular) imag-part) (put 'magnitude '(rectangular) magnitude) (put 'angle '(rectangular) angle) (put 'make-from-real-imag 'rectangular (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'rectangular (lambda (r a) (tag (make-from-mag-ang r a)))) 'done)

**Key:** (define (install-rectangular-package) ;; internal procedures (define (real-part z) (car z)) (define (imag-part z) (cdr z)) (define (make-from-real-imag x y) (cons x y)) (define (magnitude z) (sqrt (+ (square (real-part z)) (square (imag-part z))))) (define (angle z) (atan (imag-part z) (real-part z))) (define (make-from-mag-ang r a) (cons (* r (cos a)) (* r (sin a)))) ;; interface to the rest of the system (define (tag x) (attach-tag 'rectangular x)) (put 'real-part '(rectangular) real-part) (put 'imag-part '(rectangular) imag-part) (put 'magnitude '(rectangular) magnitude) (put 'angle '(rectangular) angle) (put 'make-from-real-imag 'rectangular (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'rectangular (lambda (r a) (tag (make-from-mag-ang r a)))) 'done) The source illustrates define (install-rectangular-package) ;; internal.

<details><summary>Brief (verbatim)</summary>

- (define (install-rectangular-package) ;; internal procedures (define (real-part z) (car z)) (define (imag-part z) (cdr z)) (define (make-from-real-imag x y) (cons x y)) (define (magnitude z) (sqrt (+ (square (real-part z)) (square (imag-part z))))) (define (angle z) (atan (imag-part z) (real-part z))) (define (make-from-mag-ang r a) (cons (* r (cos a)) (* r (sin a)))) ;; interface to the rest of the system (define (tag x) (attach-tag 'rectangular x)) (put 'real-part '(rectangular) real-part) (put 'imag-part '(rectangular) imag-part) (put 'magnitude '(rectangular) magnitude) (put 'angle '(rectangular) angle) (put 'make-from-real-imag 'rectangular (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'rectangular (lambda (r a) (tag (make-from-mag-ang r a)))) 'done)

</details>

<details><summary>Full source</summary>

(define ([[install]]-rectangular-package)

  ;; internal [[procedures]]

  (define ([[real-part]] z) (car z))

  (define ([[imag-part]] z) (cdr z))

  (define ([[make-from-real-imag]] x y) ([[cons]] x y))

  (define (magnitude z)

    ([[sqrt]] (+ (square ([[real-part]] z))

             (square ([[imag-part]] z)))))

  (define ([[angle]] z)

    (atan ([[imag-part]] z) ([[real-part]] z)))

  (define ([[make-from-mag-ang]] r a)

    ([[cons]] (* r (cos a)) (* r (sin a))))

  ;; interface to the rest of the system

  (define (tag x) ([[attach-tag]] 'rectangular x))

  (put '[[real-part]] '(rectangular) [[real-part]])

  (put '[[imag-part]] '(rectangular) [[imag-part]])

  (put 'magnitude '(rectangular) magnitude)

  (put '[[angle]] '(rectangular) [[angle]])

  (put '[[make-from-real-imag]] 'rectangular

       (lambda (x y) (tag ([[make-from-real-imag]] x y))))

  (put '[[make-from-mag-ang]] 'rectangular

       (lambda (r a) (tag ([[make-from-mag-ang]] r a))))

  'done)

</details>

```scheme
(define (install-rectangular-package)

  ;; internal procedures

  (define (real-part z) (car z))

  (define (imag-part z) (cdr z))

  (define (make-from-real-imag x y) (cons x y))

  (define (magnitude z)

    (sqrt (+ (square (real-part z))

             (square (imag-part z)))))

  (define (angle z)

    (atan (imag-part z) (real-part z)))

  (define (make-from-mag-ang r a)

    (cons (* r (cos a)) (* r (sin a))))

  ;; interface to the rest of the system

  (define (tag x) (attach-tag 'rectangular x))

  (put 'real-part '(rectangular) real-part)

  (put 'imag-part '(rectangular) imag-part)

  (put 'magnitude '(rectangular) magnitude)

  (put 'angle '(rectangular) angle)

  (put 'make-from-real-imag 'rectangular

       (lambda (x y) (tag (make-from-real-imag x y))))

  (put 'make-from-mag-ang 'rectangular

       (lambda (r a) (tag (make-from-mag-ang r a))))

  'done)
```

<!-- uri: book://sicp/ch2/sec2.4.3/p12 -->

## 2.4.3 · Notice that the

> [!summary] Takeaway
> Notice that the internal procedures here are the same procedures from section 2.4.1 that Ben wrote when he was working in isolation.

**Key:** Notice that the internal procedures here are the same procedures from section 2.4.1 that Ben wrote when he was working in isolation. No changes are necessary in order to interface them to the rest of the system.

<details><summary>Brief (verbatim)</summary>

- Notice that the internal procedures here are the same procedures from section 2.4.1 that Ben wrote when he was working in isolation.
- No changes are necessary in order to interface them to the rest of the system.

</details>

<details><summary>Full source</summary>

Notice that the internal [[procedures]] [[here]] [[are]] the same [[procedures]] from
[[section]] 2.4.1 that [[Ben]] wrote when
he was working in isolation.  No changes [[are]] necessary in order to
interface them to the rest of the system.  [[Moreover]], [[since]] these
procedure [[definitions]] [[are]] internal to the installation procedure, [[Ben]]
needn't worry about name conflicts with other [[procedures]] outside the
rectangular package.  To interface these to the rest of the system,
[[Ben]] installs [[his]] [[real-part]] procedure under the operation name [[real-part]] [[and]] the [[type]] (rectangular) , [[and]] [[similarly]]
for the other selectors. 45 The interface also defines
the constructors to be used by the external system. 46 These [[are]]
identical to [[Ben]]'s internally defined constructors, except that [[they]]
attach the tag.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p13 -->

## 2.4.3 · Alyssa's polar

> [!summary] Takeaway
> Alyssa's polar package is analogous:

**Key:** Alyssa's polar package is analogous: The source illustrates alyssa's polar.

<details><summary>Brief (verbatim)</summary>

- Alyssa's polar package is analogous:

</details>

<details><summary>Full source</summary>

[[Alyssa]]'s polar package is analogous:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p14 -->

## 2.4.3 · define (install-polar-package) ;; internal

> [!summary] Takeaway
> (define (install-polar-package) ;; internal procedures (define (magnitude z) (car z)) (define (angle z) (cdr z)) (define (make-from-mag-ang r a) (cons r a)) (define (real-part z) (* (magnitude z) (cos (angle z)))) (define (imag-part z) (* (magnitude z) (sin (angle z)))) (define (make-from-real-imag x y) (cons (sqrt (+ (square x) (square y))) (atan y x))) ;; interface to the rest of the system (define (tag x) (attach-tag 'polar x)) (put 'real-part '(polar) real-part) (put 'imag-part '(polar) imag-part) (put 'magnitude '(polar) magnitude) (put 'angle '(polar) angle) (put 'make-from-real-imag 'polar (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'polar (lambda (r a) (tag (make-from-mag-ang r a)))) 'done)

**Key:** (define (install-polar-package) ;; internal procedures (define (magnitude z) (car z)) (define (angle z) (cdr z)) (define (make-from-mag-ang r a) (cons r a)) (define (real-part z) (* (magnitude z) (cos (angle z)))) (define (imag-part z) (* (magnitude z) (sin (angle z)))) (define (make-from-real-imag x y) (cons (sqrt (+ (square x) (square y))) (atan y x))) ;; interface to the rest of the system (define (tag x) (attach-tag 'polar x)) (put 'real-part '(polar) real-part) (put 'imag-part '(polar) imag-part) (put 'magnitude '(polar) magnitude) (put 'angle '(polar) angle) (put 'make-from-real-imag 'polar (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'polar (lambda (r a) (tag (make-from-mag-ang r a)))) 'done) The source illustrates define (install-polar-package) ;; internal.

<details><summary>Brief (verbatim)</summary>

- (define (install-polar-package) ;; internal procedures (define (magnitude z) (car z)) (define (angle z) (cdr z)) (define (make-from-mag-ang r a) (cons r a)) (define (real-part z) (* (magnitude z) (cos (angle z)))) (define (imag-part z) (* (magnitude z) (sin (angle z)))) (define (make-from-real-imag x y) (cons (sqrt (+ (square x) (square y))) (atan y x))) ;; interface to the rest of the system (define (tag x) (attach-tag 'polar x)) (put 'real-part '(polar) real-part) (put 'imag-part '(polar) imag-part) (put 'magnitude '(polar) magnitude) (put 'angle '(polar) angle) (put 'make-from-real-imag 'polar (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'polar (lambda (r a) (tag (make-from-mag-ang r a)))) 'done)

</details>

<details><summary>Full source</summary>

(define ([[install]]-polar-package)

  ;; internal [[procedures]]

  (define (magnitude z) (car z))

  (define ([[angle]] z) (cdr z))

  (define ([[make-from-mag-ang]] r a) ([[cons]] r a))

  (define ([[real-part]] z)

    (* (magnitude z) (cos ([[angle]] z))))

  (define ([[imag-part]] z)

    (* (magnitude z) (sin ([[angle]] z))))

  (define ([[make-from-real-imag]] x y)

    ([[cons]] ([[sqrt]] (+ (square x) (square y)))

          (atan y x)))

  ;; interface to the rest of the system

  (define (tag x) ([[attach-tag]] 'polar x))

  (put '[[real-part]] '(polar) [[real-part]])

  (put '[[imag-part]] '(polar) [[imag-part]])

  (put 'magnitude '(polar) magnitude)

  (put '[[angle]] '(polar) [[angle]])

  (put '[[make-from-real-imag]] 'polar

       (lambda (x y) (tag ([[make-from-real-imag]] x y))))

  (put '[[make-from-mag-ang]] 'polar

       (lambda (r a) (tag ([[make-from-mag-ang]] r a))))

  'done)

</details>

```scheme
(define (install-polar-package)

  ;; internal procedures

  (define (magnitude z) (car z))

  (define (angle z) (cdr z))

  (define (make-from-mag-ang r a) (cons r a))

  (define (real-part z)

    (* (magnitude z) (cos (angle z))))

  (define (imag-part z)

    (* (magnitude z) (sin (angle z))))

  (define (make-from-real-imag x y)

    (cons (sqrt (+ (square x) (square y)))

          (atan y x)))

  ;; interface to the rest of the system

  (define (tag x) (attach-tag 'polar x))

  (put 'real-part '(polar) real-part)

  (put 'imag-part '(polar) imag-part)

  (put 'magnitude '(polar) magnitude)

  (put 'angle '(polar) angle)

  (put 'make-from-real-imag 'polar

       (lambda (x y) (tag (make-from-real-imag x y))))

  (put 'make-from-mag-ang 'polar

       (lambda (r a) (tag (make-from-mag-ang r a))))

  'done)
```

<!-- uri: book://sicp/ch2/sec2.4.3/p15 -->

## 2.4.3 · Even though Ben

> [!summary] Takeaway
> Even though Ben and Alyssa both still use their original procedures defined with the same names as each other's (e.g., real-part ), these definitions are now internal to different procedures (see section 1.1.8 ), so there is no name conflict.

**Key:** Even though Ben and Alyssa both still use their original procedures defined with the same names as each other's (e.g., real-part ), these definitions are now internal to different procedures (see section 1.1.8 ), so there is no name conflict. The source illustrates even though ben.

<details><summary>Brief (verbatim)</summary>

- Even though Ben and Alyssa both still use their original procedures defined with the same names as each other's (e.g., real-part ), these definitions are now internal to different procedures (see section 1.1.8 ), so there is no name conflict.

</details>

<details><summary>Full source</summary>

[[Even]] though [[Ben]] [[and]] [[Alyssa]] [[both]] still [[use]] [[their]] original [[procedures]]
defined with the same names as each other's (e.g., [[real-part]] ), these
[[definitions]] [[are]] now internal to different [[procedures]] ([[see]]
[[section]] 1.1.8 ), so there is no name
conflict.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p16 -->

## 2.4.3 · The complex-arithmetic selectors

> [!summary] Takeaway
> The complex-arithmetic selectors access the table by means of a general “operation” procedure called apply-generic , which applies a generic operation to some arguments.

**Key:** The complex-arithmetic selectors access the table by means of a general “operation” procedure called apply-generic , which applies a generic operation to some arguments. Apply-generic looks in the table under the name of the operation and the types of the arguments and applies the resulting procedure if one is present: 47

<details><summary>Brief (verbatim)</summary>

- The complex-arithmetic selectors access the table by means of a general “operation” procedure called apply-generic , which applies a generic operation to some arguments.
- Apply-generic looks in the table under the name of the operation and the types of the arguments and applies the resulting procedure if one is present: 47

</details>

<details><summary>Full source</summary>

The [[complex-arithmetic]] selectors access the table by means of a
general “operation” procedure called [[apply-generic]] , which
applies a generic operation to some arguments. [[Apply-generic]] looks in the table under the name of the operation [[and]] the types of the
arguments [[and]] applies the resulting procedure if [[one]] is present: 47

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p17 -->

## 2.4.3 · define (apply-generic op

> [!summary] Takeaway
> (define (apply-generic op . args) (let ((type-tags (map type-tag args))) (let ((proc (get op type-tags))) (if proc (apply proc (map contents args)) (error "No method for these types -- APPLY-GENERIC" (list op type-tags))))))

**Key:** (define (apply-generic op . args) (let ((type-tags (map type-tag args))) (let ((proc (get op type-tags))) (if proc (apply proc (map contents args)) (error "No method for these types -- APPLY-GENERIC" (list op type-tags)))))) The source illustrates define (apply-generic op.

<details><summary>Brief (verbatim)</summary>

- (define (apply-generic op . args) (let ((type-tags (map type-tag args))) (let ((proc (get op type-tags))) (if proc (apply proc (map contents args)) (error "No method for these types -- APPLY-GENERIC" (list op type-tags))))))

</details>

<details><summary>Full source</summary>

(define ([[apply-generic]] op . args)

  ([[let]] (([[type]]-tags ([[map]] [[type-tag]] args)))

    ([[let]] ((proc ([[get]] op [[type]]-tags)))

      (if proc

          ([[apply]] proc ([[map]] [[contents]] args))

          ([[error]]

            "No method for these types -- [[APPLY-GENERIC]]"

            ([[list]] op [[type]]-tags))))))

</details>

```scheme
(define (apply-generic op . args)

  (let ((type-tags (map type-tag args)))

    (let ((proc (get op type-tags)))

      (if proc

          (apply proc (map contents args))

          (error

            "No method for these types -- APPLY-GENERIC"

            (list op type-tags))))))
```

<!-- uri: book://sicp/ch2/sec2.4.3/p18 -->

## 2.4.3 · Using apply-generic , we

> [!summary] Takeaway
> Using apply-generic , we can define our generic selectors as follows:

**Key:** Using apply-generic , we can define our generic selectors as follows: The source illustrates using apply-generic , we.

<details><summary>Brief (verbatim)</summary>

- Using apply-generic , we can define our generic selectors as follows:

</details>

<details><summary>Full source</summary>

[[Using]] [[apply-generic]] , we can define [[our]] generic selectors as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p19 -->

## 2.4.3 · define (real-part z

> [!summary] Takeaway
> (define (real-part z) (apply-generic 'real-part z)) (define (imag-part z) (apply-generic 'imag-part z)) (define (magnitude z) (apply-generic 'magnitude z)) (define (angle z) (apply-generic 'angle z))

**Key:** (define (real-part z) (apply-generic 'real-part z)) (define (imag-part z) (apply-generic 'imag-part z)) (define (magnitude z) (apply-generic 'magnitude z)) (define (angle z) (apply-generic 'angle z)) The source illustrates define (real-part z.

<details><summary>Brief (verbatim)</summary>

- (define (real-part z) (apply-generic 'real-part z)) (define (imag-part z) (apply-generic 'imag-part z)) (define (magnitude z) (apply-generic 'magnitude z)) (define (angle z) (apply-generic 'angle z))

</details>

<details><summary>Full source</summary>

(define ([[real-part]] z) ([[apply-generic]] '[[real-part]] z))
(define ([[imag-part]] z) ([[apply-generic]] '[[imag-part]] z))
(define (magnitude z) ([[apply-generic]] 'magnitude z))
(define ([[angle]] z) ([[apply-generic]] '[[angle]] z))

</details>

```scheme
(define (real-part z) (apply-generic 'real-part z))
(define (imag-part z) (apply-generic 'imag-part z))
(define (magnitude z) (apply-generic 'magnitude z))
(define (angle z) (apply-generic 'angle z))
```

<!-- uri: book://sicp/ch2/sec2.4.3/p20 -->

## 2.4.3 · Observe that these

> [!summary] Takeaway
> Observe that these do not change at all if a new representation is added to the system.

**Key:** Observe that these do not change at all if a new representation is added to the system. The source illustrates observe that these.

<details><summary>Brief (verbatim)</summary>

- Observe that these do not change at all if a new representation is added to the system.

</details>

<details><summary>Full source</summary>

Observe that these do not [[change]] at all if a new representation is
added to the system.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p21 -->

## 2.4.3 · We can also

> [!summary] Takeaway
> We can also extract from the table the constructors to be used by the programs external to the packages in making complex numbers from real and imaginary parts and from magnitudes and angles.

**Key:** We can also extract from the table the constructors to be used by the programs external to the packages in making complex numbers from real and imaginary parts and from magnitudes and angles. As in section 2.4.2 , we construct rectangular numbers whenever we have real and imaginary parts, and polar numbers whenever we have magnitudes and angles:

<details><summary>Brief (verbatim)</summary>

- We can also extract from the table the constructors to be used by the programs external to the packages in making complex numbers from real and imaginary parts and from magnitudes and angles.
- As in section 2.4.2 , we construct rectangular numbers whenever we have real and imaginary parts, and polar numbers whenever we have magnitudes and angles:

</details>

<details><summary>Full source</summary>

We can also extract from the table the
constructors to be used by the [[programs]] external to the packages in
making complex [[numbers]] from real [[and]] imaginary parts [[and]] from
magnitudes [[and]] angles.
As in [[section]] 2.4.2 , we
construct rectangular [[numbers]] whenever we have real [[and]]
imaginary parts, [[and]] polar [[numbers]] whenever we have magnitudes [[and]] angles:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p22 -->

## 2.4.3 · define (make-from-real-imag x

> [!summary] Takeaway
> (define (make-from-real-imag x y) ((get 'make-from-real-imag 'rectangular) x y)) (define (make-from-mag-ang r a) ((get 'make-from-mag-ang 'polar) r a))

**Key:** (define (make-from-real-imag x y) ((get 'make-from-real-imag 'rectangular) x y)) (define (make-from-mag-ang r a) ((get 'make-from-mag-ang 'polar) r a)) The source illustrates define (make-from-real-imag x.

<details><summary>Brief (verbatim)</summary>

- (define (make-from-real-imag x y) ((get 'make-from-real-imag 'rectangular) x y)) (define (make-from-mag-ang r a) ((get 'make-from-mag-ang 'polar) r a))

</details>

<details><summary>Full source</summary>

(define ([[make-from-real-imag]] x y)

  (([[get]] '[[make-from-real-imag]] 'rectangular) x y))
(define ([[make-from-mag-ang]] r a)

  (([[get]] '[[make-from-mag-ang]] 'polar) r a))

</details>

```scheme
(define (make-from-real-imag x y)

  ((get 'make-from-real-imag 'rectangular) x y))
(define (make-from-mag-ang r a)

  ((get 'make-from-mag-ang 'polar) r a))
```

<!-- uri: book://sicp/ch2/sec2.4.3/p23 -->

## 2.4.3 · Exercise 2.73

> [!summary] Takeaway
> Exercise 2.73.

**Key:** Exercise 2.73. Section 2.3.2 described a program that performs symbolic differentiation:

<details><summary>Brief (verbatim)</summary>

- Exercise 2.73.
- Section 2.3.2 described a program that performs symbolic differentiation:

</details>

<details><summary>Full source</summary>

Exercise 2.73. [[Section]] 2.3.2 described a program that
performs symbolic [[differentiation]]:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p24 -->

## 2.4.3 · define (deriv exp

> [!summary] Takeaway
> (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) ((sum? exp) (make-sum (deriv (addend exp) var) (deriv (augend exp) var))) ((product? exp) (make-sum (make-product (multiplier exp) (deriv (multiplicand exp) var)) (make-product (deriv (multiplier exp) var) (multiplicand exp)))) <more rules can be added here> (else (error "unknown expression type -- DERIV" exp))))

**Key:** (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) ((sum? exp) (make-sum (deriv (addend exp) var) (deriv (augend exp) var))) ((product? exp) (make-sum (make-product (multiplier exp) (deriv (multiplicand exp) var)) (make-product (deriv (multiplier exp) var) (multiplicand exp)))) <more rules can be added here> (else (error "unknown expression type -- DERIV" exp)))) The source illustrates define (deriv exp.

<details><summary>Brief (verbatim)</summary>

- (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) ((sum? exp) (make-sum (deriv (addend exp) var) (deriv (augend exp) var))) ((product? exp) (make-sum (make-product (multiplier exp) (deriv (multiplicand exp) var)) (make-product (deriv (multiplier exp) var) (multiplicand exp)))) <more rules can be added here> (else (error "unknown expression type -- DERIV" exp))))

</details>

<details><summary>Full source</summary>

(define ([[deriv]] [[exp]] var)

  (cond ((number? [[exp]]) 0)

        ((variable? [[exp]]) (if ([[same-variable]]? [[exp]] var) 1 0))

        ((sum? [[exp]])

         ([[make-sum]] ([[deriv]] (addend [[exp]]) var)

                   ([[deriv]] (augend [[exp]]) var)))

        ((product? [[exp]])

         ([[make-sum]]

           ([[make-product]] (multiplier [[exp]])

                         ([[deriv]] (multiplicand [[exp]]) var))

           ([[make-product]] ([[deriv]] (multiplier [[exp]]) var)

                         (multiplicand [[exp]]))))

        <more [[rules]] can be added [[here]]>

        ([[else]] ([[error]] "unknown expression [[type]] -- [[DERIV]]" [[exp]]))))

</details>

```scheme
(define (deriv exp var)

  (cond ((number? exp) 0)

        ((variable? exp) (if (same-variable? exp var) 1 0))

        ((sum? exp)

         (make-sum (deriv (addend exp) var)

                   (deriv (augend exp) var)))

        ((product? exp)

         (make-sum

           (make-product (multiplier exp)

                         (deriv (multiplicand exp) var))

           (make-product (deriv (multiplier exp) var)

                         (multiplicand exp))))

        <more rules can be added here>

        (else (error "unknown expression type -- DERIV" exp))))
```

<!-- uri: book://sicp/ch2/sec2.4.3/p25 -->

## 2.4.3 · We can regard

> [!summary] Takeaway
> We can regard this program as performing a dispatch on the type of the expression to be differentiated.

**Key:** We can regard this program as performing a dispatch on the type of the expression to be differentiated. In this situation the “type tag” of the datum is the algebraic operator symbol (such as + ) and the operation being performed is deriv .

<details><summary>Brief (verbatim)</summary>

- We can regard this program as performing a dispatch on the type of the expression to be differentiated.
- In this situation the “type tag” of the datum is the algebraic operator symbol (such as + ) and the operation being performed is deriv .

</details>

<details><summary>Full source</summary>

We can regard this program as performing a dispatch on the [[type]] of the
expression to be differentiated.  In this situation the “[[type]] tag” of the
datum is the [[algebraic]] operator symbol (such as + ) [[and]] the
operation being performed is [[deriv]] .  We can transform this
program into [[data-directed]] style by rewriting the basic derivative
procedure as

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p26 -->

## 2.4.3 · define (deriv exp

> [!summary] Takeaway
> (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) (else ((get 'deriv (operator exp)) (operands exp) var)))) (define (operator exp) (car exp)) (define (operands exp) (cdr exp))

**Key:** (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) (else ((get 'deriv (operator exp)) (operands exp) var)))) (define (operator exp) (car exp)) (define (operands exp) (cdr exp)) The source illustrates define (deriv exp.

<details><summary>Brief (verbatim)</summary>

- (define (deriv exp var) (cond ((number? exp) 0) ((variable? exp) (if (same-variable? exp var) 1 0)) (else ((get 'deriv (operator exp)) (operands exp) var)))) (define (operator exp) (car exp)) (define (operands exp) (cdr exp))

</details>

<details><summary>Full source</summary>

(define ([[deriv]] [[exp]] var)

   (cond ((number? [[exp]]) 0)

         ((variable? [[exp]]) (if ([[same-variable]]? [[exp]] var) 1 0))

         ([[else]] (([[get]] '[[deriv]] (operator [[exp]])) (operands [[exp]])

                                            var))))

(define (operator [[exp]]) (car [[exp]]))

(define (operands [[exp]]) (cdr [[exp]]))

</details>

```scheme
(define (deriv exp var)

   (cond ((number? exp) 0)

         ((variable? exp) (if (same-variable? exp var) 1 0))

         (else ((get 'deriv (operator exp)) (operands exp)

                                            var))))

(define (operator exp) (car exp))

(define (operands exp) (cdr exp))
```

<!-- uri: book://sicp/ch2/sec2.4.3/p27 -->

## 2.4.3 · Explain what was

> [!summary] Takeaway
> Explain what was done above.

**Key:** Explain what was done above. Why can't we assimilate the predicates number? and same-variable? into the data-directed dispatch?

<details><summary>Brief (verbatim)</summary>

- Explain what was done above.
- Why can't we assimilate the predicates number? and same-variable? into the data-directed dispatch?

</details>

<details><summary>Full source</summary>

a.  [[Explain]] what was done above.
[[Why]] can't we assimilate the predicates number? [[and]] [[same-variable]]? into the [[data-directed]] dispatch?

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p28 -->

## 2.4.3 · Write the procedures

> [!summary] Takeaway
> Write the procedures for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above.

**Key:** Write the procedures for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above. The source illustrates write the procedures.

<details><summary>Brief (verbatim)</summary>

- Write the procedures for derivatives of sums and products, and the auxiliary code required to install them in the table used by the program above.

</details>

<details><summary>Full source</summary>

b.  [[Write]] the [[procedures]] for derivatives of sums [[and]] products, [[and]] the
auxiliary code required to [[install]] them in the table used by the
program above.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p29 -->

## 2.4.3 · Choose any additional

> [!summary] Takeaway
> Choose any additional differentiation rule that you like, such as the one for exponents (exercise 2.56 ), and install it in this data-directed system.

**Key:** Choose any additional differentiation rule that you like, such as the one for exponents (exercise 2.56 ), and install it in this data-directed system. The source illustrates choose any additional.

<details><summary>Brief (verbatim)</summary>

- Choose any additional differentiation rule that you like, such as the one for exponents (exercise 2.56 ), and install it in this data-directed system.

</details>

<details><summary>Full source</summary>

c.  [[Choose]] [[any]] [[additional]] [[differentiation]] [[rule]] that [[you]] [[like]], such as
the [[one]] for exponents (exercise 2.56 ),
[[and]] [[install]] it in this [[data-directed]] system.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p30 -->

## 2.4.3 · In this simple

> [!summary] Takeaway
> In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together.

**Key:** In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together. Suppose, however, we indexed the procedures in the opposite way, so that the dispatch line in deriv looked like

<details><summary>Brief (verbatim)</summary>

- In this simple algebraic manipulator the type of an expression is the algebraic operator that binds it together.
- Suppose, however, we indexed the procedures in the opposite way, so that the dispatch line in deriv looked like

</details>

<details><summary>Full source</summary>

d.  In this simple [[algebraic]] manipulator the [[type]] of an expression is
the [[algebraic]] operator that binds it together.  [[Suppose]], however, we
indexed the [[procedures]] in the opposite way, so that the dispatch line
in [[deriv]] looked [[like]]

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p31 -->

## 2.4.3 · get (operator exp

> [!summary] Takeaway
> ((get (operator exp) 'deriv) (operands exp) var)

**Key:** ((get (operator exp) 'deriv) (operands exp) var) The source illustrates get (operator exp.

<details><summary>Brief (verbatim)</summary>

- ((get (operator exp) 'deriv) (operands exp) var)

</details>

<details><summary>Full source</summary>

(([[get]] (operator [[exp]]) '[[deriv]]) (operands [[exp]]) var)

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p32 -->

## 2.4.3 · What corresponding changes

> [!summary] Takeaway
> What corresponding changes to the derivative system are required?

**Key:** What corresponding changes to the derivative system are required? The source illustrates what corresponding changes.

<details><summary>Brief (verbatim)</summary>

- What corresponding changes to the derivative system are required?

</details>

<details><summary>Full source</summary>

What corresponding changes to the derivative system [[are]] required?

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p33 -->

## 2.4.3 · Exercise 2.74

> [!summary] Takeaway
> Exercise 2.74.

**Key:** Exercise 2.74. Insatiable Enterprises, Inc., is a highly decentralized conglomerate company consisting of a large number of independent divisions located all over the world.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.74.
- Insatiable Enterprises, Inc., is a highly decentralized conglomerate company consisting of a large number of independent divisions located all over the world.

</details>

<details><summary>Full source</summary>

Exercise 2.74. [[Insatiable]] Enterprises, [[Inc]]., is a highly decentralized conglomerate
company consisting of a large number of independent divisions located
all over the world.  The company's [[computer]] facilities have [[just]] been
interconnected by means of a clever network-interfacing [[scheme]] that
makes the entire network appear to [[any]] user to be a single [[computer]].
[[Insatiable]]'s president, in her first attempt to exploit the ability of
the network to extract administrative information from [[division]] files,
is dismayed to discover that, [[although]] all the [[division]] files have
been implemented as [[data]] structures in [[Scheme]], the particular [[data]]
structure used varies from [[division]] to [[division]].  A meeting of
[[division]] managers is hastily called to search for a strategy to
integrate the files that will satisfy headquarters' needs while
[[preserving]] the existing autonomy of the divisions.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p34 -->

## 2.4.3 · Show how such

> [!summary] Takeaway
> Show how such a strategy can be implemented with data-directed programming.

**Key:** Show how such a strategy can be implemented with data-directed programming. As an example, suppose that each division's personnel records consist of a single file, which contains a set of records keyed on employees' names.

<details><summary>Brief (verbatim)</summary>

- Show how such a strategy can be implemented with data-directed programming.
- As an example, suppose that each division's personnel records consist of a single file, which contains a set of records keyed on employees' names.

</details>

<details><summary>Full source</summary>

[[Show]] [[how]] such a strategy can be implemented with [[data-directed]]
programming.  As an example, [[suppose]] that each [[division]]'s personnel
records consist of a single file, which contains a set of records
keyed on employees' names.  The structure of the set varies from
[[division]] to [[division]].  [[Furthermore]], each employee's [[record]] is itself a
set (structured differently from [[division]] to [[division]]) that contains
information keyed under identifiers such as [[address]] [[and]] salary .  In particular:

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p35 -->

## 2.4.3 · Implement for headquarters

> [!summary] Takeaway
> Implement for headquarters a get-record procedure that retrieves a specified employee's record from a specified personnel file.

**Key:** Implement for headquarters a get-record procedure that retrieves a specified employee's record from a specified personnel file. The procedure should be applicable to any division's file.

<details><summary>Brief (verbatim)</summary>

- Implement for headquarters a get-record procedure that retrieves a specified employee's record from a specified personnel file.
- The procedure should be applicable to any division's file.

</details>

<details><summary>Full source</summary>

a.  [[Implement]] for headquarters a [[get-record]] procedure that
retrieves a specified employee's [[record]] from a specified personnel
file.  The procedure should be applicable to [[any]] [[division]]'s file.
[[Explain]] [[how]] the individual divisions' files should be structured.  In
particular, what [[type]] information must be supplied?

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p36 -->

## 2.4.3 · Implement for headquarters

> [!summary] Takeaway
> Implement for headquarters a get-salary procedure that returns the salary information from a given employee's record from any division's personnel file.

**Key:** Implement for headquarters a get-salary procedure that returns the salary information from a given employee's record from any division's personnel file. How should the record be structured in order to make this operation work?

<details><summary>Brief (verbatim)</summary>

- Implement for headquarters a get-salary procedure that returns the salary information from a given employee's record from any division's personnel file.
- How should the record be structured in order to make this operation work?

</details>

<details><summary>Full source</summary>

b.  [[Implement]] for headquarters a [[get-salary]] procedure that
returns the salary information from a [[given]] employee's [[record]] from [[any]]
[[division]]'s personnel file.  [[How]] should the [[record]] be structured in
order to [[make]] this operation work?

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p37 -->

## 2.4.3 · Implement for headquarters

> [!summary] Takeaway
> Implement for headquarters a find-employee-record procedure.

**Key:** Implement for headquarters a find-employee-record procedure. This should search all the divisions' files for the record of a given employee and return the record.

<details><summary>Brief (verbatim)</summary>

- Implement for headquarters a find-employee-record procedure.
- This should search all the divisions' files for the record of a given employee and return the record.

</details>

<details><summary>Full source</summary>

c.  [[Implement]] for headquarters a [[find-employee-record]] procedure.
This should search all the divisions' files for the [[record]] of a [[given]]
employee [[and]] return the [[record]].  Assume that this procedure takes as
arguments an employee's name [[and]] a [[list]] of all the divisions' files.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p38 -->

## 2.4.3 · When Insatiable takes

> [!summary] Takeaway
> When Insatiable takes over a new company, what changes must be made in order to incorporate the new personnel information into the central system?

**Key:** When Insatiable takes over a new company, what changes must be made in order to incorporate the new personnel information into the central system? The source illustrates when insatiable takes.

<details><summary>Brief (verbatim)</summary>

- When Insatiable takes over a new company, what changes must be made in order to incorporate the new personnel information into the central system?

</details>

<details><summary>Full source</summary>

d.  When [[Insatiable]] takes over a new company, what changes must
be made in order to incorporate the new personnel information into the
central system?

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p39 -->

## 2.4.3 · The key idea

> [!summary] Takeaway
> The key idea of data-directed programming is to handle generic operations in programs by dealing explicitly with operation-and-type tables, such as the table in figure 2.22 .

**Key:** The key idea of data-directed programming is to handle generic operations in programs by dealing explicitly with operation-and-type tables, such as the table in figure 2.22 . The style of programming we used in section 2.4.2 organized the required dispatching on type by having each operation take care of its own dispatching.

<details><summary>Brief (verbatim)</summary>

- The key idea of data-directed programming is to handle generic operations in programs by dealing explicitly with operation-and-type tables, such as the table in figure 2.22 .
- The style of programming we used in section 2.4.2 organized the required dispatching on type by having each operation take care of its own dispatching.

</details>

<details><summary>Full source</summary>

The key idea of [[data-directed]] programming is to handle generic
operations in [[programs]] by [[dealing]] explicitly with [[operation-and-type]]
tables, such as the table in [[figure]] 2.22 .  The
style of programming we used in [[section]] 2.4.2 organized the required dispatching on [[type]] by [[having]] each operation
take care of [[its]] own dispatching.  In effect, this decomposes the
[[operation-and-type]] table into rows, with each generic operation
procedure [[representing]] a row of the table.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p40 -->

## 2.4.3 · An alternative implementation

> [!summary] Takeaway
> An alternative implementation strategy is to decompose the table into columns and, instead of using “intelligent operations” that dispatch on data types, to work with “intelligent data objects” that dispatch on operation names.

**Key:** An alternative implementation strategy is to decompose the table into columns and, instead of using “intelligent operations” that dispatch on data types, to work with “intelligent data objects” that dispatch on operation names. We can do this by arranging things so that a data object, such as a rectangular number, is represented as a procedure that takes as input the required operation name and performs the operation indicated.

<details><summary>Brief (verbatim)</summary>

- An alternative implementation strategy is to decompose the table into columns and, instead of using “intelligent operations” that dispatch on data types, to work with “intelligent data objects” that dispatch on operation names.
- We can do this by arranging things so that a data object, such as a rectangular number, is represented as a procedure that takes as input the required operation name and performs the operation indicated.

</details>

<details><summary>Full source</summary>

An alternative implementation strategy is to decompose the table into
columns [[and]], [[instead]] of [[using]] “intelligent operations” that dispatch
on [[data]] types, to work with “intelligent [[data]] [[objects]]” that dispatch
on operation names.  We can do this by arranging things so that a [[data]]
object, such as a rectangular number, is represented as a procedure
that takes as input the required operation name [[and]] performs the
operation indicated.  In such a discipline, [[make-from-real-imag]] could be written as

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p41 -->

## 2.4.3 · define (make-from-real-imag x

> [!summary] Takeaway
> (define (make-from-real-imag x y) (define (dispatch op) (cond ((eq? op 'real-part) x) ((eq? op 'imag-part) y) ((eq? op 'magnitude) (sqrt (+ (square x) (square y)))) ((eq? op 'angle) (atan y x)) (else (error "Unknown op -- MAKE-FROM-REAL-IMAG" op)))) dispatch)

**Key:** (define (make-from-real-imag x y) (define (dispatch op) (cond ((eq? op 'real-part) x) ((eq? op 'imag-part) y) ((eq? op 'magnitude) (sqrt (+ (square x) (square y)))) ((eq? op 'angle) (atan y x)) (else (error "Unknown op -- MAKE-FROM-REAL-IMAG" op)))) dispatch) The source illustrates define (make-from-real-imag x.

<details><summary>Brief (verbatim)</summary>

- (define (make-from-real-imag x y) (define (dispatch op) (cond ((eq? op 'real-part) x) ((eq? op 'imag-part) y) ((eq? op 'magnitude) (sqrt (+ (square x) (square y)))) ((eq? op 'angle) (atan y x)) (else (error "Unknown op -- MAKE-FROM-REAL-IMAG" op)))) dispatch)

</details>

<details><summary>Full source</summary>

(define ([[make-from-real-imag]] x y)

  (define (dispatch op)

    (cond ((eq? op '[[real-part]]) x)

          ((eq? op '[[imag-part]]) y)

          ((eq? op 'magnitude)

           ([[sqrt]] (+ (square x) (square y))))

          ((eq? op '[[angle]]) (atan y x))

          ([[else]]

           ([[error]] "Unknown op -- [[MAKE-FROM-REAL-IMAG]]" op))))

  dispatch)

</details>

```scheme
(define (make-from-real-imag x y)

  (define (dispatch op)

    (cond ((eq? op 'real-part) x)

          ((eq? op 'imag-part) y)

          ((eq? op 'magnitude)

           (sqrt (+ (square x) (square y))))

          ((eq? op 'angle) (atan y x))

          (else

           (error "Unknown op -- MAKE-FROM-REAL-IMAG" op))))

  dispatch)
```

<!-- uri: book://sicp/ch2/sec2.4.3/p42 -->

## 2.4.3 · The corresponding apply-generic

> [!summary] Takeaway
> The corresponding apply-generic procedure, which applies a generic operation to an argument, now simply feeds the operation's name to the data object and lets the object do the work: 48

**Key:** The corresponding apply-generic procedure, which applies a generic operation to an argument, now simply feeds the operation's name to the data object and lets the object do the work: 48 The source illustrates the corresponding apply-generic.

<details><summary>Brief (verbatim)</summary>

- The corresponding apply-generic procedure, which applies a generic operation to an argument, now simply feeds the operation's name to the data object and lets the object do the work: 48

</details>

<details><summary>Full source</summary>

The corresponding [[apply-generic]] procedure, which applies a
generic operation to an [[argument]], now simply feeds the operation's
name to the [[data]] object [[and]] lets the object do the work: 48

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p43 -->

## 2.4.3 · define (apply-generic op

> [!summary] Takeaway
> (define (apply-generic op arg) (arg op))

**Key:** (define (apply-generic op arg) (arg op)) The source illustrates define (apply-generic op.

<details><summary>Brief (verbatim)</summary>

- (define (apply-generic op arg) (arg op))

</details>

<details><summary>Full source</summary>

(define ([[apply-generic]] op arg) (arg op))

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p44 -->

## 2.4.3 · Note that the

> [!summary] Takeaway
> Note that the value returned by make-from-real-imag is a procedure – the internal dispatch procedure.

**Key:** Note that the value returned by make-from-real-imag is a procedure – the internal dispatch procedure. This is the procedure that is invoked when apply-generic requests an operation to be performed.

<details><summary>Brief (verbatim)</summary>

- Note that the value returned by make-from-real-imag is a procedure – the internal dispatch procedure.
- This is the procedure that is invoked when apply-generic requests an operation to be performed.

</details>

<details><summary>Full source</summary>

[[Note]] that the value returned by [[make-from-real-imag]] is a
procedure – the internal dispatch procedure.  This is the
procedure that is invoked when [[apply-generic]] requests an operation to
be performed.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p45 -->

## 2.4.3 · This style of

> [!summary] Takeaway
> This style of programming is called message passing .

**Key:** This style of programming is called message passing . The name comes from the image that a data object is an entity that receives the requested operation name as a “message.” We have already seen an example of message passing in section 2.1.3 , where we saw how cons , car , and cdr could be defined with no data objects but only procedures.

<details><summary>Brief (verbatim)</summary>

- This style of programming is called message passing .
- The name comes from the image that a data object is an entity that receives the requested operation name as a “message.” We have already seen an example of message passing in section 2.1.3 , where we saw how cons , car , and cdr could be defined with no data objects but only procedures.

</details>

<details><summary>Full source</summary>

This style of programming is called message passing .  The name
comes from the image that a [[data]] object is an entity that receives the
requested operation name as a “message.”  We have [[already]] seen an
example of message passing in [[section]] 2.1.3 , where we saw
[[how]] [[cons]] , car , [[and]] cdr could be defined with no [[data]]
[[objects]] [[but]] only [[procedures]].  [[Here]] we [[see]] that message passing is not
a mathematical trick [[but]] a useful technique for organizing systems
with generic operations.  In the remainder of this chapter we will
continue to [[use]] [[data-directed]] programming, [[rather]] than message
passing, to discuss generic arithmetic operations.  In chapter 3 we
will return to message passing, [[and]] we will [[see]] that it can be a
powerful tool for structuring [[simulation]] [[programs]].

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p46 -->

## 2.4.3 · Exercise 2.75

> [!summary] Takeaway
> Exercise 2.75.

**Key:** Exercise 2.75. Implement the constructor make-from-mag-ang in message-passing style.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.75.
- Implement the constructor make-from-mag-ang in message-passing style.

</details>

<details><summary>Full source</summary>

Exercise 2.75. [[Implement]] the constructor [[make-from-mag-ang]] in [[message-passing]] style.
This procedure should be analogous to the [[make-from-real-imag]] procedure [[given]] above.

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p47 -->

## 2.4.3 · Exercise 2.76

> [!summary] Takeaway
> Exercise 2.76.

**Key:** Exercise 2.76. As a large system with generic operations evolves, new types of data objects or new operations may be needed.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.76.
- As a large system with generic operations evolves, new types of data objects or new operations may be needed.

</details>

<details><summary>Full source</summary>

Exercise 2.76. As a large system with generic operations evolves, new types of [[data]]
[[objects]] or new operations may be needed.  For each of the three
strategies – generic operations with [[explicit]] dispatch, [[data-directed]]
style, [[and]] [[message-passing-style]] – [[describe]] the changes that must be
made to a system in order to [[add]] new types or new operations.  Which
organization would be most appropriate for a system in which new types
must [[often]] be added?  Which would be most appropriate for a system in
which new operations must [[often]] be added?

</details>

<!-- uri: book://sicp/ch2/sec2.4.3/p48 -->

## 2.4.3 · 43 In actual

> [!summary] Takeaway
> 43 In actual computational systems, rectangular form is preferable to polar form most of the time because of roundoff errors in conversion between rectangular and polar form.

**Key:** 43 In actual computational systems, rectangular form is preferable to polar form most of the time because of roundoff errors in conversion between rectangular and polar form. This is why the complex-number example is unrealistic.

<details><summary>Brief (verbatim)</summary>

- 43 In actual computational systems, rectangular form is preferable to polar form most of the time because of roundoff errors in conversion between rectangular and polar form.
- This is why the complex-number example is unrealistic.

</details>

<details><summary>Full source</summary>

43 In actual [[computational]] systems, rectangular form is
preferable to polar form most of the time because of roundoff [[errors]]
in conversion between rectangular [[and]] polar form.  This is [[why]] the
[[complex-number]] example is unrealistic.  [[Nevertheless]], it provides a
clear illustration of the [[design]] of a system [[using]] generic operations
[[and]] a good [[introduction]] to the more substantial systems to be
developed later in this chapter. 44 The arctangent function referred to [[here]], computed by [[Scheme]]'s atan procedure,
is defined so as to take [[two]] arguments y [[and]] x [[and]] to return
the [[angle]] whose tangent is y / x .  The signs of the arguments
[[determine]] the quadrant of the [[angle]]. 45 We [[use]] the [[list]] (rectangular) [[rather]] than the symbol rectangular to allow for the possibility
of operations with multiple arguments, not all of the same
[[type]]. 46 The
[[type]] the constructors [[are]] installed under needn't be a [[list]] because
a constructor is always used to [[make]] an object of [[one]] particular
[[type]]. 47 [[Apply-generic]] uses the [[dotted-tail]] notation described in
exercise 2.20 , because different generic operations
may take different [[numbers]] of arguments.  In [[apply-generic]] , op has as [[its]] value the first [[argument]] to [[apply-generic]] [[and]] args has as [[its]] value a [[list]] of the remaining arguments. [[Apply-generic]] also uses the primitive procedure [[apply]] ,
which takes [[two]] arguments, a procedure [[and]] a [[list]]. [[Apply]] applies the procedure, [[using]] the [[elements]] in the [[list]] as arguments.
For example, ([[apply]] + ([[list]] 1 2 3 4)) returns 10. 48 [[One]]
limitation of this organization is it permits only generic [[procedures]]
of [[one]] [[argument]].

</details>

<!-- uri: book://sicp/ch2/sec2.5/p1 -->

## 2.5 · In the previous

> [!summary] Takeaway
> In the previous section, we saw how to design systems in which data objects can be represented in more than one way.

**Key:** In the previous section, we saw how to design systems in which data objects can be represented in more than one way. The key idea is to link the code that specifies the data operations to the several representations by means of generic interface procedures.

<details><summary>Brief (verbatim)</summary>

- In the previous section, we saw how to design systems in which data objects can be represented in more than one way.
- The key idea is to link the code that specifies the data operations to the several representations by means of generic interface procedures.

</details>

<details><summary>Full source</summary>

In the previous [[section]], we saw [[how]] to [[design]] systems in which [[data]]
[[objects]] can be represented in more than [[one]] way.  The key idea is to
link the code that specifies the [[data]] operations to the several
representations by means of generic interface [[procedures]].  Now we will
[[see]] [[how]] to [[use]] this same idea not only to define operations that [[are]]
generic over different representations [[but]] also to define operations
that [[are]] generic over different kinds of arguments.  We have [[already]]
seen several different packages of arithmetic operations: the primitive
arithmetic ( + , - , * , / ) built into [[our]]
language, the [[rational-number]] arithmetic ( [[add-rat]] , [[sub-rat]] , mul-rat , [[div-rat]] ) of
[[section]] 2.1.1 , [[and]] the [[complex-number]] arithmetic that we
implemented in [[section]] 2.4.3 .  We will now [[use]]
[[data-directed]] techniques to construct a package of arithmetic
operations that incorporates all the arithmetic packages we have [[already]]
constructed.

</details>

<!-- uri: book://sicp/ch2/sec2.5/p2 -->

## 2.5 · Figure 2.23

> [!summary] Takeaway
> Figure 2.23 shows the structure of the system we shall build.

**Key:** Figure 2.23 shows the structure of the system we shall build. Notice the abstraction barriers.

<details><summary>Brief (verbatim)</summary>

- Figure 2.23 shows the structure of the system we shall build.
- Notice the abstraction barriers.

</details>

<details><summary>Full source</summary>

[[Figure]] 2.23 shows the structure of the system we
shall [[build]].  Notice the abstraction barriers.  From the perspective
of someone [[using]] “[[numbers]],” there is a single procedure [[add]] that operates on [[whatever]] [[numbers]] [[are]] supplied. [[Add]] is [[part]] of
a generic interface that allows the separate ordinary-arithmetic,
rational-arithmetic, [[and]] [[complex-arithmetic]] packages to be accessed
uniformly by [[programs]] that [[use]] [[numbers]].  [[Any]] individual arithmetic
package (such as the complex package) may itself be accessed through
generic [[procedures]] (such as [[add-complex]] ) that combine packages
designed for different representations (such as rectangular [[and]]
polar).  [[Moreover]], the structure of the system is additive, so
that [[one]] can [[design]] the individual arithmetic packages separately [[and]]
combine them to [[produce]] a generic arithmetic system.

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p1 -->

## 2.5.1 · The task of

> [!summary] Takeaway
> The task of designing generic arithmetic operations is analogous to that of designing the generic complex-number operations.

**Key:** The task of designing generic arithmetic operations is analogous to that of designing the generic complex-number operations. We would like, for instance, to have a generic addition procedure add that acts like ordinary primitive addition + on ordinary numbers, like add-rat on rational numbers, and like add-complex on complex numbers.

<details><summary>Brief (verbatim)</summary>

- The task of designing generic arithmetic operations is analogous to that of designing the generic complex-number operations.
- We would like, for instance, to have a generic addition procedure add that acts like ordinary primitive addition + on ordinary numbers, like add-rat on rational numbers, and like add-complex on complex numbers.

</details>

<details><summary>Full source</summary>

The task of designing generic arithmetic operations is analogous to
that of designing the generic [[complex-number]] operations.  We would
[[like]], for instance, to have a generic [[addition]] procedure [[add]] that
acts [[like]] ordinary primitive [[addition]] + on ordinary [[numbers]],
[[like]] [[add-rat]] on rational [[numbers]], [[and]] [[like]] [[add-complex]] on
complex [[numbers]].  We can [[implement]] [[add]] , [[and]] the other generic
arithmetic operations, by following the same strategy we used in
[[section]] 2.4.3 to [[implement]] the generic selectors for
complex [[numbers]].  We will attach a [[type]] tag to each kind of
number [[and]] cause the generic procedure to dispatch to an appropriate
package [[according]] to the [[data]] [[type]] of [[its]] arguments.

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p2 -->

## 2.5.1 · The generic arithmetic

> [!summary] Takeaway
> The generic arithmetic procedures are defined as follows:

**Key:** The generic arithmetic procedures are defined as follows: The source illustrates the generic arithmetic.

<details><summary>Brief (verbatim)</summary>

- The generic arithmetic procedures are defined as follows:

</details>

<details><summary>Full source</summary>

The generic arithmetic [[procedures]] [[are]] defined as follows:

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p3 -->

## 2.5.1 · define (add x

> [!summary] Takeaway
> (define (add x y) (apply-generic 'add x y)) (define (sub x y) (apply-generic 'sub x y)) (define (mul x y) (apply-generic 'mul x y)) (define (div x y) (apply-generic 'div x y))

**Key:** (define (add x y) (apply-generic 'add x y)) (define (sub x y) (apply-generic 'sub x y)) (define (mul x y) (apply-generic 'mul x y)) (define (div x y) (apply-generic 'div x y)) The source illustrates define (add x.

<details><summary>Brief (verbatim)</summary>

- (define (add x y) (apply-generic 'add x y)) (define (sub x y) (apply-generic 'sub x y)) (define (mul x y) (apply-generic 'mul x y)) (define (div x y) (apply-generic 'div x y))

</details>

<details><summary>Full source</summary>

(define ([[add]] x y) ([[apply-generic]] '[[add]] x y))
(define (sub x y) ([[apply-generic]] 'sub x y))
(define (mul x y) ([[apply-generic]] 'mul x y))
(define (div x y) ([[apply-generic]] 'div x y))

</details>

```scheme
(define (add x y) (apply-generic 'add x y))
(define (sub x y) (apply-generic 'sub x y))
(define (mul x y) (apply-generic 'mul x y))
(define (div x y) (apply-generic 'div x y))
```

<!-- uri: book://sicp/ch2/sec2.5.1/p4 -->

## 2.5.1 · We begin by

> [!summary] Takeaway
> We begin by installing a package for handling ordinary numbers, that is, the primitive numbers of our language.

**Key:** We begin by installing a package for handling ordinary numbers, that is, the primitive numbers of our language. We will tag these with the symbol scheme-number .

<details><summary>Brief (verbatim)</summary>

- We begin by installing a package for handling ordinary numbers, that is, the primitive numbers of our language.
- We will tag these with the symbol scheme-number .

</details>

<details><summary>Full source</summary>

We [[begin]] by installing a package for handling ordinary [[numbers]],
that is, the primitive [[numbers]] of [[our]] language.  We will tag these
with the symbol [[scheme-number]] .  The arithmetic operations in this
package [[are]] the primitive arithmetic [[procedures]] (so there is no need to
define extra [[procedures]] to handle the untagged [[numbers]]).  [[Since]]
these operations each take [[two]] arguments, [[they]] [[are]] installed in the
table keyed by the [[list]] ([[scheme-number]] [[scheme-number]]) :

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p5 -->

## 2.5.1 · define (install-scheme-number-package) (define

> [!summary] Takeaway
> (define (install-scheme-number-package) (define (tag x) (attach-tag 'scheme-number x)) (put 'add '(scheme-number scheme-number) (lambda (x y) (tag (+ x y)))) (put 'sub '(scheme-number scheme-number) (lambda (x y) (tag (- x y)))) (put 'mul '(scheme-number scheme-number) (lambda (x y) (tag (* x y)))) (put 'div '(scheme-number scheme-number) (lambda (x y) (tag (/ x y)))) (put 'make 'scheme-number (lambda (x) (tag x))) 'done)

**Key:** (define (install-scheme-number-package) (define (tag x) (attach-tag 'scheme-number x)) (put 'add '(scheme-number scheme-number) (lambda (x y) (tag (+ x y)))) (put 'sub '(scheme-number scheme-number) (lambda (x y) (tag (- x y)))) (put 'mul '(scheme-number scheme-number) (lambda (x y) (tag (* x y)))) (put 'div '(scheme-number scheme-number) (lambda (x y) (tag (/ x y)))) (put 'make 'scheme-number (lambda (x) (tag x))) 'done) The source illustrates define (install-scheme-number-package) (define.

<details><summary>Brief (verbatim)</summary>

- (define (install-scheme-number-package) (define (tag x) (attach-tag 'scheme-number x)) (put 'add '(scheme-number scheme-number) (lambda (x y) (tag (+ x y)))) (put 'sub '(scheme-number scheme-number) (lambda (x y) (tag (- x y)))) (put 'mul '(scheme-number scheme-number) (lambda (x y) (tag (* x y)))) (put 'div '(scheme-number scheme-number) (lambda (x y) (tag (/ x y)))) (put 'make 'scheme-number (lambda (x) (tag x))) 'done)

</details>

<details><summary>Full source</summary>

(define ([[install-scheme-number-package]])

  (define (tag x)

    ([[attach-tag]] '[[scheme-number]] x))

  (put '[[add]] '([[scheme-number]] [[scheme-number]])

       (lambda (x y) (tag (+ x y))))

  (put 'sub '([[scheme-number]] [[scheme-number]])

       (lambda (x y) (tag (- x y))))

  (put 'mul '([[scheme-number]] [[scheme-number]])

       (lambda (x y) (tag (* x y))))

  (put 'div '([[scheme-number]] [[scheme-number]])

       (lambda (x y) (tag (/ x y))))

  (put '[[make]] '[[scheme-number]]

       (lambda (x) (tag x)))

  'done)

</details>

```scheme
(define (install-scheme-number-package)

  (define (tag x)

    (attach-tag 'scheme-number x))

  (put 'add '(scheme-number scheme-number)

       (lambda (x y) (tag (+ x y))))

  (put 'sub '(scheme-number scheme-number)

       (lambda (x y) (tag (- x y))))

  (put 'mul '(scheme-number scheme-number)

       (lambda (x y) (tag (* x y))))

  (put 'div '(scheme-number scheme-number)

       (lambda (x y) (tag (/ x y))))

  (put 'make 'scheme-number

       (lambda (x) (tag x)))

  'done)
```

<!-- uri: book://sicp/ch2/sec2.5.1/p6 -->

## 2.5.1 · Users of the

> [!summary] Takeaway
> Users of the Scheme-number package will create (tagged) ordinary numbers by means of the procedure:

**Key:** Users of the Scheme-number package will create (tagged) ordinary numbers by means of the procedure: The source illustrates users of the.

<details><summary>Brief (verbatim)</summary>

- Users of the Scheme-number package will create (tagged) ordinary numbers by means of the procedure:

</details>

<details><summary>Full source</summary>

[[Users]] of the [[Scheme-number]] package
will create (tagged) ordinary [[numbers]] by means of the procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p7 -->

## 2.5.1 · define (make-scheme-number n

> [!summary] Takeaway
> (define (make-scheme-number n) ((get 'make 'scheme-number) n))

**Key:** (define (make-scheme-number n) ((get 'make 'scheme-number) n)) The source illustrates define (make-scheme-number n.

<details><summary>Brief (verbatim)</summary>

- (define (make-scheme-number n) ((get 'make 'scheme-number) n))

</details>

<details><summary>Full source</summary>

(define ([[make-scheme-number]] n)

  (([[get]] '[[make]] '[[scheme-number]]) n))

</details>

```scheme
(define (make-scheme-number n)

  ((get 'make 'scheme-number) n))
```

<!-- uri: book://sicp/ch2/sec2.5.1/p8 -->

## 2.5.1 · Now that the

> [!summary] Takeaway
> Now that the framework of the generic arithmetic system is in place, we can readily include new kinds of numbers.

**Key:** Now that the framework of the generic arithmetic system is in place, we can readily include new kinds of numbers. Here is a package that performs rational arithmetic.

<details><summary>Brief (verbatim)</summary>

- Now that the framework of the generic arithmetic system is in place, we can readily include new kinds of numbers.
- Here is a package that performs rational arithmetic.

</details>

<details><summary>Full source</summary>

Now that the framework of the generic arithmetic system is in place,
we can readily include new kinds of [[numbers]].  [[Here]] is a package that
performs rational arithmetic.  Notice that, as a benefit of
[[additivity]], we can [[use]] without modification the [[rational-number]] code
from [[section]] 2.1.1 as the internal [[procedures]] in the
package:

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p9 -->

## 2.5.1 · define (install-rational-package) ;; internal

> [!summary] Takeaway
> (define (install-rational-package) ;; internal procedures (define (numer x) (car x)) (define (denom x) (cdr x)) (define (make-rat n d) (let ((g (gcd n d))) (cons (/ n g) (/ d g)))) (define (add-rat x y) (make-rat (+ (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (sub-rat x y) (make-rat (- (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (mul-rat x y) (make-rat (* (numer x) (numer y)) (* (denom x) (denom y)))) (define (div-rat x y) (make-rat (* (numer x) (denom y)) (* (denom x) (numer y)))) ;; interface to rest of the system (define (tag x) (attach-tag 'rational x)) (put 'add '(rational rational) (lambda (x y) (tag (add-rat x y)))) (put 'sub '(rational rational) (lambda (x y) (tag (sub-rat x y)))) (put 'mul '(rational rational) (lambda (x y) (tag (mul-rat x y)))) (put 'div '(rational rational) (lambda (x y) (tag (div-rat x y)))) (put 'make 'rational (lambda (n d) (tag (make-rat n d)))) 'done) (define (make-rational n d) ((get 'make 'rational) n d))

**Key:** (define (install-rational-package) ;; internal procedures (define (numer x) (car x)) (define (denom x) (cdr x)) (define (make-rat n d) (let ((g (gcd n d))) (cons (/ n g) (/ d g)))) (define (add-rat x y) (make-rat (+ (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (sub-rat x y) (make-rat (- (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (mul-rat x y) (make-rat (* (numer x) (numer y)) (* (denom x) (denom y)))) (define (div-rat x y) (make-rat (* (numer x) (denom y)) (* (denom x) (numer y)))) ;; interface to rest of the system (define (tag x) (attach-tag 'rational x)) (put 'add '(rational rational) (lambda (x y) (tag (add-rat x y)))) (put 'sub '(rational rational) (lambda (x y) (tag (sub-rat x y)))) (put 'mul '(rational rational) (lambda (x y) (tag (mul-rat x y)))) (put 'div '(rational rational) (lambda (x y) (tag (div-rat x y)))) (put 'make 'rational (lambda (n d) (tag (make-rat n d)))) 'done) (define (make-rational n d) ((get 'make 'rational) n d)) The source illustrates define (install-rational-package) ;; internal.

<details><summary>Brief (verbatim)</summary>

- (define (install-rational-package) ;; internal procedures (define (numer x) (car x)) (define (denom x) (cdr x)) (define (make-rat n d) (let ((g (gcd n d))) (cons (/ n g) (/ d g)))) (define (add-rat x y) (make-rat (+ (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (sub-rat x y) (make-rat (- (* (numer x) (denom y)) (* (numer y) (denom x))) (* (denom x) (denom y)))) (define (mul-rat x y) (make-rat (* (numer x) (numer y)) (* (denom x) (denom y)))) (define (div-rat x y) (make-rat (* (numer x) (denom y)) (* (denom x) (numer y)))) ;; interface to rest of the system (define (tag x) (attach-tag 'rational x)) (put 'add '(rational rational) (lambda (x y) (tag (add-rat x y)))) (put 'sub '(rational rational) (lambda (x y) (tag (sub-rat x y)))) (put 'mul '(rational rational) (lambda (x y) (tag (mul-rat x y)))) (put 'div '(rational rational) (lambda (x y) (tag (div-rat x y)))) (put 'make 'rational (lambda (n d) (tag (make-rat n d)))) 'done) (define (make-rational n d) ((get 'make 'rational) n d))

</details>

<details><summary>Full source</summary>

(define ([[install]]-rational-package)

  ;; internal [[procedures]]

  (define (numer x) (car x))

  (define (denom x) (cdr x))

  (define ([[make-rat]] n d)

    ([[let]] ((g ([[gcd]] n d)))

      ([[cons]] (/ n g) (/ d g))))

  (define ([[add-rat]] x y)

    ([[make-rat]] (+ (* (numer x) (denom y))

                 (* (numer y) (denom x)))

              (* (denom x) (denom y))))

  (define ([[sub-rat]] x y)

    ([[make-rat]] (- (* (numer x) (denom y))

                 (* (numer y) (denom x)))

              (* (denom x) (denom y))))

  (define (mul-rat x y)

    ([[make-rat]] (* (numer x) (numer y))

              (* (denom x) (denom y))))

  (define ([[div-rat]] x y)

    ([[make-rat]] (* (numer x) (denom y))

              (* (denom x) (numer y))))

  ;; interface to rest of the system

  (define (tag x) ([[attach-tag]] 'rational x))

  (put '[[add]] '(rational rational)

       (lambda (x y) (tag ([[add-rat]] x y))))

  (put 'sub '(rational rational)

       (lambda (x y) (tag ([[sub-rat]] x y))))

  (put 'mul '(rational rational)

       (lambda (x y) (tag (mul-rat x y))))

  (put 'div '(rational rational)

       (lambda (x y) (tag ([[div-rat]] x y))))


  (put '[[make]] 'rational

       (lambda (n d) (tag ([[make-rat]] n d))))

  'done)
(define ([[make-rational]] n d)

  (([[get]] '[[make]] 'rational) n d))

</details>

```scheme
(define (install-rational-package)

  ;; internal procedures

  (define (numer x) (car x))

  (define (denom x) (cdr x))

  (define (make-rat n d)

    (let ((g (gcd n d)))

      (cons (/ n g) (/ d g))))

  (define (add-rat x y)

    (make-rat (+ (* (numer x) (denom y))

                 (* (numer y) (denom x)))

              (* (denom x) (denom y))))

  (define (sub-rat x y)

    (make-rat (- (* (numer x) (denom y))

                 (* (numer y) (denom x)))

              (* (denom x) (denom y))))

  (define (mul-rat x y)

    (make-rat (* (numer x) (numer y))

              (* (denom x) (denom y))))

  (define (div-rat x y)

    (make-rat (* (numer x) (denom y))

              (* (denom x) (numer y))))

  ;; interface to rest of the system

  (define (tag x) (attach-tag 'rational x))

  (put 'add '(rational rational)

       (lambda (x y) (tag (add-rat x y))))

  (put 'sub '(rational rational)

       (lambda (x y) (tag (sub-rat x y))))

  (put 'mul '(rational rational)

       (lambda (x y) (tag (mul-rat x y))))

  (put 'div '(rational rational)

       (lambda (x y) (tag (div-rat x y))))


  (put 'make 'rational

       (lambda (n d) (tag (make-rat n d))))

  'done)
(define (make-rational n d)

  ((get 'make 'rational) n d))
```

<!-- uri: book://sicp/ch2/sec2.5.1/p10 -->

## 2.5.1 · We can install

> [!summary] Takeaway
> We can install a similar package to handle complex numbers, using the tag complex .

**Key:** We can install a similar package to handle complex numbers, using the tag complex . In creating the package, we extract from the table the operations make-from-real-imag and make-from-mag-ang that were defined by the rectangular and polar packages.

<details><summary>Brief (verbatim)</summary>

- We can install a similar package to handle complex numbers, using the tag complex .
- In creating the package, we extract from the table the operations make-from-real-imag and make-from-mag-ang that were defined by the rectangular and polar packages.

</details>

<details><summary>Full source</summary>

We can [[install]] a similar package to handle complex [[numbers]], [[using]] the
tag complex .  In creating the package, we extract from the table
the operations [[make-from-real-imag]] [[and]] [[make-from-mag-ang]] that were defined by the rectangular [[and]] polar packages. [[Additivity]]
permits us to [[use]], as the internal operations, the same [[add-complex]] , sub-complex , mul-complex , [[and]] [[div-complex]] [[procedures]] from
[[section]] 2.4.1 .

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p11 -->

## 2.5.1 · define (install-complex-package) ;; imported

> [!summary] Takeaway
> (define (install-complex-package) ;; imported procedures from rectangular and polar packages (define (make-from-real-imag x y) ((get 'make-from-real-imag 'rectangular) x y)) (define (make-from-mag-ang r a) ((get 'make-from-mag-ang 'polar) r a)) ;; internal procedures (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) (define (sub-complex z1 z2) (make-from-real-imag (- (real-part z1) (real-part z2)) (- (imag-part z1) (imag-part z2)))) (define (mul-complex z1 z2) (make-from-mag-ang (* (magnitude z1) (magnitude z2)) (+ (angle z1) (angle z2)))) (define (div-complex z1 z2) (make-from-mag-ang (/ (magnitude z1) (magnitude z2)) (- (angle z1) (angle z2)))) ;; interface to rest of the system (define (tag z) (attach-tag 'complex z)) (put 'add '(complex complex) (lambda (z1 z2) (tag (add-complex z1 z2)))) (put 'sub '(complex complex) (lambda (z1 z2) (tag (sub-complex z1 z2)))) (put 'mul '(complex complex) (lambda (z1 z2) (tag (mul-complex z1 z2)))) (put 'div '(complex complex) (lambda (z1 z2) (tag (div-complex z1 z2)))) (put 'make-from-real-imag 'complex (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'complex (lambda (r a) (tag (make-from-mag-ang r a)))) 'done)

**Key:** (define (install-complex-package) ;; imported procedures from rectangular and polar packages (define (make-from-real-imag x y) ((get 'make-from-real-imag 'rectangular) x y)) (define (make-from-mag-ang r a) ((get 'make-from-mag-ang 'polar) r a)) ;; internal procedures (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) (define (sub-complex z1 z2) (make-from-real-imag (- (real-part z1) (real-part z2)) (- (imag-part z1) (imag-part z2)))) (define (mul-complex z1 z2) (make-from-mag-ang (* (magnitude z1) (magnitude z2)) (+ (angle z1) (angle z2)))) (define (div-complex z1 z2) (make-from-mag-ang (/ (magnitude z1) (magnitude z2)) (- (angle z1) (angle z2)))) ;; interface to rest of the system (define (tag z) (attach-tag 'complex z)) (put 'add '(complex complex) (lambda (z1 z2) (tag (add-complex z1 z2)))) (put 'sub '(complex complex) (lambda (z1 z2) (tag (sub-complex z1 z2)))) (put 'mul '(complex complex) (lambda (z1 z2) (tag (mul-complex z1 z2)))) (put 'div '(complex complex) (lambda (z1 z2) (tag (div-complex z1 z2)))) (put 'make-from-real-imag 'complex (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'complex (lambda (r a) (tag (make-from-mag-ang r a)))) 'done) The source illustrates define (install-complex-package) ;; imported.

<details><summary>Brief (verbatim)</summary>

- (define (install-complex-package) ;; imported procedures from rectangular and polar packages (define (make-from-real-imag x y) ((get 'make-from-real-imag 'rectangular) x y)) (define (make-from-mag-ang r a) ((get 'make-from-mag-ang 'polar) r a)) ;; internal procedures (define (add-complex z1 z2) (make-from-real-imag (+ (real-part z1) (real-part z2)) (+ (imag-part z1) (imag-part z2)))) (define (sub-complex z1 z2) (make-from-real-imag (- (real-part z1) (real-part z2)) (- (imag-part z1) (imag-part z2)))) (define (mul-complex z1 z2) (make-from-mag-ang (* (magnitude z1) (magnitude z2)) (+ (angle z1) (angle z2)))) (define (div-complex z1 z2) (make-from-mag-ang (/ (magnitude z1) (magnitude z2)) (- (angle z1) (angle z2)))) ;; interface to rest of the system (define (tag z) (attach-tag 'complex z)) (put 'add '(complex complex) (lambda (z1 z2) (tag (add-complex z1 z2)))) (put 'sub '(complex complex) (lambda (z1 z2) (tag (sub-complex z1 z2)))) (put 'mul '(complex complex) (lambda (z1 z2) (tag (mul-complex z1 z2)))) (put 'div '(complex complex) (lambda (z1 z2) (tag (div-complex z1 z2)))) (put 'make-from-real-imag 'complex (lambda (x y) (tag (make-from-real-imag x y)))) (put 'make-from-mag-ang 'complex (lambda (r a) (tag (make-from-mag-ang r a)))) 'done)

</details>

<details><summary>Full source</summary>

(define ([[install]]-complex-package)

  ;; imported [[procedures]] from rectangular [[and]] polar packages

  (define ([[make-from-real-imag]] x y)

    (([[get]] '[[make-from-real-imag]] 'rectangular) x y))

  (define ([[make-from-mag-ang]] r a)

    (([[get]] '[[make-from-mag-ang]] 'polar) r a))

  ;; internal [[procedures]]

  (define ([[add-complex]] z1 z2)

    ([[make-from-real-imag]] (+ ([[real-part]] z1) ([[real-part]] z2))

                         (+ ([[imag-part]] z1) ([[imag-part]] z2))))

  (define (sub-complex z1 z2)

    ([[make-from-real-imag]] (- ([[real-part]] z1) ([[real-part]] z2))

                         (- ([[imag-part]] z1) ([[imag-part]] z2))))

  (define (mul-complex z1 z2)

    ([[make-from-mag-ang]] (* (magnitude z1) (magnitude z2))

                       (+ ([[angle]] z1) ([[angle]] z2))))

  (define ([[div-complex]] z1 z2)

    ([[make-from-mag-ang]] (/ (magnitude z1) (magnitude z2))

                       (- ([[angle]] z1) ([[angle]] z2))))

  ;; interface to rest of the system

  (define (tag z) ([[attach-tag]] 'complex z))

  (put '[[add]] '(complex complex)

       (lambda (z1 z2) (tag ([[add-complex]] z1 z2))))

  (put 'sub '(complex complex)

       (lambda (z1 z2) (tag (sub-complex z1 z2))))

  (put 'mul '(complex complex)

       (lambda (z1 z2) (tag (mul-complex z1 z2))))

  (put 'div '(complex complex)

       (lambda (z1 z2) (tag ([[div-complex]] z1 z2))))

  (put '[[make-from-real-imag]] 'complex

       (lambda (x y) (tag ([[make-from-real-imag]] x y))))

  (put '[[make-from-mag-ang]] 'complex

       (lambda (r a) (tag ([[make-from-mag-ang]] r a))))

  'done)

</details>

```scheme
(define (install-complex-package)

  ;; imported procedures from rectangular and polar packages

  (define (make-from-real-imag x y)

    ((get 'make-from-real-imag 'rectangular) x y))

  (define (make-from-mag-ang r a)

    ((get 'make-from-mag-ang 'polar) r a))

  ;; internal procedures

  (define (add-complex z1 z2)

    (make-from-real-imag (+ (real-part z1) (real-part z2))

                         (+ (imag-part z1) (imag-part z2))))

  (define (sub-complex z1 z2)

    (make-from-real-imag (- (real-part z1) (real-part z2))

                         (- (imag-part z1) (imag-part z2))))

  (define (mul-complex z1 z2)

    (make-from-mag-ang (* (magnitude z1) (magnitude z2))

                       (+ (angle z1) (angle z2))))

  (define (div-complex z1 z2)

    (make-from-mag-ang (/ (magnitude z1) (magnitude z2))

                       (- (angle z1) (angle z2))))

  ;; interface to rest of the system

  (define (tag z) (attach-tag 'complex z))

  (put 'add '(complex complex)

       (lambda (z1 z2) (tag (add-complex z1 z2))))

  (put 'sub '(complex complex)

       (lambda (z1 z2) (tag (sub-complex z1 z2))))

  (put 'mul '(complex complex)

       (lambda (z1 z2) (tag (mul-complex z1 z2))))

  (put 'div '(complex complex)

       (lambda (z1 z2) (tag (div-complex z1 z2))))

  (put 'make-from-real-imag 'complex

       (lambda (x y) (tag (make-from-real-imag x y))))

  (put 'make-from-mag-ang 'complex

       (lambda (r a) (tag (make-from-mag-ang r a))))

  'done)
```

<!-- uri: book://sicp/ch2/sec2.5.1/p12 -->

## 2.5.1 · Programs outside the

> [!summary] Takeaway
> Programs outside the complex-number package can construct complex numbers either from real and imaginary parts or from magnitudes and angles.

**Key:** Programs outside the complex-number package can construct complex numbers either from real and imaginary parts or from magnitudes and angles. Notice how the underlying procedures, originally defined in the rectangular and polar packages, are exported to the complex package, and exported from there to the outside world.

<details><summary>Brief (verbatim)</summary>

- Programs outside the complex-number package can construct complex numbers either from real and imaginary parts or from magnitudes and angles.
- Notice how the underlying procedures, originally defined in the rectangular and polar packages, are exported to the complex package, and exported from there to the outside world.

</details>

<details><summary>Full source</summary>

[[Programs]] outside the [[complex-number]] package can construct complex
[[numbers]] [[either]] from real [[and]] imaginary parts or from magnitudes [[and]]
angles.  Notice [[how]] the underlying [[procedures]], originally defined in
the rectangular [[and]] polar packages, [[are]] exported to the complex
package, [[and]] exported from there to the outside world.

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p13 -->

## 2.5.1 · define (make-complex-from-real-imag x

> [!summary] Takeaway
> (define (make-complex-from-real-imag x y) ((get 'make-from-real-imag 'complex) x y)) (define (make-complex-from-mag-ang r a) ((get 'make-from-mag-ang 'complex) r a))

**Key:** (define (make-complex-from-real-imag x y) ((get 'make-from-real-imag 'complex) x y)) (define (make-complex-from-mag-ang r a) ((get 'make-from-mag-ang 'complex) r a)) The source illustrates define (make-complex-from-real-imag x.

<details><summary>Brief (verbatim)</summary>

- (define (make-complex-from-real-imag x y) ((get 'make-from-real-imag 'complex) x y)) (define (make-complex-from-mag-ang r a) ((get 'make-from-mag-ang 'complex) r a))

</details>

<details><summary>Full source</summary>

(define ([[make-complex-from-real-imag]] x y)

  (([[get]] '[[make-from-real-imag]] 'complex) x y))
(define ([[make-complex-from-mag-ang]] r a)

  (([[get]] '[[make-from-mag-ang]] 'complex) r a))

</details>

```scheme
(define (make-complex-from-real-imag x y)

  ((get 'make-from-real-imag 'complex) x y))
(define (make-complex-from-mag-ang r a)

  ((get 'make-from-mag-ang 'complex) r a))
```

<!-- uri: book://sicp/ch2/sec2.5.1/p14 -->

## 2.5.1 · What we have

> [!summary] Takeaway
> What we have here is a two-level tag system.

**Key:** What we have here is a two-level tag system. A typical complex number, such as 3 + 4 i in rectangular form, would be represented as shown in figure 2.24 .

<details><summary>Brief (verbatim)</summary>

- What we have here is a two-level tag system.
- A typical complex number, such as 3 + 4 i in rectangular form, would be represented as shown in figure 2.24 .

</details>

<details><summary>Full source</summary>

What we have [[here]] is a [[two-level]] tag system.  A [[typical]] complex number,
such as 3 + 4 i in rectangular form, would be
represented as shown in [[figure]] 2.24 .
The outer tag ( complex ) is used to direct the number to the
complex package.  [[Once]] [[within]] the complex package, the [[next]] tag ( rectangular ) is used to direct the number to the rectangular package.
In a large [[and]] complicated system there might be many levels, each
interfaced with the [[next]] by means of generic operations.  As a [[data]]
object is passed “downward,” the outer tag that is used to direct
it to the appropriate package is stripped off (by [[applying]] [[contents]] ) [[and]] the [[next]] level of tag (if [[any]]) becomes visible to be used for
further dispatching.

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p15 -->

## 2.5.1 · In the above

> [!summary] Takeaway
> In the above packages, we used add-rat , add-complex , and the other arithmetic procedures exactly as originally written.

**Key:** In the above packages, we used add-rat , add-complex , and the other arithmetic procedures exactly as originally written. Once these definitions are internal to different installation procedures, however, they no longer need names that are distinct from each other: we could simply name them add , sub , mul , and div in both packages.

<details><summary>Brief (verbatim)</summary>

- In the above packages, we used add-rat , add-complex , and the other arithmetic procedures exactly as originally written.
- Once these definitions are internal to different installation procedures, however, they no longer need names that are distinct from each other: we could simply name them add , sub , mul , and div in both packages.

</details>

<details><summary>Full source</summary>

In the above packages, we used [[add-rat]] , [[add-complex]] , [[and]]
the other arithmetic [[procedures]] exactly as originally written.
[[Once]] these [[definitions]] [[are]] internal to different installation [[procedures]],
however, [[they]] no longer need names that [[are]] distinct from each other:
we could simply name them [[add]] , sub , mul , [[and]] div in [[both]] packages.

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p16 -->

## 2.5.1 · Exercise 2.77

> [!summary] Takeaway
> Exercise 2.77.

**Key:** Exercise 2.77. Louis Reasoner tries to evaluate the expression (magnitude z) where z is the object shown in figure 2.24 .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.77.
- Louis Reasoner tries to evaluate the expression (magnitude z) where z is the object shown in figure 2.24 .

</details>

<details><summary>Full source</summary>

Exercise 2.77. [[Louis Reasoner]] tries to [[evaluate]] the
expression (magnitude z) where z is the object
shown in [[figure]] 2.24 .  To [[his]]
surprise, [[instead]] of the answer 5
he gets an [[error]] message from [[apply-generic]] ,
saying there is no method for the operation magnitude on the types (complex) .
He shows this interaction to [[Alyssa]] P. [[Hacker]], who says
“The problem is that the [[complex-number]] selectors were never
defined for complex [[numbers]], [[just]] for polar [[and]] rectangular [[numbers]].  All [[you]] have to do to [[make]] this work is [[add]] the following
to the complex package:”

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p17 -->

## 2.5.1 · put 'real-part '(complex

> [!summary] Takeaway
> (put 'real-part '(complex) real-part) (put 'imag-part '(complex) imag-part) (put 'magnitude '(complex) magnitude) (put 'angle '(complex) angle)

**Key:** (put 'real-part '(complex) real-part) (put 'imag-part '(complex) imag-part) (put 'magnitude '(complex) magnitude) (put 'angle '(complex) angle) The source illustrates put 'real-part '(complex.

<details><summary>Brief (verbatim)</summary>

- (put 'real-part '(complex) real-part) (put 'imag-part '(complex) imag-part) (put 'magnitude '(complex) magnitude) (put 'angle '(complex) angle)

</details>

<details><summary>Full source</summary>

(put '[[real-part]] '(complex) [[real-part]])

(put '[[imag-part]] '(complex) [[imag-part]])

(put 'magnitude '(complex) magnitude)

(put '[[angle]] '(complex) [[angle]])

</details>

```scheme
(put 'real-part '(complex) real-part)

(put 'imag-part '(complex) imag-part)

(put 'magnitude '(complex) magnitude)

(put 'angle '(complex) angle)
```

<!-- uri: book://sicp/ch2/sec2.5.1/p18 -->

## 2.5.1 · Describe in detail

> [!summary] Takeaway
> Describe in detail why this works.

**Key:** Describe in detail why this works. As an example, trace through all the procedures called in evaluating the expression (magnitude z) where z is the object shown in figure 2.24 .

<details><summary>Brief (verbatim)</summary>

- Describe in detail why this works.
- As an example, trace through all the procedures called in evaluating the expression (magnitude z) where z is the object shown in figure 2.24 .

</details>

<details><summary>Full source</summary>

[[Describe]] in detail [[why]] this works.  As an example, trace through all
the [[procedures]] called in evaluating the expression (magnitude z) where z is the object shown in
[[figure]] 2.24 .  In particular, [[how]] many
times is [[apply-generic]] invoked?  What procedure is dispatched to
in each case?

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p19 -->

## 2.5.1 · Exercise 2.78

> [!summary] Takeaway
> Exercise 2.78.

**Key:** Exercise 2.78. The internal procedures in the scheme-number package are essentially nothing more than calls to the primitive procedures + , - , etc.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.78.
- The internal procedures in the scheme-number package are essentially nothing more than calls to the primitive procedures + , - , etc.

</details>

<details><summary>Full source</summary>

Exercise 2.78. The internal [[procedures]] in the [[scheme-number]] package [[are]] essentially
nothing more than [[calls]] to the primitive [[procedures]] + , - ,
etc.  It was not possible to [[use]] the primitives of the language
directly because [[our]] [[type-tag]] system requires that each [[data]]
object have a [[type]] attached to it.  In fact, however, all [[Lisp]]
implementations do have a [[type]] system, which [[they]] [[use]] internally.
Primitive predicates such as symbol? [[and]] number? [[determine]] whether [[data]] [[objects]] have particular types.  [[Modify]] the
[[definitions]] of [[type-tag]] , [[contents]] , [[and]] [[attach-tag]] from [[section]] 2.4.2 so that [[our]] generic system takes
advantage of [[Scheme]]'s internal [[type]] system.  That is to say, the system
should work as [[before]] except that ordinary [[numbers]] should be
represented simply as [[Scheme]] [[numbers]] [[rather]] than as [[pairs]] whose car is
the symbol [[scheme-number]] .

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p20 -->

## 2.5.1 · Exercise 2.79

> [!summary] Takeaway
> Exercise 2.79.

**Key:** Exercise 2.79. Define a generic equality predicate equ? that tests the equality of two numbers, and install it in the generic arithmetic package.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.79.
- Define a generic equality predicate equ? that tests the equality of two numbers, and install it in the generic arithmetic package.

</details>

<details><summary>Full source</summary>

Exercise 2.79. Define a generic equality predicate equ? that tests the equality
of [[two]] [[numbers]], [[and]] [[install]] it in the generic arithmetic
package.  This operation should work for ordinary [[numbers]], rational [[numbers]], [[and]]
complex [[numbers]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.1/p21 -->

## 2.5.1 · Exercise 2.80

> [!summary] Takeaway
> Exercise 2.80.

**Key:** Exercise 2.80. Define a generic predicate =zero? that tests if its argument is zero, and install it in the generic arithmetic package.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.80.
- Define a generic predicate =zero? that tests if its argument is zero, and install it in the generic arithmetic package.

</details>

<details><summary>Full source</summary>

Exercise 2.80. Define a generic
predicate =zero? that tests if [[its]] [[argument]] is zero,
[[and]] [[install]] it in the generic arithmetic package.  This
operation should work for ordinary [[numbers]], rational [[numbers]], [[and]]
complex [[numbers]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p1 -->

## 2.5.2 · We have seen

> [!summary] Takeaway
> We have seen how to define a unified arithmetic system that encompasses ordinary numbers, complex numbers, rational numbers, and any other type of number we might decide to invent, but we have ignored an important issue.

**Key:** We have seen how to define a unified arithmetic system that encompasses ordinary numbers, complex numbers, rational numbers, and any other type of number we might decide to invent, but we have ignored an important issue. The operations we have defined so far treat the different data types as being completely independent.

<details><summary>Brief (verbatim)</summary>

- We have seen how to define a unified arithmetic system that encompasses ordinary numbers, complex numbers, rational numbers, and any other type of number we might decide to invent, but we have ignored an important issue.
- The operations we have defined so far treat the different data types as being completely independent.

</details>

<details><summary>Full source</summary>

We have seen [[how]] to define a unified arithmetic system that
encompasses ordinary [[numbers]], complex [[numbers]], rational [[numbers]], [[and]]
[[any]] other [[type]] of number we might decide to [[invent]], [[but]] we have
ignored an important issue.  The operations we have defined so far
treat the different [[data]] types as being completely independent.  Thus,
there [[are]] separate packages for adding, say, [[two]] ordinary [[numbers]], or
[[two]] complex [[numbers]].  What we have not [[yet]] considered is the fact that
it is meaningful to define operations that cross the [[type]] boundaries,
such as the [[addition]] of a complex number to an ordinary number.  We
have gone to great pains to introduce barriers between parts of [[our]]
[[programs]] so that [[they]] can be developed [[and]] understood separately.  We
would [[like]] to introduce the [[cross-type]] operations in some carefully
controlled way, so that we can support them
without seriously violating [[our]] module boundaries.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p2 -->

## 2.5.2 · One way to

> [!summary] Takeaway
> One way to handle cross-type operations is to design a different procedure for each possible combination of types for which the operation is valid.

**Key:** One way to handle cross-type operations is to design a different procedure for each possible combination of types for which the operation is valid. For example, we could extend the complex-number package so that it provides a procedure for adding complex numbers to ordinary numbers and installs this in the table using the tag (complex scheme-number) : 49

<details><summary>Brief (verbatim)</summary>

- One way to handle cross-type operations is to design a different procedure for each possible combination of types for which the operation is valid.
- For example, we could extend the complex-number package so that it provides a procedure for adding complex numbers to ordinary numbers and installs this in the table using the tag (complex scheme-number) : 49

</details>

<details><summary>Full source</summary>

[[One]] way to handle [[cross-type]] operations is to [[design]] a different
procedure for each possible combination of types for which the
operation is valid.  For example, we could [[extend]] the [[complex-number]]
package so that it provides a procedure for adding complex [[numbers]] to
ordinary [[numbers]] [[and]] installs this in the table [[using]] the tag (complex [[scheme-number]]) : 49

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p3 -->

## 2.5.2 · to be included

> [!summary] Takeaway
> ;; to be included in the complex package (define (add-complex-to-schemenum z x) (make-from-real-imag (+ (real-part z) x) (imag-part z))) (put 'add '(complex scheme-number) (lambda (z x) (tag (add-complex-to-schemenum z x))))

**Key:** ;; to be included in the complex package (define (add-complex-to-schemenum z x) (make-from-real-imag (+ (real-part z) x) (imag-part z))) (put 'add '(complex scheme-number) (lambda (z x) (tag (add-complex-to-schemenum z x)))) The source illustrates to be included.

<details><summary>Brief (verbatim)</summary>

- ;; to be included in the complex package (define (add-complex-to-schemenum z x) (make-from-real-imag (+ (real-part z) x) (imag-part z))) (put 'add '(complex scheme-number) (lambda (z x) (tag (add-complex-to-schemenum z x))))

</details>

<details><summary>Full source</summary>

;; to be included in the complex package (define ([[add-complex-to-schemenum]] z x) ([[make-from-real-imag]] (+ ([[real-part]] z) x) ([[imag-part]] z))) (put '[[add]] '(complex [[scheme-number]]) (lambda (z x) (tag ([[add-complex-to-schemenum]] z x))))

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p4 -->

## 2.5.2 · This technique works

> [!summary] Takeaway
> This technique works, but it is cumbersome.

**Key:** This technique works, but it is cumbersome. With such a system, the cost of introducing a new type is not just the construction of the package of procedures for that type but also the construction and installation of the procedures that implement the cross-type operations.

<details><summary>Brief (verbatim)</summary>

- This technique works, but it is cumbersome.
- With such a system, the cost of introducing a new type is not just the construction of the package of procedures for that type but also the construction and installation of the procedures that implement the cross-type operations.

</details>

<details><summary>Full source</summary>

This technique works, [[but]] it is cumbersome.  With such a system, the
cost of introducing a new [[type]] is not [[just]] the construction of the
package of [[procedures]] for that [[type]] [[but]] also the construction [[and]]
installation of the [[procedures]] that [[implement]] the [[cross-type]]
operations.  This can easily be much more code than is needed to
define the operations on the [[type]] itself.  The method also undermines
[[our]] ability to combine separate packages additively, or
least to limit the extent to which the implementors of the individual
packages need to take account of other packages.  For instance, in the
example above, it seems reasonable that handling mixed operations on
complex [[numbers]] [[and]] ordinary [[numbers]] should be the responsibility of
the [[complex-number]] package.  [[Combining]] rational [[numbers]] [[and]] complex
[[numbers]], however, might be done by the complex package, by the
rational package, or by some third package that uses operations
extracted from these [[two]] packages.  Formulating coherent policies on the
[[division]] of responsibility [[among]] packages can be an overwhelming task
in designing systems with many packages [[and]] many [[cross-type]]
operations.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p5 -->

## 2.5.2 · In the general

> [!summary] Takeaway
> In the general situation of completely unrelated operations acting on completely unrelated types, implementing explicit cross-type operations, cumbersome though it may be, is the best that one can hope for.

**Key:** In the general situation of completely unrelated operations acting on completely unrelated types, implementing explicit cross-type operations, cumbersome though it may be, is the best that one can hope for. Fortunately, we can usually do better by taking advantage of additional structure that may be latent in our type system.

<details><summary>Brief (verbatim)</summary>

- In the general situation of completely unrelated operations acting on completely unrelated types, implementing explicit cross-type operations, cumbersome though it may be, is the best that one can hope for.
- Fortunately, we can usually do better by taking advantage of additional structure that may be latent in our type system.

</details>

<details><summary>Full source</summary>

In the general situation of completely unrelated operations acting on
completely unrelated types, [[implementing]] [[explicit]] [[cross-type]]
operations, cumbersome though it may be, is the best that [[one]] can hope
for.  [[Fortunately]], we can [[usually]] do [[better]] by [[taking]] advantage of
[[additional]] structure that may be latent in [[our]] [[type]] system.  [[Often]] the
different [[data]] types [[are]] not completely independent, [[and]] there may be
ways by which [[objects]] of [[one]] [[type]] may be viewed as being of [[another]]
[[type]].  This process is called coercion .  For example, if we [[are]]
asked to arithmetically combine an ordinary number with a complex
number, we can view the ordinary number as a complex number whose
imaginary [[part]] is zero.  This transforms the problem to that of
[[combining]] [[two]] complex [[numbers]], which can be handled in the ordinary
way by the [[complex-arithmetic]] package.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p6 -->

## 2.5.2 · In general, we

> [!summary] Takeaway
> In general, we can implement this idea by designing coercion procedures that transform an object of one type into an equivalent object of another type.

**Key:** In general, we can implement this idea by designing coercion procedures that transform an object of one type into an equivalent object of another type. Here is a typical coercion procedure, which transforms a given ordinary number to a complex number with that real part and zero imaginary part:

<details><summary>Brief (verbatim)</summary>

- In general, we can implement this idea by designing coercion procedures that transform an object of one type into an equivalent object of another type.
- Here is a typical coercion procedure, which transforms a given ordinary number to a complex number with that real part and zero imaginary part:

</details>

<details><summary>Full source</summary>

In general, we can [[implement]] this idea by designing coercion
[[procedures]] that transform an object of [[one]] [[type]] into an equivalent
object of [[another]] [[type]].  [[Here]] is a [[typical]] coercion procedure, which
transforms a [[given]] ordinary number to a complex number with that real
[[part]] [[and]] zero imaginary [[part]]:

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p7 -->

## 2.5.2 · define (scheme-number->complex

> [!summary] Takeaway
> (define (scheme-number->complex n) (make-complex-from-real-imag (contents n) 0))

**Key:** (define (scheme-number->complex n) (make-complex-from-real-imag (contents n) 0)) The source illustrates define (scheme-number->complex.

<details><summary>Brief (verbatim)</summary>

- (define (scheme-number->complex n) (make-complex-from-real-imag (contents n) 0))

</details>

<details><summary>Full source</summary>

(define ([[scheme-number]]->complex n)

  ([[make-complex-from-real-imag]] ([[contents]] n) 0))

</details>

```scheme
(define (scheme-number->complex n)

  (make-complex-from-real-imag (contents n) 0))
```

<!-- uri: book://sicp/ch2/sec2.5.2/p8 -->

## 2.5.2 · We install these

> [!summary] Takeaway
> We install these coercion procedures in a special coercion table, indexed under the names of the two types:

**Key:** We install these coercion procedures in a special coercion table, indexed under the names of the two types: The source illustrates we install these.

<details><summary>Brief (verbatim)</summary>

- We install these coercion procedures in a special coercion table, indexed under the names of the two types:

</details>

<details><summary>Full source</summary>

We [[install]] these coercion [[procedures]] in a special coercion table,
indexed under the names of the [[two]] types:

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p9 -->

## 2.5.2 · put-coercion 'scheme-number 'complex

> [!summary] Takeaway
> (put-coercion 'scheme-number 'complex scheme-number->complex)

**Key:** (put-coercion 'scheme-number 'complex scheme-number->complex) The source illustrates put-coercion 'scheme-number 'complex.

<details><summary>Brief (verbatim)</summary>

- (put-coercion 'scheme-number 'complex scheme-number->complex)

</details>

<details><summary>Full source</summary>

([[put-coercion]] '[[scheme-number]] 'complex [[scheme-number]]->complex)

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p10 -->

## 2.5.2 · We assume that

> [!summary] Takeaway
> (We assume that there are put-coercion and get-coercion procedures available for manipulating this table.) Generally some of the slots in the table will be empty, because it is not generally possible to coerce an arbitrary data object of each type into all other types.

**Key:** (We assume that there are put-coercion and get-coercion procedures available for manipulating this table.) Generally some of the slots in the table will be empty, because it is not generally possible to coerce an arbitrary data object of each type into all other types. For example, there is no way to coerce an arbitrary complex number to an ordinary number, so there will be no general complex->scheme-number procedure included in the table.

<details><summary>Brief (verbatim)</summary>

- (We assume that there are put-coercion and get-coercion procedures available for manipulating this table.) Generally some of the slots in the table will be empty, because it is not generally possible to coerce an arbitrary data object of each type into all other types.
- For example, there is no way to coerce an arbitrary complex number to an ordinary number, so there will be no general complex->scheme-number procedure included in the table.

</details>

<details><summary>Full source</summary>

(We assume that there [[are]] [[put-coercion]] [[and]] [[get-coercion]] [[procedures]] available for manipulating this table.)  [[Generally]] some of
the slots in the table will be [[empty]], because it is not [[generally]]
possible to coerce an arbitrary [[data]] object of each [[type]] into all
other types.  For example, there is no way to coerce an arbitrary
complex number to an ordinary number, so there will be no general complex->[[scheme-number]] procedure included in the table.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p11 -->

## 2.5.2 · Once the coercion

> [!summary] Takeaway
> Once the coercion table has been set up, we can handle coercion in a uniform manner by modifying the apply-generic procedure of section 2.4.3 .

**Key:** Once the coercion table has been set up, we can handle coercion in a uniform manner by modifying the apply-generic procedure of section 2.4.3 . When asked to apply an operation, we first check whether the operation is defined for the arguments' types, just as before.

<details><summary>Brief (verbatim)</summary>

- Once the coercion table has been set up, we can handle coercion in a uniform manner by modifying the apply-generic procedure of section 2.4.3 .
- When asked to apply an operation, we first check whether the operation is defined for the arguments' types, just as before.

</details>

<details><summary>Full source</summary>

[[Once]] the coercion table has been set up, we can handle coercion in a
uniform manner by modifying the [[apply-generic]] procedure of
[[section]] 2.4.3 .  When asked to [[apply]] an operation, we
first [[check]] whether the operation is defined for the arguments' types,
[[just]] as [[before]].  If so, we dispatch to the procedure found in the
[[operation-and-type]] table.
[[Otherwise]], we [[try]] coercion.  For simplicity, we consider only the case
where there [[are]] [[two]] arguments. 50 We
[[check]] the coercion table to [[see]] if [[objects]] of the first [[type]] can
be coerced to the second [[type]].  If so, we coerce the first [[argument]] [[and]] [[try]] the
operation [[again]].  If [[objects]] of the first [[type]] cannot in general be coerced to
the second [[type]], we [[try]] the coercion the other way around to [[see]] if there is a
way to coerce the second [[argument]] to the [[type]] of the first [[argument]].
Finally, if there
is no known way to coerce [[either]] [[type]] to the other [[type]], we [[give]] up.
[[Here]] is the procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p12 -->

## 2.5.2 · define (apply-generic op

> [!summary] Takeaway
> (define (apply-generic op . args) (let ((type-tags (map type-tag args))) (let ((proc (get op type-tags))) (if proc (apply proc (map contents args)) (if (= (length args) 2) (let ((type1 (car type-tags)) (type2 (cadr type-tags)) (a1 (car args)) (a2 (cadr args))) (let ((t1->t2 (get-coercion type1 type2)) (t2->t1 (get-coercion type2 type1))) (cond (t1->t2 (apply-generic op (t1->t2 a1) a2)) (t2->t1 (apply-generic op a1 (t2->t1 a2))) (else (error "No method for these types" (list op type-tags)))))) (error "No method for these types" (list op type-tags)))))))

**Key:** (define (apply-generic op . args) (let ((type-tags (map type-tag args))) (let ((proc (get op type-tags))) (if proc (apply proc (map contents args)) (if (= (length args) 2) (let ((type1 (car type-tags)) (type2 (cadr type-tags)) (a1 (car args)) (a2 (cadr args))) (let ((t1->t2 (get-coercion type1 type2)) (t2->t1 (get-coercion type2 type1))) (cond (t1->t2 (apply-generic op (t1->t2 a1) a2)) (t2->t1 (apply-generic op a1 (t2->t1 a2))) (else (error "No method for these types" (list op type-tags)))))) (error "No method for these types" (list op type-tags))))))) The source illustrates define (apply-generic op.

<details><summary>Brief (verbatim)</summary>

- (define (apply-generic op . args) (let ((type-tags (map type-tag args))) (let ((proc (get op type-tags))) (if proc (apply proc (map contents args)) (if (= (length args) 2) (let ((type1 (car type-tags)) (type2 (cadr type-tags)) (a1 (car args)) (a2 (cadr args))) (let ((t1->t2 (get-coercion type1 type2)) (t2->t1 (get-coercion type2 type1))) (cond (t1->t2 (apply-generic op (t1->t2 a1) a2)) (t2->t1 (apply-generic op a1 (t2->t1 a2))) (else (error "No method for these types" (list op type-tags)))))) (error "No method for these types" (list op type-tags)))))))

</details>

<details><summary>Full source</summary>

(define ([[apply-generic]] op . args)

  ([[let]] (([[type]]-tags ([[map]] [[type-tag]] args)))

    ([[let]] ((proc ([[get]] op [[type]]-tags)))

      (if proc

          ([[apply]] proc ([[map]] [[contents]] args))

          (if (= (length args) 2)

              ([[let]] ((type1 (car [[type]]-tags))

                    (type2 (cadr [[type]]-tags))

                    (a1 (car args))

                    (a2 (cadr args)))

                ([[let]] ((t1->t2 ([[get-coercion]] type1 type2))

                      (t2->t1 ([[get-coercion]] type2 type1)))

                  (cond (t1->t2

                         ([[apply-generic]] op (t1->t2 a1) a2))

                        (t2->t1

                         ([[apply-generic]] op a1 (t2->t1 a2)))

                        ([[else]]

                         ([[error]] "No method for these types"

                                ([[list]] op [[type]]-tags))))))

              ([[error]] "No method for these types"

                     ([[list]] op [[type]]-tags)))))))

</details>

```scheme
(define (apply-generic op . args)

  (let ((type-tags (map type-tag args)))

    (let ((proc (get op type-tags)))

      (if proc

          (apply proc (map contents args))

          (if (= (length args) 2)

              (let ((type1 (car type-tags))

                    (type2 (cadr type-tags))

                    (a1 (car args))

                    (a2 (cadr args)))

                (let ((t1->t2 (get-coercion type1 type2))

                      (t2->t1 (get-coercion type2 type1)))

                  (cond (t1->t2

                         (apply-generic op (t1->t2 a1) a2))

                        (t2->t1

                         (apply-generic op a1 (t2->t1 a2)))

                        (else

                         (error "No method for these types"

                                (list op type-tags))))))

              (error "No method for these types"

                     (list op type-tags)))))))
```

<!-- uri: book://sicp/ch2/sec2.5.2/p13 -->

## 2.5.2 · This coercion scheme

> [!summary] Takeaway
> This coercion scheme has many advantages over the method of defining explicit cross-type operations, as outlined above.

**Key:** This coercion scheme has many advantages over the method of defining explicit cross-type operations, as outlined above. Although we still need to write coercion procedures to relate the types (possibly n 2 procedures for a system with n types), we need to write only one procedure for each pair of types rather than a different procedure for each collection of types and each generic operation.

<details><summary>Brief (verbatim)</summary>

- This coercion scheme has many advantages over the method of defining explicit cross-type operations, as outlined above.
- Although we still need to write coercion procedures to relate the types (possibly n 2 procedures for a system with n types), we need to write only one procedure for each pair of types rather than a different procedure for each collection of types and each generic operation.

</details>

<details><summary>Full source</summary>

This coercion [[scheme]] has many advantages over the method of [[defining]]
[[explicit]] [[cross-type]] operations, as outlined above.  [[Although]] we still
need to [[write]] coercion [[procedures]] to relate the types (possibly n 2 [[procedures]] for a system with n types), we need to [[write]] only [[one]]
procedure for each pair of types [[rather]] than a different procedure for
each collection of types [[and]] each generic operation. 51 What we [[are]] counting on [[here]] is the fact that the
appropriate transformation between types depends only on the types
themselves, not on the operation to be applied.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p14 -->

## 2.5.2 · On the other

> [!summary] Takeaway
> On the other hand, there may be applications for which our coercion scheme is not general enough.

**Key:** On the other hand, there may be applications for which our coercion scheme is not general enough. Even when neither of the objects to be combined can be converted to the type of the other it may still be possible to perform the operation by converting both objects to a third type.

<details><summary>Brief (verbatim)</summary>

- On the other hand, there may be applications for which our coercion scheme is not general enough.
- Even when neither of the objects to be combined can be converted to the type of the other it may still be possible to perform the operation by converting both objects to a third type.

</details>

<details><summary>Full source</summary>

On the other hand, there may be applications for which [[our]] coercion
[[scheme]] is not general enough.  [[Even]] when [[neither]] of the [[objects]] to be
combined can be converted to the [[type]] of the other it may still be
possible to perform the operation by [[converting]] [[both]] [[objects]] to a
third [[type]].  In order to deal with such complexity [[and]] still preserve
[[modularity]] in [[our]] [[programs]], it is [[usually]] necessary to [[build]] systems
that take advantage of still further structure in the relations [[among]]
types, as we discuss [[next]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p15 -->

## 2.5.2 · The coercion scheme

> [!summary] Takeaway
> The coercion scheme presented above relied on the existence of natural relations between pairs of types.

**Key:** The coercion scheme presented above relied on the existence of natural relations between pairs of types. Often there is more “global” structure in how the different types relate to each other.

<details><summary>Brief (verbatim)</summary>

- The coercion scheme presented above relied on the existence of natural relations between pairs of types.
- Often there is more “global” structure in how the different types relate to each other.

</details>

<details><summary>Full source</summary>

The coercion [[scheme]] presented above relied on the existence of natural
relations between [[pairs]] of types.  [[Often]] there is more “global”
structure in [[how]] the different types relate to each other.  For
instance, [[suppose]] we [[are]] [[building]] a generic arithmetic system to
handle integers, rational [[numbers]], real [[numbers]], [[and]] complex [[numbers]].
In such a system, it is quite natural to regard an integer as a
special kind of rational number, which is in turn a special kind of
real number, which is in turn a special kind of complex number.  What
we [[actually]] have is a [[so-called]] hierarchy of types , in which,
for example, integers [[are]] a subtype of rational [[numbers]] (i.e.,
[[any]] operation that can be applied to a rational number can
automatically be applied to an integer).  [[Conversely]], we say that
rational [[numbers]] form a supertype of integers.  The particular
hierarchy we have [[here]] is of a very simple kind, in which each [[type]]
has at most [[one]] supertype [[and]] at most [[one]] subtype.  Such a structure,
called a tower , is illustrated in [[figure]] 2.25 .

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p16 -->

## 2.5.2 · complex ↑ real ↑ rational

> [!summary] Takeaway
> complex ↑ real ↑ rational ↑ integer Figure 2.25: A tower of types.

**Key:** complex ↑ real ↑ rational ↑ integer Figure 2.25: A tower of types. The source illustrates complex ↑ real ↑ rational.

<details><summary>Brief (verbatim)</summary>

- complex ↑ real ↑ rational ↑ integer Figure 2.25: A tower of types.

</details>

<details><summary>Full source</summary>

complex ↑ real ↑ rational ↑ integer [[Figure]] 2.25: A tower of types.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p17 -->

## 2.5.2 · If we have

> [!summary] Takeaway
> If we have a tower structure, then we can greatly simplify the problem of adding a new type to the hierarchy, for we need only specify how the new type is embedded in the next supertype above it and how it is the supertype of the type below it.

**Key:** If we have a tower structure, then we can greatly simplify the problem of adding a new type to the hierarchy, for we need only specify how the new type is embedded in the next supertype above it and how it is the supertype of the type below it. For example, if we want to add an integer to a complex number, we need not explicitly define a special coercion procedure integer->complex .

<details><summary>Brief (verbatim)</summary>

- If we have a tower structure, then we can greatly simplify the problem of adding a new type to the hierarchy, for we need only specify how the new type is embedded in the next supertype above it and how it is the supertype of the type below it.
- For example, if we want to add an integer to a complex number, we need not explicitly define a special coercion procedure integer->complex .

</details>

<details><summary>Full source</summary>

If we have a tower structure, then we can greatly simplify the problem
of adding a new [[type]] to the hierarchy, for we need only specify [[how]]
the new [[type]] is embedded in the [[next]] supertype above it [[and]] [[how]] it is
the supertype of the [[type]] below it.  For example, if we want to [[add]] an
integer to a complex number, we need not explicitly define a special
coercion procedure integer->complex .  [[Instead]], we define [[how]] an
integer can be transformed into a rational number, [[how]] a rational
number is transformed into a real number, [[and]] [[how]] a real number is
transformed into a complex number.  We then allow the system to
transform the integer into a complex number through these steps [[and]]
then [[add]] the [[two]] complex [[numbers]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p18 -->

## 2.5.2 · We can redesign

> [!summary] Takeaway
> We can redesign our apply-generic procedure in the following way: For each type, we need to supply a raise procedure, which “raises” objects of that type one level in the tower.

**Key:** We can redesign our apply-generic procedure in the following way: For each type, we need to supply a raise procedure, which “raises” objects of that type one level in the tower. Then when the system is required to operate on objects of different types it can successively raise the lower types until all the objects are at the same level in the tower.

<details><summary>Brief (verbatim)</summary>

- We can redesign our apply-generic procedure in the following way: For each type, we need to supply a raise procedure, which “raises” objects of that type one level in the tower.
- Then when the system is required to operate on objects of different types it can successively raise the lower types until all the objects are at the same level in the tower.

</details>

<details><summary>Full source</summary>

We can [[redesign]] [[our]] [[apply-generic]] procedure in the following
way: For each [[type]], we need to supply a raise procedure, which
“raises” [[objects]] of that [[type]] [[one]] level in the tower.  Then when the
system is required to operate on [[objects]] of different types it can
successively raise the lower types until all the [[objects]] [[are]] at
the same level in the tower.  ([[Exercises]] 2.83 [[and]] 2.84 concern the details of [[implementing]] such a strategy.)

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p19 -->

## 2.5.2 · Another advantage of

> [!summary] Takeaway
> Another advantage of a tower is that we can easily implement the notion that every type “inherits” all operations defined on a supertype.

**Key:** Another advantage of a tower is that we can easily implement the notion that every type “inherits” all operations defined on a supertype. For instance, if we do not supply a special procedure for finding the real part of an integer, we should nevertheless expect that real-part will be defined for integers by virtue of the fact that integers are a subtype of complex numbers.

<details><summary>Brief (verbatim)</summary>

- Another advantage of a tower is that we can easily implement the notion that every type “inherits” all operations defined on a supertype.
- For instance, if we do not supply a special procedure for finding the real part of an integer, we should nevertheless expect that real-part will be defined for integers by virtue of the fact that integers are a subtype of complex numbers.

</details>

<details><summary>Full source</summary>

[[Another]] advantage of a tower is that we can easily [[implement]] the
notion that every [[type]] “inherits” all operations defined on a
supertype.  For instance, if we do not supply a special procedure for
finding the real [[part]] of an integer, we should [[nevertheless]] expect
that [[real-part]] will be defined for integers by virtue of the
fact that integers [[are]] a subtype of complex [[numbers]].  In a tower, we
can arrange for this to happen in a uniform way by modifying [[apply-generic]] .  If the required operation is not directly defined for
the [[type]] of the object [[given]], we raise the object to [[its]] supertype [[and]]
[[try]] [[again]].  We thus crawl up the tower, transforming [[our]] [[argument]] as we
go, until we [[either]] [[find]] a level at which the desired operation can be
performed or hit the top (in which case we [[give]] up).

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p20 -->

## 2.5.2 · Yet another advantage

> [!summary] Takeaway
> Yet another advantage of a tower over a more general hierarchy is that it gives us a simple way to “lower” a data object to the simplest representation.

**Key:** Yet another advantage of a tower over a more general hierarchy is that it gives us a simple way to “lower” a data object to the simplest representation. For example, if we add 2 + 3 i to 4 - 3 i , it would be nice to obtain the answer as the integer 6 rather than as the complex number 6 + 0 i .

<details><summary>Brief (verbatim)</summary>

- Yet another advantage of a tower over a more general hierarchy is that it gives us a simple way to “lower” a data object to the simplest representation.
- For example, if we add 2 + 3 i to 4 - 3 i , it would be nice to obtain the answer as the integer 6 rather than as the complex number 6 + 0 i .

</details>

<details><summary>Full source</summary>

[[Yet]] [[another]] advantage of a tower over a more general hierarchy is that
it gives us a simple way to “lower” a [[data]] object to the simplest
representation.  For example, if we [[add]] 2 + 3 i to 4 - 3 i , it would be
nice to obtain the answer as the integer 6 [[rather]] than as the complex
number 6 + 0 i .  Exercise 2.85 discusses a way to [[implement]]
such a lowering operation.  (The trick is that we need a general way
to distinguish those [[objects]] that can be lowered, such as 6 + 0 i , from
those that cannot, such as 6 + 2 i .)

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p21 -->

## 2.5.2 · If the data

> [!summary] Takeaway
> If the data types in our system can be naturally arranged in a tower, this greatly simplifies the problems of dealing with generic operations on different types, as we have seen.

**Key:** If the data types in our system can be naturally arranged in a tower, this greatly simplifies the problems of dealing with generic operations on different types, as we have seen. Unfortunately, this is usually not the case.

<details><summary>Brief (verbatim)</summary>

- If the data types in our system can be naturally arranged in a tower, this greatly simplifies the problems of dealing with generic operations on different types, as we have seen.
- Unfortunately, this is usually not the case.

</details>

<details><summary>Full source</summary>

If the [[data]] types in [[our]] system can be naturally arranged in a tower,
this greatly simplifies the problems of [[dealing]] with generic operations
on different types, as we have seen.  [[Unfortunately]], this is [[usually]]
not the case.  [[Figure]] 2.26 illustrates a
more complex arrangement of mixed types, this [[one]] showing relations
[[among]] different types of geometric figures.  We [[see]] that, in general, a [[type]] may have more than [[one]] subtype.  Triangles [[and]] quadrilaterals,
for instance, [[are]] [[both]] subtypes of polygons.  In [[addition]], a [[type]] may
have more than [[one]] supertype.  For example, an isosceles right
triangle may be regarded [[either]] as an isosceles triangle or as a right
triangle.  This multiple-supertypes issue is particularly thorny,
[[since]] it means that there is no [[unique]] way to “raise” a [[type]] in the
hierarchy.  Finding the “correct” supertype in which to [[apply]] an
operation to an object may involve considerable searching through the
entire [[type]] network on the [[part]] of a procedure such as [[apply-generic]] .  [[Since]] there [[generally]] [[are]] multiple subtypes for a
[[type]], there is a similar problem in coercing a value “down” the [[type]]
hierarchy.  [[Dealing]] with large [[numbers]] of interrelated types while
still [[preserving]] [[modularity]] in the [[design]] of large systems is very
difficult, [[and]] is an area of much current research. 52

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p22 -->

## 2.5.2 · Exercise 2.81

> [!summary] Takeaway
> Exercise 2.81.

**Key:** Exercise 2.81. Louis Reasoner has noticed that apply-generic may try to coerce the arguments to each other's type even if they already have the same type.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.81.
- Louis Reasoner has noticed that apply-generic may try to coerce the arguments to each other's type even if they already have the same type.

</details>

<details><summary>Full source</summary>

Exercise 2.81. [[Louis Reasoner]] has noticed that [[apply-generic]] may [[try]] to
coerce the arguments to each other's [[type]] [[even]] if [[they]] [[already]] have
the same [[type]].  [[Therefore]], he reasons, we need to put [[procedures]]
in the coercion table to "coerce" arguments of each [[type]] to [[their]]
own [[type]].  For example, in [[addition]] to the [[scheme-number]]->complex coercion shown above, he would do:

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p23 -->

## 2.5.2 · define (scheme-number->scheme-number

> [!summary] Takeaway
> (define (scheme-number->scheme-number n) n) (define (complex->complex z) z) (put-coercion 'scheme-number 'scheme-number scheme-number->scheme-number) (put-coercion 'complex 'complex complex->complex)

**Key:** (define (scheme-number->scheme-number n) n) (define (complex->complex z) z) (put-coercion 'scheme-number 'scheme-number scheme-number->scheme-number) (put-coercion 'complex 'complex complex->complex) The source illustrates define (scheme-number->scheme-number.

<details><summary>Brief (verbatim)</summary>

- (define (scheme-number->scheme-number n) n) (define (complex->complex z) z) (put-coercion 'scheme-number 'scheme-number scheme-number->scheme-number) (put-coercion 'complex 'complex complex->complex)

</details>

<details><summary>Full source</summary>

(define ([[scheme-number]]->[[scheme-number]] n) n)
(define (complex->complex z) z)

([[put-coercion]] '[[scheme-number]] '[[scheme-number]]

              [[scheme-number]]->[[scheme-number]])

([[put-coercion]] 'complex 'complex complex->complex)

</details>

```scheme
(define (scheme-number->scheme-number n) n)
(define (complex->complex z) z)

(put-coercion 'scheme-number 'scheme-number

              scheme-number->scheme-number)

(put-coercion 'complex 'complex complex->complex)
```

<!-- uri: book://sicp/ch2/sec2.5.2/p24 -->

## 2.5.2 · With Louis's

> [!summary] Takeaway
> With Louis's coercion procedures installed, what happens if apply-generic is called with two arguments of type scheme-number or two arguments of type complex for an operation that is not found in the table for those types?

**Key:** With Louis's coercion procedures installed, what happens if apply-generic is called with two arguments of type scheme-number or two arguments of type complex for an operation that is not found in the table for those types? For example, assume that we've defined a generic exponentiation operation:

<details><summary>Brief (verbatim)</summary>

- With Louis's coercion procedures installed, what happens if apply-generic is called with two arguments of type scheme-number or two arguments of type complex for an operation that is not found in the table for those types?
- For example, assume that we've defined a generic exponentiation operation:

</details>

<details><summary>Full source</summary>

a. With [[Louis]]'s coercion [[procedures]] installed, what happens if [[apply-generic]] is called with [[two]] arguments of [[type]] [[scheme-number]] or [[two]] arguments of
[[type]] complex for an operation that is not found in the table for those
types?  For example, assume that we've defined a generic exponentiation
operation:

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p25 -->

## 2.5.2 · define (exp x

> [!summary] Takeaway
> (define (exp x y) (apply-generic 'exp x y))

**Key:** (define (exp x y) (apply-generic 'exp x y)) The source illustrates define (exp x.

<details><summary>Brief (verbatim)</summary>

- (define (exp x y) (apply-generic 'exp x y))

</details>

<details><summary>Full source</summary>

(define ([[exp]] x y) ([[apply-generic]] '[[exp]] x y))

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p26 -->

## 2.5.2 · and have put

> [!summary] Takeaway
> and have put a procedure for exponentiation in the Scheme-number package but not in any other package:

**Key:** and have put a procedure for exponentiation in the Scheme-number package but not in any other package: The source illustrates and have put.

<details><summary>Brief (verbatim)</summary>

- and have put a procedure for exponentiation in the Scheme-number package but not in any other package:

</details>

<details><summary>Full source</summary>

[[and]] have put a procedure for exponentiation in the [[Scheme-number]]
package [[but]] not in [[any]] other package:

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p27 -->

## 2.5.2 · following added to

> [!summary] Takeaway
> ;; following added to Scheme-number package (put 'exp '(scheme-number scheme-number) (lambda (x y) (tag (expt x y)))) ; using primitive expt

**Key:** ;; following added to Scheme-number package (put 'exp '(scheme-number scheme-number) (lambda (x y) (tag (expt x y)))) ; using primitive expt The source illustrates following added to.

<details><summary>Brief (verbatim)</summary>

- ;; following added to Scheme-number package (put 'exp '(scheme-number scheme-number) (lambda (x y) (tag (expt x y)))) ; using primitive expt

</details>

<details><summary>Full source</summary>

;; following added to [[Scheme-number]] package (put '[[exp]] '([[scheme-number]] [[scheme-number]]) (lambda (x y) (tag (expt x y)))) ; [[using]] primitive expt

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p28 -->

## 2.5.2 · What happens if

> [!summary] Takeaway
> What happens if we call exp with two complex numbers as arguments?

**Key:** What happens if we call exp with two complex numbers as arguments? The source illustrates what happens if.

<details><summary>Brief (verbatim)</summary>

- What happens if we call exp with two complex numbers as arguments?

</details>

<details><summary>Full source</summary>

What happens if we [[call]] [[exp]] with [[two]] complex [[numbers]] as arguments?

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p29 -->

## 2.5.2 · Is Louis correct

> [!summary] Takeaway
> Is Louis correct that something had to be done about coercion with arguments of the same type, or does apply-generic work correctly as is?

**Key:** Is Louis correct that something had to be done about coercion with arguments of the same type, or does apply-generic work correctly as is? The source illustrates is louis correct.

<details><summary>Brief (verbatim)</summary>

- Is Louis correct that something had to be done about coercion with arguments of the same type, or does apply-generic work correctly as is?

</details>

<details><summary>Full source</summary>

b. Is [[Louis]] correct that something had to be done about
coercion with arguments of the same [[type]], or [[does]] [[apply-generic]] work correctly as is?

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p30 -->

## 2.5.2 · Modify apply-generic so

> [!summary] Takeaway
> Modify apply-generic so that it doesn't try coercion if the two arguments have the same type.

**Key:** Modify apply-generic so that it doesn't try coercion if the two arguments have the same type. The source illustrates modify apply-generic so.

<details><summary>Brief (verbatim)</summary>

- Modify apply-generic so that it doesn't try coercion if the two arguments have the same type.

</details>

<details><summary>Full source</summary>

c. [[Modify]] [[apply-generic]] so that it doesn't [[try]] coercion if
the [[two]] arguments have the same [[type]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p31 -->

## 2.5.2 · Exercise 2.82

> [!summary] Takeaway
> Exercise 2.82.

**Key:** Exercise 2.82. Show how to generalize apply-generic to handle coercion in the general case of multiple arguments.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.82.
- Show how to generalize apply-generic to handle coercion in the general case of multiple arguments.

</details>

<details><summary>Full source</summary>

Exercise 2.82. [[Show]] [[how]] to [[generalize]] [[apply-generic]] to handle
coercion in the general case of multiple arguments.  [[One]] strategy is
to attempt to coerce all the arguments to the [[type]] of the first [[argument]], then
to the [[type]] of the second [[argument]], [[and]] so on.  [[Give]] an example of a situation
where this strategy ([[and]] likewise the [[two]]-[[argument]] version [[given]]
above) is not sufficiently general.  ([[Hint]]: Consider the case where
there [[are]] some suitable mixed-[[type]] operations present in the table
that will not be tried.)

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p32 -->

## 2.5.2 · Exercise 2.83

> [!summary] Takeaway
> Exercise 2.83.

**Key:** Exercise 2.83. Suppose you are designing a generic arithmetic system for dealing with the tower of types shown in figure 2.25 : integer, rational, real, complex.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.83.
- Suppose you are designing a generic arithmetic system for dealing with the tower of types shown in figure 2.25 : integer, rational, real, complex.

</details>

<details><summary>Full source</summary>

Exercise 2.83. [[Suppose]] [[you]] [[are]] designing a generic arithmetic system for [[dealing]] with
the tower of types shown in [[figure]] 2.25 :
integer, rational, real, complex.  For
each [[type]] (except complex), [[design]] a procedure that raises [[objects]] of
that [[type]] [[one]] level in the tower.  [[Show]] [[how]] to [[install]] a generic raise operation that will work for each [[type]] (except complex).

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p33 -->

## 2.5.2 · Exercise 2.84

> [!summary] Takeaway
> Exercise 2.84.

**Key:** Exercise 2.84. Using the raise operation of exercise 2.83 , modify the apply-generic procedure so that it coerces its arguments to have the same type by the method of successive raising, as discussed in this section.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.84.
- Using the raise operation of exercise 2.83 , modify the apply-generic procedure so that it coerces its arguments to have the same type by the method of successive raising, as discussed in this section.

</details>

<details><summary>Full source</summary>

Exercise 2.84. [[Using]] the raise operation of exercise 2.83 , [[modify]] the [[apply-generic]] procedure so that it coerces [[its]] arguments to have the
same [[type]] by the method of successive raising, as discussed in this
[[section]].  [[You]] will need to [[devise]] a way to [[test]] which of [[two]] types is
higher in the tower.  Do this in a manner that is “compatible” with
the rest of the system [[and]] will not lead to problems in adding new
levels to the tower.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p34 -->

## 2.5.2 · Exercise 2.85

> [!summary] Takeaway
> Exercise 2.85.

**Key:** Exercise 2.85. This section mentioned a method for “simplifying” a data object by lowering it in the tower of types as far as possible.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.85.
- This section mentioned a method for “simplifying” a data object by lowering it in the tower of types as far as possible.

</details>

<details><summary>Full source</summary>

Exercise 2.85. This [[section]] mentioned a method for “simplifying” a [[data]] object
by lowering it in the tower of types as far as possible.  [[Design]]
a procedure drop that accomplishes this for the tower described
in exercise 2.83 .  The key is to decide, in some general way, whether
an object can be lowered.  For example, the complex number 1.5 + 0 i can be lowered as far as real , the complex number 1 + 0 i can be
lowered as far as integer , [[and]] the complex number 2 + 3 i cannot
be lowered at all.  [[Here]] is a plan for determining whether an object
can be lowered: [[Begin]] by [[defining]] a generic operation project that “pushes” an object down in the tower.  For example, projecting
a complex number would involve throwing away the imaginary [[part]].  Then
a number can be dropped if, when we project it [[and]] raise the result back to the [[type]] we started with, we end up with something
equal to what we started with.  [[Show]] [[how]] to [[implement]] this idea in
detail, by writing a drop procedure that drops an object as far
as possible.  [[You]] will need to [[design]] the various projection
operations 53 [[and]] [[install]] project as a generic operation in
the system.  [[You]] will also need to [[make]] [[use]] of a generic equality
predicate, such as described in exercise 2.79 .  Finally, [[use]] drop to rewrite [[apply-generic]] from exercise 2.84 so that it
“simplifies” [[its]] answers.

</details>

<!-- uri: book://sicp/ch2/sec2.5.2/p35 -->

## 2.5.2 · Exercise 2.86

> [!summary] Takeaway
> Exercise 2.86.

**Key:** Exercise 2.86. Suppose we want to handle complex numbers whose real parts, imaginary parts, magnitudes, and angles can be either ordinary numbers, rational numbers, or other numbers we might wish to add to the system.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.86.
- Suppose we want to handle complex numbers whose real parts, imaginary parts, magnitudes, and angles can be either ordinary numbers, rational numbers, or other numbers we might wish to add to the system.

</details>

<details><summary>Full source</summary>

Exercise 2.86. [[Suppose]] we want to handle complex [[numbers]] whose real
parts, imaginary parts, magnitudes, [[and]] angles can be [[either]] ordinary
[[numbers]], rational [[numbers]], or other [[numbers]] we might wish to [[add]] to
the system.  [[Describe]] [[and]] [[implement]] the changes to the system needed
to accommodate this.  [[You]] will have to define operations such as sine [[and]] cosine that [[are]] generic over ordinary [[numbers]] [[and]]
rational [[numbers]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p1 -->

## 2.5.3 · The manipulation of

> [!summary] Takeaway
> The manipulation of symbolic algebraic expressions is a complex process that illustrates many of the hardest problems that occur in the design of large-scale systems.

**Key:** The manipulation of symbolic algebraic expressions is a complex process that illustrates many of the hardest problems that occur in the design of large-scale systems. An algebraic expression, in general, can be viewed as a hierarchical structure, a tree of operators applied to operands.

<details><summary>Brief (verbatim)</summary>

- The manipulation of symbolic algebraic expressions is a complex process that illustrates many of the hardest problems that occur in the design of large-scale systems.
- An algebraic expression, in general, can be viewed as a hierarchical structure, a tree of operators applied to operands.

</details>

<details><summary>Full source</summary>

The manipulation of symbolic [[algebraic]] expressions is a complex
process that illustrates many of the hardest problems that occur in
the [[design]] of [[large-scale]] systems.  An [[algebraic]] expression, in general, can be viewed as a hierarchical structure, a tree of
operators applied to operands.  We can construct [[algebraic]] expressions
by starting with a set of primitive [[objects]], such as constants [[and]]
variables, [[and]] [[combining]] these by means of [[algebraic]] operators, such
as [[addition]] [[and]] multiplication.  As in other languages, we form
abstractions that enable us to refer to [[compound]] [[objects]] in simple
[[terms]].  [[Typical]] abstractions in symbolic algebra [[are]] ideas such as
linear combination, [[polynomial]], rational function, or trigonometric
function.  We can regard these as [[compound]] “types,” which [[are]] [[often]]
useful for directing the processing of expressions.  For example, we
could [[describe]] the expression

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p2 -->

## 2.5.3 · x 2 sin

> [!summary] Takeaway
> x 2 sin( y 2 + 1) + x cos 2 y + cos( y 3 - 2 y 2 )

**Key:** x 2 sin( y 2 + 1) + x cos 2 y + cos( y 3 - 2 y 2 ) The source illustrates x 2 sin.

<details><summary>Brief (verbatim)</summary>

- x 2 sin( y 2 + 1) + x cos 2 y + cos( y 3 - 2 y 2 )

</details>

<details><summary>Full source</summary>

x 2 sin( y 2 + 1) + x cos 2 y + cos( y 3 - 2 y 2 )

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p3 -->

## 2.5.3 · as a polynomial

> [!summary] Takeaway
> as a polynomial in x with coefficients that are trigonometric functions of polynomials in y whose coefficients are integers.

**Key:** as a polynomial in x with coefficients that are trigonometric functions of polynomials in y whose coefficients are integers. The source illustrates as a polynomial.

<details><summary>Brief (verbatim)</summary>

- as a polynomial in x with coefficients that are trigonometric functions of polynomials in y whose coefficients are integers.

</details>

<details><summary>Full source</summary>

as a [[polynomial]] in x with coefficients that [[are]] trigonometric
functions of [[polynomials]] in y whose coefficients [[are]] integers.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p4 -->

## 2.5.3 · We will not

> [!summary] Takeaway
> We will not attempt to develop a complete algebraic-manipulation system here.

**Key:** We will not attempt to develop a complete algebraic-manipulation system here. Such systems are exceedingly complex programs, embodying deep algebraic knowledge and elegant algorithms.

<details><summary>Brief (verbatim)</summary>

- We will not attempt to develop a complete algebraic-manipulation system here.
- Such systems are exceedingly complex programs, embodying deep algebraic knowledge and elegant algorithms.

</details>

<details><summary>Full source</summary>

We will not attempt to [[develop]] a [[complete]] [[algebraic-manipulation]]
system [[here]].  Such systems [[are]] exceedingly complex [[programs]], embodying
deep [[algebraic]] knowledge [[and]] elegant [[algorithms]].  What we will do is
look at a simple [[but]] important [[part]] of [[algebraic]] manipulation: the
arithmetic of [[polynomials]].  We will [[illustrate]] the kinds of decisions
the designer of such a system faces, [[and]] [[how]] to [[apply]] the ideas of
[[abstract]] [[data]] [[and]] generic operations to [[help]] organize this effort.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p5 -->

## 2.5.3 · Our first task

> [!summary] Takeaway
> Our first task in designing a system for performing arithmetic on polynomials is to decide just what a polynomial is.

**Key:** Our first task in designing a system for performing arithmetic on polynomials is to decide just what a polynomial is. Polynomials are normally defined relative to certain variables (the indeterminates of the polynomial).

<details><summary>Brief (verbatim)</summary>

- Our first task in designing a system for performing arithmetic on polynomials is to decide just what a polynomial is.
- Polynomials are normally defined relative to certain variables (the indeterminates of the polynomial).

</details>

<details><summary>Full source</summary>

[[Our]] first task in designing a system for performing arithmetic on
[[polynomials]] is to decide [[just]] what a [[polynomial]] is.  [[Polynomials]] [[are]]
normally defined relative to certain variables (the indeterminates of the [[polynomial]]).  For simplicity, we will restrict
ourselves to [[polynomials]] [[having]] [[just]] [[one]] indeterminate ( univariate [[polynomials]] ). 54 We will define a [[polynomial]] to be a
sum of [[terms]], each of which is [[either]] a coefficient, a power of the
indeterminate, or a product of a coefficient [[and]] a power of the
indeterminate.  A coefficient is defined as an [[algebraic]] expression
that is not dependent upon the indeterminate of the [[polynomial]].  For
example,

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p6 -->

## 2.5.3 · 5 x 2

> [!summary] Takeaway
> 5 x 2 + 3 x + 7

**Key:** 5 x 2 + 3 x + 7 The source illustrates 5 x 2.

<details><summary>Brief (verbatim)</summary>

- 5 x 2 + 3 x + 7

</details>

<details><summary>Full source</summary>

5 x 2 + 3 x + 7

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p7 -->

## 2.5.3 · is a simple

> [!summary] Takeaway
> is a simple polynomial in x , and

**Key:** is a simple polynomial in x , and The source illustrates is a simple.

<details><summary>Brief (verbatim)</summary>

- is a simple polynomial in x , and

</details>

<details><summary>Full source</summary>

is a simple [[polynomial]] in x , [[and]]

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p8 -->

## 2.5.3 · y 2 + 1

> [!summary] Takeaway
> ( y 2 + 1) x 3 + (2 y ) x + 1

**Key:** ( y 2 + 1) x 3 + (2 y ) x + 1 The source illustrates y 2 + 1.

<details><summary>Brief (verbatim)</summary>

- ( y 2 + 1) x 3 + (2 y ) x + 1

</details>

<details><summary>Full source</summary>

( y 2 + 1) x 3 + (2 y ) x + 1

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p9 -->

## 2.5.3 · is a polynomial

> [!summary] Takeaway
> is a polynomial in x whose coefficients are polynomials in y .

**Key:** is a polynomial in x whose coefficients are polynomials in y . The source illustrates is a polynomial.

<details><summary>Brief (verbatim)</summary>

- is a polynomial in x whose coefficients are polynomials in y .

</details>

<details><summary>Full source</summary>

is a [[polynomial]] in x whose coefficients [[are]] [[polynomials]] in y .

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p10 -->

## 2.5.3 · Already we are

> [!summary] Takeaway
> Already we are skirting some thorny issues.

**Key:** Already we are skirting some thorny issues. Is the first of these polynomials the same as the polynomial 5 y 2 + 3 y + 7, or not?

<details><summary>Brief (verbatim)</summary>

- Already we are skirting some thorny issues.
- Is the first of these polynomials the same as the polynomial 5 y 2 + 3 y + 7, or not?

</details>

<details><summary>Full source</summary>

[[Already]] we [[are]] skirting some thorny issues.  Is the first of these
[[polynomials]] the same as the [[polynomial]] 5 y 2 + 3 y + 7, or not?  A
reasonable answer might be “yes, if we [[are]] considering a [[polynomial]]
purely as a mathematical function, [[but]] no, if we [[are]] considering a
[[polynomial]] to be a syntactic form.”  The second [[polynomial]] is
algebraically equivalent to a [[polynomial]] in y whose coefficients [[are]]
[[polynomials]] in x .  Should [[our]] system recognize this, or not?
[[Furthermore]], there [[are]] other ways to represent a [[polynomial]] – for
example, as a product of factors, or (for a univariate [[polynomial]]) as
the set of roots, or as a listing of the values of the [[polynomial]] at a
specified set of points. 55 We can finesse these questions by deciding that in [[our]]
[[algebraic-manipulation]] system a “[[polynomial]]” will be a
particular syntactic form, not [[its]] underlying mathematical meaning.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p11 -->

## 2.5.3 · Now we must

> [!summary] Takeaway
> Now we must consider how to go about doing arithmetic on polynomials.

**Key:** Now we must consider how to go about doing arithmetic on polynomials. In this simple system, we will consider only addition and multiplication.

<details><summary>Brief (verbatim)</summary>

- Now we must consider how to go about doing arithmetic on polynomials.
- In this simple system, we will consider only addition and multiplication.

</details>

<details><summary>Full source</summary>

Now we must consider [[how]] to go about doing arithmetic on [[polynomials]].
In this simple system, we will consider only [[addition]] [[and]]
multiplication.  [[Moreover]], we will insist that [[two]] [[polynomials]] to be
combined must have the same indeterminate.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p12 -->

## 2.5.3 · We will approach

> [!summary] Takeaway
> We will approach the design of our system by following the familiar discipline of data abstraction.

**Key:** We will approach the design of our system by following the familiar discipline of data abstraction. We will represent polynomials using a data structure called a poly , which consists of a variable and a collection of terms.

<details><summary>Brief (verbatim)</summary>

- We will approach the design of our system by following the familiar discipline of data abstraction.
- We will represent polynomials using a data structure called a poly , which consists of a variable and a collection of terms.

</details>

<details><summary>Full source</summary>

We will approach the [[design]] of [[our]] system by following the familiar
discipline of [[data]] abstraction.  We will represent [[polynomials]] [[using]] a
[[data]] structure called a poly , which consists of a variable [[and]] a collection of [[terms]].  We assume that we have selectors variable [[and]] term-[[list]] that extract those parts from a poly [[and]]
a constructor [[make-poly]] that assembles a
poly from a [[given]] variable [[and]] a term [[list]].
A variable will be [[just]] a symbol, so we can [[use]] the [[same-variable]]? procedure of [[section]] 2.3.2 to [[compare]] variables. The following [[procedures]] define [[addition]] [[and]] multiplication of polys:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p13 -->

## 2.5.3 · define (add-poly p1

> [!summary] Takeaway
> (define (add-poly p1 p2) (if (same-variable? (variable p1) (variable p2)) (make-poly (variable p1) (add-terms (term-list p1) (term-list p2))) (error "Polys not in same var -- ADD-POLY" (list p1 p2)))) (define (mul-poly p1 p2) (if (same-variable? (variable p1) (variable p2)) (make-poly (variable p1) (mul-terms (term-list p1) (term-list p2))) (error "Polys not in same var -- MUL-POLY" (list p1 p2))))

**Key:** (define (add-poly p1 p2) (if (same-variable? (variable p1) (variable p2)) (make-poly (variable p1) (add-terms (term-list p1) (term-list p2))) (error "Polys not in same var -- ADD-POLY" (list p1 p2)))) (define (mul-poly p1 p2) (if (same-variable? (variable p1) (variable p2)) (make-poly (variable p1) (mul-terms (term-list p1) (term-list p2))) (error "Polys not in same var -- MUL-POLY" (list p1 p2)))) The source illustrates define (add-poly p1.

<details><summary>Brief (verbatim)</summary>

- (define (add-poly p1 p2) (if (same-variable? (variable p1) (variable p2)) (make-poly (variable p1) (add-terms (term-list p1) (term-list p2))) (error "Polys not in same var -- ADD-POLY" (list p1 p2)))) (define (mul-poly p1 p2) (if (same-variable? (variable p1) (variable p2)) (make-poly (variable p1) (mul-terms (term-list p1) (term-list p2))) (error "Polys not in same var -- MUL-POLY" (list p1 p2))))

</details>

<details><summary>Full source</summary>

(define ([[add-poly]] p1 p2)

  (if ([[same-variable]]? (variable p1) (variable p2))

      ([[make-poly]] (variable p1)

                 ([[add-terms]] (term-[[list]] p1)

                            (term-[[list]] p2)))

      ([[error]] "Polys not in same var -- [[ADD-POLY]]"

             ([[list]] p1 p2))))
(define ([[mul-poly]] p1 p2)

  (if ([[same-variable]]? (variable p1) (variable p2))

      ([[make-poly]] (variable p1)

                 (mul-[[terms]] (term-[[list]] p1)

                            (term-[[list]] p2)))

      ([[error]] "Polys not in same var -- [[MUL-POLY]]"

             ([[list]] p1 p2))))

</details>

```scheme
(define (add-poly p1 p2)

  (if (same-variable? (variable p1) (variable p2))

      (make-poly (variable p1)

                 (add-terms (term-list p1)

                            (term-list p2)))

      (error "Polys not in same var -- ADD-POLY"

             (list p1 p2))))
(define (mul-poly p1 p2)

  (if (same-variable? (variable p1) (variable p2))

      (make-poly (variable p1)

                 (mul-terms (term-list p1)

                            (term-list p2)))

      (error "Polys not in same var -- MUL-POLY"

             (list p1 p2))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p14 -->

## 2.5.3 · To incorporate polynomials

> [!summary] Takeaway
> To incorporate polynomials into our generic arithmetic system, we need to supply them with type tags.

**Key:** To incorporate polynomials into our generic arithmetic system, we need to supply them with type tags. We'll use the tag polynomial , and install appropriate operations on tagged polynomials in the operation table.

<details><summary>Brief (verbatim)</summary>

- To incorporate polynomials into our generic arithmetic system, we need to supply them with type tags.
- We'll use the tag polynomial , and install appropriate operations on tagged polynomials in the operation table.

</details>

<details><summary>Full source</summary>

To incorporate [[polynomials]] into [[our]] generic arithmetic system, we need
to supply them with [[type]] tags.  We'll [[use]] the tag [[polynomial]] ,
[[and]] [[install]] appropriate operations on tagged [[polynomials]] in
the operation table.  We'll embed all [[our]] code
in an installation procedure for the [[polynomial]] package,
similar to the ones in
[[section]] 2.5.1 :

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p15 -->

## 2.5.3 · define (install-polynomial-package) ;; internal

> [!summary] Takeaway
> (define (install-polynomial-package) ;; internal procedures ;; representation of poly (define (make-poly variable term-list) (cons variable term-list)) (define (variable p) (car p)) (define (term-list p) (cdr p)) <procedures same-variable? and variable? from section 2.3.2> ;; representation of terms and term lists <procedures adjoin-term ...coeff from text below> ;; continued on next page (define (add-poly p1 p2) ...) <procedures used by add-poly> (define (mul-poly p1 p2) ...) <procedures used by mul-poly> ;; interface to rest of the system (define (tag p) (attach-tag 'polynomial p)) (put 'add '(polynomial polynomial) (lambda (p1 p2) (tag (add-poly p1 p2)))) (put 'mul '(polynomial polynomial) (lambda (p1 p2) (tag (mul-poly p1 p2)))) (put 'make 'polynomial (lambda (var terms) (tag (make-poly var terms)))) 'done)

**Key:** (define (install-polynomial-package) ;; internal procedures ;; representation of poly (define (make-poly variable term-list) (cons variable term-list)) (define (variable p) (car p)) (define (term-list p) (cdr p)) <procedures same-variable? and variable? from section 2.3.2> ;; representation of terms and term lists <procedures adjoin-term ...coeff from text below> ;; continued on next page (define (add-poly p1 p2) ...) <procedures used by add-poly> (define (mul-poly p1 p2) ...) <procedures used by mul-poly> ;; interface to rest of the system (define (tag p) (attach-tag 'polynomial p)) (put 'add '(polynomial polynomial) (lambda (p1 p2) (tag (add-poly p1 p2)))) (put 'mul '(polynomial polynomial) (lambda (p1 p2) (tag (mul-poly p1 p2)))) (put 'make 'polynomial (lambda (var terms) (tag (make-poly var terms)))) 'done) The source illustrates define (install-polynomial-package) ;; internal.

<details><summary>Brief (verbatim)</summary>

- (define (install-polynomial-package) ;; internal procedures ;; representation of poly (define (make-poly variable term-list) (cons variable term-list)) (define (variable p) (car p)) (define (term-list p) (cdr p)) <procedures same-variable? and variable? from section 2.3.2> ;; representation of terms and term lists <procedures adjoin-term ...coeff from text below> ;; continued on next page (define (add-poly p1 p2) ...) <procedures used by add-poly> (define (mul-poly p1 p2) ...) <procedures used by mul-poly> ;; interface to rest of the system (define (tag p) (attach-tag 'polynomial p)) (put 'add '(polynomial polynomial) (lambda (p1 p2) (tag (add-poly p1 p2)))) (put 'mul '(polynomial polynomial) (lambda (p1 p2) (tag (mul-poly p1 p2)))) (put 'make 'polynomial (lambda (var terms) (tag (make-poly var terms)))) 'done)

</details>

<details><summary>Full source</summary>

(define ([[install]]-[[polynomial]]-package)

  ;; internal [[procedures]]

  ;; representation of poly

  (define ([[make-poly]] variable term-[[list]])

    ([[cons]] variable term-[[list]]))

  (define (variable p) (car p))

  (define (term-[[list]] p) (cdr p))

  <[[procedures]] [[same-variable]]? [[and]] variable? from [[section]] 2.3.2>

  ;; representation of [[terms]] [[and]] term lists

  <[[procedures]] [[adjoin-term]] ...coeff from text below>


  ;; continued on [[next]] page


  (define ([[add-poly]] p1 p2) ...)

  <[[procedures]] used by [[add-poly]]>

  (define ([[mul-poly]] p1 p2) ...)

  <[[procedures]] used by [[mul-poly]]>

  ;; interface to rest of the system

  (define (tag p) ([[attach-tag]] '[[polynomial]] p))

  (put '[[add]] '([[polynomial]] [[polynomial]])

       (lambda (p1 p2) (tag ([[add-poly]] p1 p2))))

  (put 'mul '([[polynomial]] [[polynomial]])

       (lambda (p1 p2) (tag ([[mul-poly]] p1 p2))))

  (put '[[make]] '[[polynomial]]

       (lambda (var [[terms]]) (tag ([[make-poly]] var [[terms]]))))

  'done)

</details>

```scheme
(define (install-polynomial-package)

  ;; internal procedures

  ;; representation of poly

  (define (make-poly variable term-list)

    (cons variable term-list))

  (define (variable p) (car p))

  (define (term-list p) (cdr p))

  <procedures same-variable? and variable? from section 2.3.2>

  ;; representation of terms and term lists

  <procedures adjoin-term ...coeff from text below>


  ;; continued on next page


  (define (add-poly p1 p2) ...)

  <procedures used by add-poly>

  (define (mul-poly p1 p2) ...)

  <procedures used by mul-poly>

  ;; interface to rest of the system

  (define (tag p) (attach-tag 'polynomial p))

  (put 'add '(polynomial polynomial)

       (lambda (p1 p2) (tag (add-poly p1 p2))))

  (put 'mul '(polynomial polynomial)

       (lambda (p1 p2) (tag (mul-poly p1 p2))))

  (put 'make 'polynomial

       (lambda (var terms) (tag (make-poly var terms))))

  'done)
```

<!-- uri: book://sicp/ch2/sec2.5.3/p16 -->

## 2.5.3 · Polynomial addition is

> [!summary] Takeaway
> Polynomial addition is performed termwise.

**Key:** Polynomial addition is performed termwise. Terms of the same order (i.e., with the same power of the indeterminate) must be combined.

<details><summary>Brief (verbatim)</summary>

- Polynomial addition is performed termwise.
- Terms of the same order (i.e., with the same power of the indeterminate) must be combined.

</details>

<details><summary>Full source</summary>

[[Polynomial]] [[addition]] is performed termwise.  [[Terms]] of the same order
(i.e., with the same power of the indeterminate) must be combined.
This is done by forming a new term of the same order whose coefficient
is the sum of the coefficients of the addends.  [[Terms]] in [[one]] addend
for which there [[are]] no [[terms]] of the same order in the other addend [[are]]
simply accumulated into the sum [[polynomial]] being constructed.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p17 -->

## 2.5.3 · In order to

> [!summary] Takeaway
> In order to manipulate term lists, we will assume that we have a constructor the-empty-termlist that returns an empty term list and a constructor adjoin-term that adjoins a new term to a term list.

**Key:** In order to manipulate term lists, we will assume that we have a constructor the-empty-termlist that returns an empty term list and a constructor adjoin-term that adjoins a new term to a term list. We will also assume that we have a predicate empty-termlist? that tells if a given term list is empty, a selector first-term that extracts the highest-order term from a term list, and a selector rest-terms that returns all but the highest-order term.

<details><summary>Brief (verbatim)</summary>

- In order to manipulate term lists, we will assume that we have a constructor the-empty-termlist that returns an empty term list and a constructor adjoin-term that adjoins a new term to a term list.
- We will also assume that we have a predicate empty-termlist? that tells if a given term list is empty, a selector first-term that extracts the highest-order term from a term list, and a selector rest-terms that returns all but the highest-order term.

</details>

<details><summary>Full source</summary>

In order to manipulate term lists, we will assume that we have a
constructor the-[[empty-termlist]] that returns an [[empty]] term [[list]]
[[and]] a constructor [[adjoin-term]] that adjoins a new term to a term
[[list]].  We will also assume that we have a predicate [[empty-termlist]]? that tells if a [[given]] term [[list]] is [[empty]], a selector first-term that extracts the [[highest-order]] term from a term
[[list]], [[and]] a selector rest-[[terms]] that returns all [[but]] the [[highest-order]]
term.  To manipulate [[terms]], we will [[suppose]] that we have a
constructor [[make]]-term that constructs a term with [[given]]
order [[and]] coefficient, [[and]] selectors order [[and]] coeff that return, respectively, the order [[and]] the
coefficient of the term.  These operations allow us to consider [[both]]
[[terms]] [[and]] term lists as [[data]] abstractions, whose concrete
representations we can worry about separately.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p18 -->

## 2.5.3 · Here is the

> [!summary] Takeaway
> Here is the procedure that constructs the term list for the sum of two polynomials: 56

**Key:** Here is the procedure that constructs the term list for the sum of two polynomials: 56 The source illustrates here is the.

<details><summary>Brief (verbatim)</summary>

- Here is the procedure that constructs the term list for the sum of two polynomials: 56

</details>

<details><summary>Full source</summary>

[[Here]] is the procedure that constructs the term [[list]] for the sum of [[two]]
[[polynomials]]: 56

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p19 -->

## 2.5.3 · define (add-terms L1

> [!summary] Takeaway
> (define (add-terms L1 L2) (cond ((empty-termlist? L1) L2) ((empty-termlist? L2) L1) (else (let ((t1 (first-term L1)) (t2 (first-term L2))) (cond ((> (order t1) (order t2)) (adjoin-term t1 (add-terms (rest-terms L1) L2))) ((< (order t1) (order t2)) (adjoin-term t2 (add-terms L1 (rest-terms L2)))) (else (adjoin-term (make-term (order t1) (add (coeff t1) (coeff t2))) (add-terms (rest-terms L1) (rest-terms L2)))))))))

**Key:** (define (add-terms L1 L2) (cond ((empty-termlist? L1) L2) ((empty-termlist? L2) L1) (else (let ((t1 (first-term L1)) (t2 (first-term L2))) (cond ((> (order t1) (order t2)) (adjoin-term t1 (add-terms (rest-terms L1) L2))) ((< (order t1) (order t2)) (adjoin-term t2 (add-terms L1 (rest-terms L2)))) (else (adjoin-term (make-term (order t1) (add (coeff t1) (coeff t2))) (add-terms (rest-terms L1) (rest-terms L2))))))))) The source illustrates define (add-terms l1.

<details><summary>Brief (verbatim)</summary>

- (define (add-terms L1 L2) (cond ((empty-termlist? L1) L2) ((empty-termlist? L2) L1) (else (let ((t1 (first-term L1)) (t2 (first-term L2))) (cond ((> (order t1) (order t2)) (adjoin-term t1 (add-terms (rest-terms L1) L2))) ((< (order t1) (order t2)) (adjoin-term t2 (add-terms L1 (rest-terms L2)))) (else (adjoin-term (make-term (order t1) (add (coeff t1) (coeff t2))) (add-terms (rest-terms L1) (rest-terms L2)))))))))

</details>

<details><summary>Full source</summary>

(define ([[add-terms]] L1 L2)

  (cond (([[empty-termlist]]? L1) L2)

        (([[empty-termlist]]? L2) L1)

        ([[else]]

         ([[let]] ((t1 (first-term L1)) (t2 (first-term L2)))

           (cond ((> (order t1) (order t2))

                  ([[adjoin-term]]

                   t1 ([[add-terms]] (rest-[[terms]] L1) L2)))

                 ((< (order t1) (order t2))

                  ([[adjoin-term]]

                   t2 ([[add-terms]] L1 (rest-[[terms]] L2))))

                 ([[else]]

                  ([[adjoin-term]]

                   ([[make]]-term (order t1)

                              ([[add]] (coeff t1) (coeff t2)))

                   ([[add-terms]] (rest-[[terms]] L1)

                              (rest-[[terms]] L2)))))))))

</details>

```scheme
(define (add-terms L1 L2)

  (cond ((empty-termlist? L1) L2)

        ((empty-termlist? L2) L1)

        (else

         (let ((t1 (first-term L1)) (t2 (first-term L2)))

           (cond ((> (order t1) (order t2))

                  (adjoin-term

                   t1 (add-terms (rest-terms L1) L2)))

                 ((< (order t1) (order t2))

                  (adjoin-term

                   t2 (add-terms L1 (rest-terms L2))))

                 (else

                  (adjoin-term

                   (make-term (order t1)

                              (add (coeff t1) (coeff t2)))

                   (add-terms (rest-terms L1)

                              (rest-terms L2)))))))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p20 -->

## 2.5.3 · The most important

> [!summary] Takeaway
> The most important point to note here is that we used the generic addition procedure add to add together the coefficients of the terms being combined.

**Key:** The most important point to note here is that we used the generic addition procedure add to add together the coefficients of the terms being combined. This has powerful consequences, as we will see below.

<details><summary>Brief (verbatim)</summary>

- The most important point to note here is that we used the generic addition procedure add to add together the coefficients of the terms being combined.
- This has powerful consequences, as we will see below.

</details>

<details><summary>Full source</summary>

The most important point to [[note]] [[here]] is that we used the generic
[[addition]] procedure [[add]] to [[add]] together the coefficients of the
[[terms]] being combined.  This has powerful consequences, as we will [[see]]
below.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p21 -->

## 2.5.3 · In order to

> [!summary] Takeaway
> In order to multiply two term lists, we multiply each term of the first list by all the terms of the other list, repeatedly using mul-term-by-all-terms , which multiplies a given term by all terms in a given term list.

**Key:** In order to multiply two term lists, we multiply each term of the first list by all the terms of the other list, repeatedly using mul-term-by-all-terms , which multiplies a given term by all terms in a given term list. The resulting term lists (one for each term of the first list) are accumulated into a sum.

<details><summary>Brief (verbatim)</summary>

- In order to multiply two term lists, we multiply each term of the first list by all the terms of the other list, repeatedly using mul-term-by-all-terms , which multiplies a given term by all terms in a given term list.
- The resulting term lists (one for each term of the first list) are accumulated into a sum.

</details>

<details><summary>Full source</summary>

In order to multiply [[two]] term lists, we multiply each term of the
first [[list]] by all the [[terms]] of the other [[list]], repeatedly [[using]] [[mul-term-by-all-terms]] , which multiplies a [[given]] term by
all [[terms]] in a [[given]] term [[list]].  The resulting term lists ([[one]] for
each term of the first [[list]]) [[are]] accumulated into a sum.  [[Multiplying]]
[[two]] [[terms]] forms a term whose order is the sum of the orders of the
factors [[and]] whose coefficient is the product of the coefficients of
the factors:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p22 -->

## 2.5.3 · define (mul-terms L1

> [!summary] Takeaway
> (define (mul-terms L1 L2) (if (empty-termlist? L1) (the-empty-termlist) (add-terms (mul-term-by-all-terms (first-term L1) L2) (mul-terms (rest-terms L1) L2)))) (define (mul-term-by-all-terms t1 L) (if (empty-termlist? L) (the-empty-termlist) (let ((t2 (first-term L))) (adjoin-term (make-term (+ (order t1) (order t2)) (mul (coeff t1) (coeff t2))) (mul-term-by-all-terms t1 (rest-terms L))))))

**Key:** (define (mul-terms L1 L2) (if (empty-termlist? L1) (the-empty-termlist) (add-terms (mul-term-by-all-terms (first-term L1) L2) (mul-terms (rest-terms L1) L2)))) (define (mul-term-by-all-terms t1 L) (if (empty-termlist? L) (the-empty-termlist) (let ((t2 (first-term L))) (adjoin-term (make-term (+ (order t1) (order t2)) (mul (coeff t1) (coeff t2))) (mul-term-by-all-terms t1 (rest-terms L)))))) The source illustrates define (mul-terms l1.

<details><summary>Brief (verbatim)</summary>

- (define (mul-terms L1 L2) (if (empty-termlist? L1) (the-empty-termlist) (add-terms (mul-term-by-all-terms (first-term L1) L2) (mul-terms (rest-terms L1) L2)))) (define (mul-term-by-all-terms t1 L) (if (empty-termlist? L) (the-empty-termlist) (let ((t2 (first-term L))) (adjoin-term (make-term (+ (order t1) (order t2)) (mul (coeff t1) (coeff t2))) (mul-term-by-all-terms t1 (rest-terms L))))))

</details>

<details><summary>Full source</summary>

(define (mul-[[terms]] L1 L2)

  (if ([[empty-termlist]]? L1)

      (the-[[empty-termlist]])

      ([[add-terms]] ([[mul-term-by-all-terms]] (first-term L1) L2)

                 (mul-[[terms]] (rest-[[terms]] L1) L2))))

(define ([[mul-term-by-all-terms]] t1 L)

  (if ([[empty-termlist]]? L)

      (the-[[empty-termlist]])

      ([[let]] ((t2 (first-term L)))

        ([[adjoin-term]]

         ([[make]]-term (+ (order t1) (order t2))

                    (mul (coeff t1) (coeff t2)))

         ([[mul-term-by-all-terms]] t1 (rest-[[terms]] L))))))

</details>

```scheme
(define (mul-terms L1 L2)

  (if (empty-termlist? L1)

      (the-empty-termlist)

      (add-terms (mul-term-by-all-terms (first-term L1) L2)

                 (mul-terms (rest-terms L1) L2))))

(define (mul-term-by-all-terms t1 L)

  (if (empty-termlist? L)

      (the-empty-termlist)

      (let ((t2 (first-term L)))

        (adjoin-term

         (make-term (+ (order t1) (order t2))

                    (mul (coeff t1) (coeff t2)))

         (mul-term-by-all-terms t1 (rest-terms L))))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p23 -->

## 2.5.3 · This is really

> [!summary] Takeaway
> This is really all there is to polynomial addition and multiplication.

**Key:** This is really all there is to polynomial addition and multiplication. Notice that, since we operate on terms using the generic procedures add and mul , our polynomial package is automatically able to handle any type of coefficient that is known about by the generic arithmetic package.

<details><summary>Brief (verbatim)</summary>

- This is really all there is to polynomial addition and multiplication.
- Notice that, since we operate on terms using the generic procedures add and mul , our polynomial package is automatically able to handle any type of coefficient that is known about by the generic arithmetic package.

</details>

<details><summary>Full source</summary>

This is really all there is to [[polynomial]] [[addition]] [[and]] multiplication. Notice that, [[since]] we operate on [[terms]] [[using]] the generic [[procedures]] [[add]] [[and]] mul , [[our]] [[polynomial]] package is automatically able
to handle [[any]] [[type]] of coefficient that is known about by the generic
arithmetic package.  If we include a coercion mechanism such as [[one]] of
those discussed in [[section]] 2.5.2 ,
then we also [[are]] automatically able to handle operations on
[[polynomials]] of different coefficient types, such as

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p24 -->

## 2.5.3 · Because we installed

> [!summary] Takeaway
> Because we installed the polynomial addition and multiplication procedures add-poly and mul-poly in the generic arithmetic system as the add and mul operations for type polynomial , our system is also automatically able to handle polynomial operations such as

**Key:** Because we installed the polynomial addition and multiplication procedures add-poly and mul-poly in the generic arithmetic system as the add and mul operations for type polynomial , our system is also automatically able to handle polynomial operations such as The source illustrates because we installed.

<details><summary>Brief (verbatim)</summary>

- Because we installed the polynomial addition and multiplication procedures add-poly and mul-poly in the generic arithmetic system as the add and mul operations for type polynomial , our system is also automatically able to handle polynomial operations such as

</details>

<details><summary>Full source</summary>

Because we installed the [[polynomial]] [[addition]] [[and]]
multiplication [[procedures]] [[add-poly]] [[and]] [[mul-poly]] in the generic
arithmetic system as the [[add]] [[and]] mul operations
for [[type]] [[polynomial]] , [[our]] system is also
automatically able to handle [[polynomial]] operations such as

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p25 -->

## 2.5.3 · y + 1) x

> [!summary] Takeaway
> [( y + 1) x 2 + ( y 2 + 1) x + ( y - 1)] · [( y - 2) x + ( y 3 ) + 7]

**Key:** [( y + 1) x 2 + ( y 2 + 1) x + ( y - 1)] · [( y - 2) x + ( y 3 ) + 7] The source illustrates y + 1) x.

<details><summary>Brief (verbatim)</summary>

- [( y + 1) x 2 + ( y 2 + 1) x + ( y - 1)] · [( y - 2) x + ( y 3 ) + 7]

</details>

<details><summary>Full source</summary>

[( y + 1) x 2 + ( y 2 + 1) x + ( y - 1)] · [( y - 2) x + ( y 3 ) + 7]

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p26 -->

## 2.5.3 · The reason is

> [!summary] Takeaway
> The reason is that when the system tries to combine coefficients, it will dispatch through add and mul .

**Key:** The reason is that when the system tries to combine coefficients, it will dispatch through add and mul . Since the coefficients are themselves polynomials (in y ), these will be combined using add-poly and mul-poly .

<details><summary>Brief (verbatim)</summary>

- The reason is that when the system tries to combine coefficients, it will dispatch through add and mul .
- Since the coefficients are themselves polynomials (in y ), these will be combined using add-poly and mul-poly .

</details>

<details><summary>Full source</summary>

The reason is that when the system tries to combine coefficients, it
will dispatch through [[add]] [[and]] mul .  [[Since]] the coefficients
[[are]] themselves [[polynomials]] (in y ), these will be combined [[using]] [[add-poly]] [[and]] [[mul-poly]] .  The result is a kind of “[[data-directed]]
[[recursion]]” in which, for example, a [[call]] to [[mul-poly]] will result
in [[recursive]] [[calls]] to [[mul-poly]] in order to multiply the
coefficients.  If the coefficients of the coefficients were themselves
[[polynomials]] (as might be used to represent [[polynomials]] in three
variables), the [[data]] direction would ensure that the system would
follow through [[another]] level of [[recursive]] [[calls]], [[and]] so on through as
many levels as the structure of the [[data]] dictates. 57

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p27 -->

## 2.5.3 · Finally, we must

> [!summary] Takeaway
> Finally, we must confront the job of implementing a good representation for term lists.

**Key:** Finally, we must confront the job of implementing a good representation for term lists. A term list is, in effect, a set of coefficients keyed by the order of the term.

<details><summary>Brief (verbatim)</summary>

- Finally, we must confront the job of implementing a good representation for term lists.
- A term list is, in effect, a set of coefficients keyed by the order of the term.

</details>

<details><summary>Full source</summary>

Finally, we must confront the job of [[implementing]] a good
representation for term lists.  A term [[list]] is, in effect, a set of
coefficients keyed by the order of the term.  [[Hence]], [[any]] of the
methods for [[representing]] sets, as discussed in
[[section]] 2.3.3 , can be applied to this task.  On
the other hand, [[our]] [[procedures]] [[add-terms]] [[and]] mul-[[terms]] always
access term lists sequentially from highest to lowest order.  Thus, we
will [[use]] some kind of [[ordered]] [[list]] representation.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p28 -->

## 2.5.3 · How should we

> [!summary] Takeaway
> How should we structure the list that represents a term list?

**Key:** How should we structure the list that represents a term list? One consideration is the “density” of the polynomials we intend to manipulate.

<details><summary>Brief (verbatim)</summary>

- How should we structure the list that represents a term list?
- One consideration is the “density” of the polynomials we intend to manipulate.

</details>

<details><summary>Full source</summary>

[[How]] should we structure the [[list]] that represents a term [[list]]?  [[One]]
consideration is the “density” of the [[polynomials]] we intend to
manipulate.  A [[polynomial]] is said to be dense if it has nonzero
coefficients in [[terms]] of most orders.  If it has many zero [[terms]] it
is said to be sparse .  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p29 -->

## 2.5.3 · A: x 5

> [!summary] Takeaway
> A: x 5 + 2 x 4 + 3 x 2 - 2 x - 5

**Key:** A: x 5 + 2 x 4 + 3 x 2 - 2 x - 5 The source illustrates a: x 5.

<details><summary>Brief (verbatim)</summary>

- A: x 5 + 2 x 4 + 3 x 2 - 2 x - 5

</details>

<details><summary>Full source</summary>

A: x 5 + 2 x 4 + 3 x 2 - 2 x - 5

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p30 -->

## 2.5.3 · is a dense

> [!summary] Takeaway
> is a dense polynomial, whereas

**Key:** is a dense polynomial, whereas The source illustrates is a dense.

<details><summary>Brief (verbatim)</summary>

- is a dense polynomial, whereas

</details>

<details><summary>Full source</summary>

is a dense [[polynomial]], [[whereas]]

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p31 -->

## 2.5.3 · B: x 100

> [!summary] Takeaway
> B: x 100 + 2 x 2 + 1

**Key:** B: x 100 + 2 x 2 + 1 The source illustrates b: x 100.

<details><summary>Brief (verbatim)</summary>

- B: x 100 + 2 x 2 + 1

</details>

<details><summary>Full source</summary>

B: x 100 + 2 x 2 + 1

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p32 -->

## 2.5.3 · is sparse

> [!summary] Takeaway
> is sparse.

**Key:** is sparse. The source illustrates is sparse.

<details><summary>Brief (verbatim)</summary>

- is sparse.

</details>

<details><summary>Full source</summary>

is sparse.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p33 -->

## 2.5.3 · The term lists

> [!summary] Takeaway
> The term lists of dense polynomials are most efficiently represented as lists of the coefficients.

**Key:** The term lists of dense polynomials are most efficiently represented as lists of the coefficients. For example, A above would be nicely represented as (1 2 0 3 -2 -5) .

<details><summary>Brief (verbatim)</summary>

- The term lists of dense polynomials are most efficiently represented as lists of the coefficients.
- For example, A above would be nicely represented as (1 2 0 3 -2 -5) .

</details>

<details><summary>Full source</summary>

The term lists of dense [[polynomials]] [[are]] most efficiently represented
as lists of the coefficients.  For example, A above would be nicely
represented as (1 2 0 3 -2 -5) .  The order of a term in this
representation is the length of the sublist beginning with that term's
coefficient, decremented by 1. 58 This would be a terrible representation for a
sparse [[polynomial]] such as B : There would be a giant [[list]] of zeros
punctuated by a few lonely nonzero [[terms]].  A more reasonable
representation of the term [[list]] of a sparse [[polynomial]] is as a [[list]] of
the nonzero [[terms]], where each term is a [[list]] containing the order of the
term [[and]] the coefficient for that order.  In such a [[scheme]], [[polynomial]] B is efficiently represented as ((100 1) (2 2) (0 1)) .  As
most [[polynomial]] manipulations [[are]] performed on sparse [[polynomials]], we
will [[use]] this method.  We will assume that term lists [[are]] represented
as lists of [[terms]], arranged from [[highest-order]] to [[lowest-order]] term.
[[Once]] we have made this decision, [[implementing]] the selectors [[and]]
constructors for [[terms]] [[and]] term lists is straightforward: 59

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p34 -->

## 2.5.3 · define (adjoin-term term

> [!summary] Takeaway
> (define (adjoin-term term term-list) (if (=zero? (coeff term)) term-list (cons term term-list))) (define (the-empty-termlist) '()) (define (first-term term-list) (car term-list)) (define (rest-terms term-list) (cdr term-list)) (define (empty-termlist? term-list) (null? term-list)) (define (make-term order coeff) (list order coeff)) (define (order term) (car term)) (define (coeff term) (cadr term))

**Key:** (define (adjoin-term term term-list) (if (=zero? (coeff term)) term-list (cons term term-list))) (define (the-empty-termlist) '()) (define (first-term term-list) (car term-list)) (define (rest-terms term-list) (cdr term-list)) (define (empty-termlist? term-list) (null? term-list)) (define (make-term order coeff) (list order coeff)) (define (order term) (car term)) (define (coeff term) (cadr term)) The source illustrates define (adjoin-term term.

<details><summary>Brief (verbatim)</summary>

- (define (adjoin-term term term-list) (if (=zero? (coeff term)) term-list (cons term term-list))) (define (the-empty-termlist) '()) (define (first-term term-list) (car term-list)) (define (rest-terms term-list) (cdr term-list)) (define (empty-termlist? term-list) (null? term-list)) (define (make-term order coeff) (list order coeff)) (define (order term) (car term)) (define (coeff term) (cadr term))

</details>

<details><summary>Full source</summary>

(define ([[adjoin-term]] term term-[[list]])

  (if (=zero? (coeff term))

      term-[[list]]

      ([[cons]] term term-[[list]])))
(define (the-[[empty-termlist]]) '())
(define (first-term term-[[list]]) (car term-[[list]]))
(define (rest-[[terms]] term-[[list]]) (cdr term-[[list]]))
(define ([[empty-termlist]]? term-[[list]]) (null? term-[[list]]))
(define ([[make]]-term order coeff) ([[list]] order coeff))
(define (order term) (car term))
(define (coeff term) (cadr term))

</details>

```scheme
(define (adjoin-term term term-list)

  (if (=zero? (coeff term))

      term-list

      (cons term term-list)))
(define (the-empty-termlist) '())
(define (first-term term-list) (car term-list))
(define (rest-terms term-list) (cdr term-list))
(define (empty-termlist? term-list) (null? term-list))
(define (make-term order coeff) (list order coeff))
(define (order term) (car term))
(define (coeff term) (cadr term))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p35 -->

## 2.5.3 · where =zero? is

> [!summary] Takeaway
> where =zero? is as defined in exercise 2.80 .

**Key:** where =zero? is as defined in exercise 2.80 . (See also exercise 2.87 below.)

<details><summary>Brief (verbatim)</summary>

- where =zero? is as defined in exercise 2.80 .
- (See also exercise 2.87 below.)

</details>

<details><summary>Full source</summary>

where =zero? is as defined in
exercise 2.80 .  ([[See]] also exercise 2.87 below.)

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p36 -->

## 2.5.3 · Users of the

> [!summary] Takeaway
> Users of the polynomial package will create (tagged) polynomials by means of the procedure:

**Key:** Users of the polynomial package will create (tagged) polynomials by means of the procedure: The source illustrates users of the.

<details><summary>Brief (verbatim)</summary>

- Users of the polynomial package will create (tagged) polynomials by means of the procedure:

</details>

<details><summary>Full source</summary>

[[Users]] of the [[polynomial]] package
will create (tagged) [[polynomials]] by means of the procedure:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p37 -->

## 2.5.3 · define (make-polynomial var

> [!summary] Takeaway
> (define (make-polynomial var terms) ((get 'make 'polynomial) var terms))

**Key:** (define (make-polynomial var terms) ((get 'make 'polynomial) var terms)) The source illustrates define (make-polynomial var.

<details><summary>Brief (verbatim)</summary>

- (define (make-polynomial var terms) ((get 'make 'polynomial) var terms))

</details>

<details><summary>Full source</summary>

(define ([[make-polynomial]] var [[terms]])

  (([[get]] '[[make]] '[[polynomial]]) var [[terms]]))

</details>

```scheme
(define (make-polynomial var terms)

  ((get 'make 'polynomial) var terms))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p38 -->

## 2.5.3 · Exercise 2.87

> [!summary] Takeaway
> Exercise 2.87.

**Key:** Exercise 2.87. Install =zero? for polynomials in the generic arithmetic package.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.87.
- Install =zero? for polynomials in the generic arithmetic package.

</details>

<details><summary>Full source</summary>

Exercise 2.87. [[Install]] =zero? for [[polynomials]] in the generic arithmetic
package.  This will allow [[adjoin-term]] to work for [[polynomials]]
with coefficients that [[are]] themselves [[polynomials]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p39 -->

## 2.5.3 · Exercise 2.88

> [!summary] Takeaway
> Exercise 2.88.

**Key:** Exercise 2.88. Extend the polynomial system to include subtraction of polynomials.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.88.
- Extend the polynomial system to include subtraction of polynomials.

</details>

<details><summary>Full source</summary>

Exercise 2.88. [[Extend]] the [[polynomial]] system to include subtraction of [[polynomials]].
([[Hint]]: [[You]] may [[find]] it helpful to define a generic negation operation.)

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p40 -->

## 2.5.3 · Exercise 2.89

> [!summary] Takeaway
> Exercise 2.89.

**Key:** Exercise 2.89. Define procedures that implement the term-list representation described above as appropriate for dense polynomials.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.89.
- Define procedures that implement the term-list representation described above as appropriate for dense polynomials.

</details>

<details><summary>Full source</summary>

Exercise 2.89. Define [[procedures]] that [[implement]] the term-[[list]] representation
described above as appropriate for dense [[polynomials]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p41 -->

## 2.5.3 · Exercise 2.90

> [!summary] Takeaway
> Exercise 2.90.

**Key:** Exercise 2.90. Suppose we want to have a polynomial system that is efficient for both sparse and dense polynomials.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.90.
- Suppose we want to have a polynomial system that is efficient for both sparse and dense polynomials.

</details>

<details><summary>Full source</summary>

Exercise 2.90. [[Suppose]] we want to have a [[polynomial]] system that is efficient for [[both]]
sparse [[and]] dense [[polynomials]].  [[One]] way to do this is to allow [[both]]
kinds of term-[[list]] representations in [[our]] system.  The situation is
analogous to the [[complex-number]] example of [[section]] 2.4 ,
where we allowed [[both]] rectangular [[and]] polar representations.
To do this we must distinguish different types of term lists [[and]] [[make]]
the operations on term lists generic.  [[Redesign]] the [[polynomial]] system
to [[implement]] this generalization.  This is a major effort, not a local
[[change]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p42 -->

## 2.5.3 · Exercise 2.91

> [!summary] Takeaway
> Exercise 2.91.

**Key:** Exercise 2.91. A univariate polynomial can be divided by another one to produce a polynomial quotient and a polynomial remainder.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.91.
- A univariate polynomial can be divided by another one to produce a polynomial quotient and a polynomial remainder.

</details>

<details><summary>Full source</summary>

Exercise 2.91. A univariate [[polynomial]] can be divided by [[another]] [[one]] to [[produce]] a
[[polynomial]] quotient [[and]] a [[polynomial]] remainder.  For example,

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p43 -->

## 2.5.3 · Division can be

> [!summary] Takeaway
> Division can be performed via long division.

**Key:** Division can be performed via long division. That is, divide the highest-order term of the dividend by the highest-order term of the divisor.

<details><summary>Brief (verbatim)</summary>

- Division can be performed via long division.
- That is, divide the highest-order term of the dividend by the highest-order term of the divisor.

</details>

<details><summary>Full source</summary>

[[Division]] can be performed via long [[division]].
That is, divide the [[highest-order]] term of the dividend by
the [[highest-order]] term of the divisor.  The result is the first term of the
quotient.  [[Next]], multiply the result by the divisor, subtract that
from the dividend, [[and]] [[produce]] the rest of the answer by recursively
dividing the difference by the divisor.  Stop when the order of the
divisor exceeds the order of the dividend [[and]] declare the dividend to
be the remainder.  Also, if the dividend ever becomes zero, return
zero as [[both]] quotient [[and]] remainder.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p44 -->

## 2.5.3 · We can design

> [!summary] Takeaway
> We can design a div-poly procedure on the model of add-poly and mul-poly .

**Key:** We can design a div-poly procedure on the model of add-poly and mul-poly . The procedure checks to see if the two polys have the same variable.

<details><summary>Brief (verbatim)</summary>

- We can design a div-poly procedure on the model of add-poly and mul-poly .
- The procedure checks to see if the two polys have the same variable.

</details>

<details><summary>Full source</summary>

We can [[design]] a [[div-poly]] procedure on the model of [[add-poly]] [[and]] [[mul-poly]] . The procedure checks to [[see]] if the [[two]] polys have
the same variable.  If so, [[div-poly]] strips off the variable [[and]]
passes the problem to [[div-terms]] , which performs the [[division]]
operation on term lists. [[Div-poly]] finally reattaches the variable
to the result supplied by [[div-terms]] .  It is convenient
to [[design]] [[div-terms]] to [[compute]] [[both]] the quotient [[and]] the remainder
of a [[division]]. [[Div-terms]] can take [[two]] term lists as arguments [[and]]
return a [[list]] of the quotient term [[list]] [[and]] the remainder term [[list]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p45 -->

## 2.5.3 · Complete the following

> [!summary] Takeaway
> Complete the following definition of div-terms by filling in the missing expressions.

**Key:** Complete the following definition of div-terms by filling in the missing expressions. Use this to implement div-poly , which takes two polys as arguments and returns a list of the quotient and remainder polys.

<details><summary>Brief (verbatim)</summary>

- Complete the following definition of div-terms by filling in the missing expressions.
- Use this to implement div-poly , which takes two polys as arguments and returns a list of the quotient and remainder polys.

</details>

<details><summary>Full source</summary>

[[Complete]] the following definition of [[div-terms]] by filling in the
missing expressions.  [[Use]] this to [[implement]] [[div-poly]] , which takes
[[two]] polys as arguments [[and]] returns a [[list]] of the quotient [[and]]
remainder polys.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p46 -->

## 2.5.3 · define (div-terms L1

> [!summary] Takeaway
> (define (div-terms L1 L2) (if (empty-termlist? L1) (list (the-empty-termlist) (the-empty-termlist)) (let ((t1 (first-term L1)) (t2 (first-term L2))) (if (> (order t2) (order t1)) (list (the-empty-termlist) L1) (let ((new-c (div (coeff t1) (coeff t2))) (new-o (- (order t1) (order t2)))) (let ((rest-of-result <compute rest of result recursively> )) <form complete result> ))))))

**Key:** (define (div-terms L1 L2) (if (empty-termlist? L1) (list (the-empty-termlist) (the-empty-termlist)) (let ((t1 (first-term L1)) (t2 (first-term L2))) (if (> (order t2) (order t1)) (list (the-empty-termlist) L1) (let ((new-c (div (coeff t1) (coeff t2))) (new-o (- (order t1) (order t2)))) (let ((rest-of-result <compute rest of result recursively> )) <form complete result> )))))) The source illustrates define (div-terms l1.

<details><summary>Brief (verbatim)</summary>

- (define (div-terms L1 L2) (if (empty-termlist? L1) (list (the-empty-termlist) (the-empty-termlist)) (let ((t1 (first-term L1)) (t2 (first-term L2))) (if (> (order t2) (order t1)) (list (the-empty-termlist) L1) (let ((new-c (div (coeff t1) (coeff t2))) (new-o (- (order t1) (order t2)))) (let ((rest-of-result <compute rest of result recursively> )) <form complete result> ))))))

</details>

<details><summary>Full source</summary>

(define ([[div-terms]] L1 L2)

  (if ([[empty-termlist]]? L1)

      ([[list]] (the-[[empty-termlist]]) (the-[[empty-termlist]]))

      ([[let]] ((t1 (first-term L1))

            (t2 (first-term L2)))

        (if (> (order t2) (order t1))

            ([[list]] (the-[[empty-termlist]]) L1)

            ([[let]] ((new-c (div (coeff t1) (coeff t2)))

                  (new-o (- (order t1) (order t2))))

              ([[let]] ((rest-of-result

                     <[[compute]] rest of result recursively>

                     ))

                <form [[complete]] result>

                ))))))

</details>

```scheme
(define (div-terms L1 L2)

  (if (empty-termlist? L1)

      (list (the-empty-termlist) (the-empty-termlist))

      (let ((t1 (first-term L1))

            (t2 (first-term L2)))

        (if (> (order t2) (order t1))

            (list (the-empty-termlist) L1)

            (let ((new-c (div (coeff t1) (coeff t2)))

                  (new-o (- (order t1) (order t2))))

              (let ((rest-of-result

                     <compute rest of result recursively>

                     ))

                <form complete result>

                ))))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p47 -->

## 2.5.3 · Our polynomial system

> [!summary] Takeaway
> Our polynomial system illustrates how objects of one type (polynomials) may in fact be complex objects that have objects of many different types as parts.

**Key:** Our polynomial system illustrates how objects of one type (polynomials) may in fact be complex objects that have objects of many different types as parts. This poses no real difficulty in defining generic operations.

<details><summary>Brief (verbatim)</summary>

- Our polynomial system illustrates how objects of one type (polynomials) may in fact be complex objects that have objects of many different types as parts.
- This poses no real difficulty in defining generic operations.

</details>

<details><summary>Full source</summary>

[[Our]] [[polynomial]] system illustrates [[how]] [[objects]] of [[one]] [[type]]
([[polynomials]]) may in fact be complex [[objects]] that have [[objects]] of many
different types as parts.  This poses no real difficulty in [[defining]]
generic operations.  We need only [[install]] appropriate generic operations
for performing the necessary manipulations of the parts of the
[[compound]] types.  In fact, we saw that [[polynomials]] form a kind of
“[[recursive]] [[data]] abstraction,” in that parts of a [[polynomial]] may
themselves be [[polynomials]].  [[Our]] generic operations [[and]] [[our]]
[[data-directed]] programming style can handle this complication without
much trouble.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p48 -->

## 2.5.3 · On the other

> [!summary] Takeaway
> On the other hand, polynomial algebra is a system for which the data types cannot be naturally arranged in a tower.

**Key:** On the other hand, polynomial algebra is a system for which the data types cannot be naturally arranged in a tower. For instance, it is possible to have polynomials in x whose coefficients are polynomials in y .

<details><summary>Brief (verbatim)</summary>

- On the other hand, polynomial algebra is a system for which the data types cannot be naturally arranged in a tower.
- For instance, it is possible to have polynomials in x whose coefficients are polynomials in y .

</details>

<details><summary>Full source</summary>

On the other hand, [[polynomial]] algebra is a system for which the [[data]]
types cannot be naturally arranged in a tower.  For instance, it is
possible to have [[polynomials]] in x whose coefficients [[are]] [[polynomials]]
in y .  It is also possible to have [[polynomials]] in y whose
coefficients [[are]] [[polynomials]] in x .  [[Neither]] of these types is
“above” the other in [[any]] natural way, [[yet]] it is [[often]] necessary to
[[add]] together [[elements]] from each set.  There [[are]] several ways to do
this.  [[One]] possibility is to convert [[one]] [[polynomial]] to the [[type]] of the
other by expanding [[and]] rearranging [[terms]] so that [[both]] [[polynomials]] have
the same principal variable.  [[One]] can impose a towerlike structure on
this by ordering the variables [[and]] thus always [[converting]] [[any]]
[[polynomial]] to a “canonical form” with the [[highest-priority]] variable
dominant [[and]] the [[lower-priority]] variables buried in the coefficients.
This strategy works fairly well, except that the conversion may expand
a [[polynomial]] unnecessarily, making it hard to [[read]] [[and]] perhaps less
efficient to work with.  The tower strategy is certainly not natural
for this domain or for [[any]] domain where the user can [[invent]] new types
dynamically [[using]] old types in various [[combining]] forms, such as
trigonometric functions, power series, [[and]] integrals.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p49 -->

## 2.5.3 · It should not

> [!summary] Takeaway
> It should not be surprising that controlling coercion is a serious problem in the design of large-scale algebraic-manipulation systems.

**Key:** It should not be surprising that controlling coercion is a serious problem in the design of large-scale algebraic-manipulation systems. Much of the complexity of such systems is concerned with relationships among diverse types.

<details><summary>Brief (verbatim)</summary>

- It should not be surprising that controlling coercion is a serious problem in the design of large-scale algebraic-manipulation systems.
- Much of the complexity of such systems is concerned with relationships among diverse types.

</details>

<details><summary>Full source</summary>

It should not be surprising that controlling coercion is a serious
problem in the [[design]] of [[large-scale]] [[algebraic-manipulation]] systems.
Much of the complexity of such systems is concerned with relationships
[[among]] diverse types.  [[Indeed]], it is fair to say that we do not [[yet]]
completely understand coercion.  In fact, we do not [[yet]] completely
understand the concept of a [[data]] [[type]].  [[Nevertheless]], what we know
provides us with powerful structuring [[and]] [[modularity]] principles to
support the [[design]] of large systems.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p50 -->

## 2.5.3 · Exercise 2.92

> [!summary] Takeaway
> Exercise 2.92.

**Key:** Exercise 2.92. By imposing an ordering on variables, extend the polynomial package so that addition and multiplication of polynomials works for polynomials in different variables.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.92.
- By imposing an ordering on variables, extend the polynomial package so that addition and multiplication of polynomials works for polynomials in different variables.

</details>

<details><summary>Full source</summary>

Exercise 2.92. By imposing an ordering on variables, [[extend]] the [[polynomial]] package so
that [[addition]] [[and]] multiplication of [[polynomials]] works for [[polynomials]]
in different variables.  (This is not easy!)

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p51 -->

## 2.5.3 · We can extend

> [!summary] Takeaway
> We can extend our generic arithmetic system to include rational functions .

**Key:** We can extend our generic arithmetic system to include rational functions . These are “fractions” whose numerator and denominator are polynomials, such as

<details><summary>Brief (verbatim)</summary>

- We can extend our generic arithmetic system to include rational functions .
- These are “fractions” whose numerator and denominator are polynomials, such as

</details>

<details><summary>Full source</summary>

We can [[extend]] [[our]] generic arithmetic system to include rational
functions .  These [[are]] “fractions” whose numerator [[and]] denominator
[[are]] [[polynomials]], such as

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p52 -->

## 2.5.3 · The system should

> [!summary] Takeaway
> The system should be able to add, subtract, multiply, and divide rational functions, and to perform such computations as

**Key:** The system should be able to add, subtract, multiply, and divide rational functions, and to perform such computations as The source illustrates the system should.

<details><summary>Brief (verbatim)</summary>

- The system should be able to add, subtract, multiply, and divide rational functions, and to perform such computations as

</details>

<details><summary>Full source</summary>

The system should be able to [[add]], subtract, multiply, [[and]] divide
rational functions, [[and]] to perform such computations as

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p53 -->

## 2.5.3 · Here the sum

> [!summary] Takeaway
> (Here the sum has been simplified by removing common factors.

**Key:** (Here the sum has been simplified by removing common factors. Ordinary “cross multiplication” would have produced a fourth-degree polynomial over a fifth-degree polynomial.)

<details><summary>Brief (verbatim)</summary>

- (Here the sum has been simplified by removing common factors.
- Ordinary “cross multiplication” would have produced a fourth-degree polynomial over a fifth-degree polynomial.)

</details>

<details><summary>Full source</summary>

([[Here]] the sum has been simplified by removing common factors.
Ordinary “cross multiplication” would have produced a
[[fourth-degree]] [[polynomial]] over a [[fifth-degree]] [[polynomial]].)

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p54 -->

## 2.5.3 · If we modify

> [!summary] Takeaway
> If we modify our rational-arithmetic package so that it uses generic operations, then it will do what we want, except for the problem of reducing fractions to lowest terms.

**Key:** If we modify our rational-arithmetic package so that it uses generic operations, then it will do what we want, except for the problem of reducing fractions to lowest terms. The source illustrates if we modify.

<details><summary>Brief (verbatim)</summary>

- If we modify our rational-arithmetic package so that it uses generic operations, then it will do what we want, except for the problem of reducing fractions to lowest terms.

</details>

<details><summary>Full source</summary>

If we [[modify]] [[our]] rational-arithmetic package so that it uses generic
operations, then it will do what we want, except for the problem
of reducing fractions to lowest [[terms]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p55 -->

## 2.5.3 · Exercise 2.93

> [!summary] Takeaway
> Exercise 2.93.

**Key:** Exercise 2.93. Modify the rational-arithmetic package to use generic operations, but change make-rat so that it does not attempt to reduce fractions to lowest terms.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.93.
- Modify the rational-arithmetic package to use generic operations, but change make-rat so that it does not attempt to reduce fractions to lowest terms.

</details>

<details><summary>Full source</summary>

Exercise 2.93. [[Modify]] the rational-arithmetic package to [[use]] generic operations, [[but]]
[[change]] [[make-rat]] so that it [[does]] not attempt to reduce fractions
to lowest [[terms]].  [[Test]] [[your]] system by [[calling]] [[make-rational]] on
[[two]] [[polynomials]] to [[produce]] a rational function

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p56 -->

## 2.5.3 · define p1 (make-polynomial

> [!summary] Takeaway
> (define p1 (make-polynomial 'x '((2 1)(0 1)))) (define p2 (make-polynomial 'x '((3 1)(0 1)))) (define rf (make-rational p2 p1))

**Key:** (define p1 (make-polynomial 'x '((2 1)(0 1)))) (define p2 (make-polynomial 'x '((3 1)(0 1)))) (define rf (make-rational p2 p1)) The source illustrates define p1 (make-polynomial.

<details><summary>Brief (verbatim)</summary>

- (define p1 (make-polynomial 'x '((2 1)(0 1)))) (define p2 (make-polynomial 'x '((3 1)(0 1)))) (define rf (make-rational p2 p1))

</details>

<details><summary>Full source</summary>

(define p1 ([[make-polynomial]] 'x '((2 1)(0 1))))

(define p2 ([[make-polynomial]] 'x '((3 1)(0 1))))

(define rf ([[make-rational]] p2 p1))

</details>

```scheme
(define p1 (make-polynomial 'x '((2 1)(0 1))))

(define p2 (make-polynomial 'x '((3 1)(0 1))))

(define rf (make-rational p2 p1))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p57 -->

## 2.5.3 · Now add rf

> [!summary] Takeaway
> Now add rf to itself, using add .

**Key:** Now add rf to itself, using add . You will observe that this addition procedure does not reduce fractions to lowest terms.

<details><summary>Brief (verbatim)</summary>

- Now add rf to itself, using add .
- You will observe that this addition procedure does not reduce fractions to lowest terms.

</details>

<details><summary>Full source</summary>

Now [[add]] rf to itself, [[using]] [[add]] . [[You]] will observe that
this [[addition]] procedure [[does]] not reduce fractions to lowest [[terms]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p58 -->

## 2.5.3 · We can reduce

> [!summary] Takeaway
> We can reduce polynomial fractions to lowest terms using the same idea we used with integers: modifying make-rat to divide both the numerator and the denominator by their greatest common divisor.

**Key:** We can reduce polynomial fractions to lowest terms using the same idea we used with integers: modifying make-rat to divide both the numerator and the denominator by their greatest common divisor. The notion of “greatest common divisor” makes sense for polynomials.

<details><summary>Brief (verbatim)</summary>

- We can reduce polynomial fractions to lowest terms using the same idea we used with integers: modifying make-rat to divide both the numerator and the denominator by their greatest common divisor.
- The notion of “greatest common divisor” makes sense for polynomials.

</details>

<details><summary>Full source</summary>

We can reduce [[polynomial]] fractions to lowest [[terms]] [[using]] the same idea
we used with integers: modifying [[make-rat]] to divide [[both]] the
numerator [[and]] the denominator by [[their]] greatest common divisor.  The
notion of “greatest common divisor” makes sense for [[polynomials]].  In
fact, we can [[compute]] the [[GCD]] of [[two]] [[polynomials]] [[using]] essentially the
same [[Euclid]]'s [[Algorithm]] that works for integers. 60 The
integer version is

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p59 -->

## 2.5.3 · define (gcd a

> [!summary] Takeaway
> (define (gcd a b) (if (= b 0) a (gcd b (remainder a b))))

**Key:** (define (gcd a b) (if (= b 0) a (gcd b (remainder a b)))) The source illustrates define (gcd a.

<details><summary>Brief (verbatim)</summary>

- (define (gcd a b) (if (= b 0) a (gcd b (remainder a b))))

</details>

<details><summary>Full source</summary>

(define ([[gcd]] a b)

  (if (= b 0)

      a

      ([[gcd]] b (remainder a b))))

</details>

```scheme
(define (gcd a b)

  (if (= b 0)

      a

      (gcd b (remainder a b))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p60 -->

## 2.5.3 · Using this, we

> [!summary] Takeaway
> Using this, we could make the obvious modification to define a GCD operation that works on term lists:

**Key:** Using this, we could make the obvious modification to define a GCD operation that works on term lists: The source illustrates using this, we.

<details><summary>Brief (verbatim)</summary>

- Using this, we could make the obvious modification to define a GCD operation that works on term lists:

</details>

<details><summary>Full source</summary>

[[Using]] this, we could [[make]] the obvious modification to define a [[GCD]]
operation that works on term lists:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p61 -->

## 2.5.3 · define (gcd-terms a

> [!summary] Takeaway
> (define (gcd-terms a b) (if (empty-termlist? b) a (gcd-terms b (remainder-terms a b))))

**Key:** (define (gcd-terms a b) (if (empty-termlist? b) a (gcd-terms b (remainder-terms a b)))) The source illustrates define (gcd-terms a.

<details><summary>Brief (verbatim)</summary>

- (define (gcd-terms a b) (if (empty-termlist? b) a (gcd-terms b (remainder-terms a b))))

</details>

<details><summary>Full source</summary>

(define ([[gcd-terms]] a b)

  (if ([[empty-termlist]]? b)

      a

      ([[gcd-terms]] b ([[remainder-terms]] a b))))

</details>

```scheme
(define (gcd-terms a b)

  (if (empty-termlist? b)

      a

      (gcd-terms b (remainder-terms a b))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p62 -->

## 2.5.3 · where remainder-terms picks

> [!summary] Takeaway
> where remainder-terms picks out the remainder component of the list returned by the term-list division operation div-terms that was implemented in exercise 2.91 .

**Key:** where remainder-terms picks out the remainder component of the list returned by the term-list division operation div-terms that was implemented in exercise 2.91 . The source illustrates where remainder-terms picks.

<details><summary>Brief (verbatim)</summary>

- where remainder-terms picks out the remainder component of the list returned by the term-list division operation div-terms that was implemented in exercise 2.91 .

</details>

<details><summary>Full source</summary>

where [[remainder-terms]] picks out the remainder component of the
[[list]] returned by the term-[[list]] [[division]] operation [[div-terms]] that
was implemented in exercise 2.91 .

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p63 -->

## 2.5.3 · Exercise 2.94

> [!summary] Takeaway
> Exercise 2.94.

**Key:** Exercise 2.94. Using div-terms , implement the procedure remainder-terms and use this to define gcd-terms as above.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.94.
- Using div-terms , implement the procedure remainder-terms and use this to define gcd-terms as above.

</details>

<details><summary>Full source</summary>

Exercise 2.94. [[Using]] [[div-terms]] , [[implement]] the procedure [[remainder-terms]] [[and]]
[[use]] this to define [[gcd-terms]] as above.  Now [[write]] a procedure [[gcd]]-poly that computes the [[polynomial]] [[GCD]] of [[two]] polys.
(The procedure should signal an [[error]] if the [[two]] polys [[are]] not
in the same variable.)  [[Install]] in the system a generic operation [[greatest-common-divisor]] that reduces to [[gcd]]-poly for [[polynomials]]
[[and]] to ordinary [[gcd]] for ordinary [[numbers]].  As a [[test]], [[try]]

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p64 -->

## 2.5.3 · define p1 (make-polynomial

> [!summary] Takeaway
> (define p1 (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2)))) (define p2 (make-polynomial 'x '((3 1) (1 -1)))) (greatest-common-divisor p1 p2)

**Key:** (define p1 (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2)))) (define p2 (make-polynomial 'x '((3 1) (1 -1)))) (greatest-common-divisor p1 p2) The source illustrates define p1 (make-polynomial.

<details><summary>Brief (verbatim)</summary>

- (define p1 (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2)))) (define p2 (make-polynomial 'x '((3 1) (1 -1)))) (greatest-common-divisor p1 p2)

</details>

<details><summary>Full source</summary>

(define p1 ([[make-polynomial]] 'x '((4 1) (3 -1) (2 -2) (1 2))))

(define p2 ([[make-polynomial]] 'x '((3 1) (1 -1))))

([[greatest-common-divisor]] p1 p2)

</details>

```scheme
(define p1 (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2))))

(define p2 (make-polynomial 'x '((3 1) (1 -1))))

(greatest-common-divisor p1 p2)
```

<!-- uri: book://sicp/ch2/sec2.5.3/p65 -->

## 2.5.3 · and check your

> [!summary] Takeaway
> and check your result by hand.

**Key:** and check your result by hand. The source illustrates and check your.

<details><summary>Brief (verbatim)</summary>

- and check your result by hand.

</details>

<details><summary>Full source</summary>

[[and]] [[check]] [[your]] result by hand.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p66 -->

## 2.5.3 · Exercise 2.95

> [!summary] Takeaway
> Exercise 2.95.

**Key:** Exercise 2.95. Define P 1 , P 2 , and P 3 to be the polynomials

<details><summary>Brief (verbatim)</summary>

- Exercise 2.95.
- Define P 1 , P 2 , and P 3 to be the polynomials

</details>

<details><summary>Full source</summary>

Exercise 2.95. Define P 1 , P 2 , [[and]] P 3 to be the [[polynomials]]

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p67 -->

## 2.5.3 · P 1 : x

> [!summary] Takeaway
> P 1 : x 2 - 2 x + 1

**Key:** P 1 : x 2 - 2 x + 1 The source illustrates p 1 : x.

<details><summary>Brief (verbatim)</summary>

- P 1 : x 2 - 2 x + 1

</details>

<details><summary>Full source</summary>

P 1 : x 2 - 2 x + 1

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p68 -->

## 2.5.3 · P 2 : 11

> [!summary] Takeaway
> P 2 : 11 x 2 + 7

**Key:** P 2 : 11 x 2 + 7 The source illustrates p 2 : 11.

<details><summary>Brief (verbatim)</summary>

- P 2 : 11 x 2 + 7

</details>

<details><summary>Full source</summary>

P 2 :    11 x 2 + 7

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p69 -->

## 2.5.3 · P 3 : 13

> [!summary] Takeaway
> P 3 : 13 x + 5

**Key:** P 3 : 13 x + 5 The source illustrates p 3 : 13.

<details><summary>Brief (verbatim)</summary>

- P 3 : 13 x + 5

</details>

<details><summary>Full source</summary>

P 3 :    13 x + 5

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p70 -->

## 2.5.3 · Now define Q

> [!summary] Takeaway
> Now define Q 1 to be the product of P 1 and P 2 and Q 2 to be the product of P 1 and P 3 , and use greatest-common-divisor (exercise 2.94 ) to compute the GCD of Q 1 and Q 2 .

**Key:** Now define Q 1 to be the product of P 1 and P 2 and Q 2 to be the product of P 1 and P 3 , and use greatest-common-divisor (exercise 2.94 ) to compute the GCD of Q 1 and Q 2 . Note that the answer is not the same as P 1 .

<details><summary>Brief (verbatim)</summary>

- Now define Q 1 to be the product of P 1 and P 2 and Q 2 to be the product of P 1 and P 3 , and use greatest-common-divisor (exercise 2.94 ) to compute the GCD of Q 1 and Q 2 .
- Note that the answer is not the same as P 1 .

</details>

<details><summary>Full source</summary>

Now define Q 1 to be the product of P 1 [[and]] P 2 [[and]] Q 2 to
be the product of P 1 [[and]] P 3 , [[and]] [[use]] [[greatest-common-divisor]] (exercise 2.94 ) to
[[compute]] the [[GCD]] of Q 1 [[and]] Q 2 .
[[Note]] that the answer is not the same as P 1 .
This example introduces noninteger
operations into the [[computation]], causing difficulties with the [[GCD]]
[[algorithm]]. 61 To understand what is happening,
[[try]] tracing [[gcd-terms]] while [[computing]] the [[GCD]] or
[[try]] performing the [[division]] by hand.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p71 -->

## 2.5.3 · We can solve

> [!summary] Takeaway
> We can solve the problem exhibited in exercise 2.95 if we use the following modification of the GCD algorithm (which really works only in the case of polynomials with integer coefficients).

**Key:** We can solve the problem exhibited in exercise 2.95 if we use the following modification of the GCD algorithm (which really works only in the case of polynomials with integer coefficients). Before performing any polynomial division in the GCD computation, we multiply the dividend by an integer constant factor, chosen to guarantee that no fractions will arise during the division process.

<details><summary>Brief (verbatim)</summary>

- We can solve the problem exhibited in exercise 2.95 if we use the following modification of the GCD algorithm (which really works only in the case of polynomials with integer coefficients).
- Before performing any polynomial division in the GCD computation, we multiply the dividend by an integer constant factor, chosen to guarantee that no fractions will arise during the division process.

</details>

<details><summary>Full source</summary>

We can solve the problem exhibited in exercise 2.95 if
we [[use]] the following modification of the [[GCD]] [[algorithm]] (which really
works only in the case of [[polynomials]] with integer coefficients).
[[Before]] performing [[any]] [[polynomial]] [[division]] in the [[GCD]] [[computation]], we
multiply the dividend by an integer [[constant]] factor, chosen to
guarantee that no fractions will arise during the [[division]] process.
[[Our]] answer will thus differ from the actual [[GCD]] by an integer [[constant]]
factor, [[but]] this [[does]] not matter in the case of reducing rational
functions to lowest [[terms]]; the [[GCD]] will be used to divide [[both]] the
numerator [[and]] denominator, so the integer [[constant]] factor will cancel
out.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p72 -->

## 2.5.3 · More precisely, if

> [!summary] Takeaway
> More precisely, if P and Q are polynomials, let O 1 be the order of P (i.e., the order of the largest term of P ) and let O 2 be the order of Q .

**Key:** More precisely, if P and Q are polynomials, let O 1 be the order of P (i.e., the order of the largest term of P ) and let O 2 be the order of Q . Let c be the leading coefficient of Q .

<details><summary>Brief (verbatim)</summary>

- More precisely, if P and Q are polynomials, let O 1 be the order of P (i.e., the order of the largest term of P ) and let O 2 be the order of Q .
- Let c be the leading coefficient of Q .

</details>

<details><summary>Full source</summary>

More precisely, if P [[and]] Q [[are]] [[polynomials]], [[let]] O 1 be the
order of P (i.e., the order of the largest term of P ) [[and]] [[let]] O 2 be the order of Q .  [[Let]] c be the leading coefficient of Q .  Then it can be shown that, if we multiply P by the integerizing factor c 1+ O 1 - O 2 , the resulting [[polynomial]] can
be divided by Q by [[using]] the [[div-terms]] [[algorithm]] without
introducing [[any]] fractions.  The operation of [[multiplying]] the dividend
by this [[constant]] [[and]] then dividing is [[sometimes]] called the pseudodivision of P by Q .  The remainder of the [[division]] is
called the pseudoremainder .

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p73 -->

## 2.5.3 · Exercise 2.96

> [!summary] Takeaway
> Exercise 2.96. a.

**Key:** Exercise 2.96. a. Implement the procedure pseudoremainder-terms , which is just like remainder-terms except that it multiplies the dividend by the integerizing factor described above before calling div-terms .

<details><summary>Brief (verbatim)</summary>

- Exercise 2.96. a.
- Implement the procedure pseudoremainder-terms , which is just like remainder-terms except that it multiplies the dividend by the integerizing factor described above before calling div-terms .

</details>

<details><summary>Full source</summary>

Exercise 2.96. a.    [[Implement]] the procedure pseudoremainder-[[terms]] , which is [[just]] [[like]] [[remainder-terms]] except that it multiplies the dividend by
the integerizing factor described above [[before]] [[calling]] [[div-terms]] .
[[Modify]] [[gcd-terms]] to [[use]] pseudoremainder-[[terms]] , [[and]] verify
that [[greatest-common-divisor]] now produces an answer with integer
coefficients on the example in exercise 2.95 .

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p74 -->

## 2.5.3 · The GCD now

> [!summary] Takeaway
> The GCD now has integer coefficients, but they are larger than those of P 1 .

**Key:** The GCD now has integer coefficients, but they are larger than those of P 1 . Modify gcd-terms so that it removes common factors from the coefficients of the answer by dividing all the coefficients by their (integer) greatest common divisor.

<details><summary>Brief (verbatim)</summary>

- The GCD now has integer coefficients, but they are larger than those of P 1 .
- Modify gcd-terms so that it removes common factors from the coefficients of the answer by dividing all the coefficients by their (integer) greatest common divisor.

</details>

<details><summary>Full source</summary>

b.    The [[GCD]] now has integer coefficients, [[but]] [[they]] [[are]] larger than those
of P 1 .  [[Modify]] [[gcd-terms]] so that it removes common factors from
the coefficients of the answer by dividing all the coefficients by [[their]]
(integer) greatest common divisor.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p75 -->

## 2.5.3 · Thus, here is

> [!summary] Takeaway
> Thus, here is how to reduce a rational function to lowest terms:

**Key:** Thus, here is how to reduce a rational function to lowest terms: The source illustrates thus, here is.

<details><summary>Brief (verbatim)</summary>

- Thus, here is how to reduce a rational function to lowest terms:

</details>

<details><summary>Full source</summary>

Thus, [[here]] is [[how]] to reduce a rational function to lowest [[terms]]:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p76 -->

## 2.5.3 · Compute the GCD

> [!summary] Takeaway
> Compute the GCD of the numerator and denominator, using the version of gcd-terms from exercise 2.96 .

**Key:** Compute the GCD of the numerator and denominator, using the version of gcd-terms from exercise 2.96 . The source illustrates compute the gcd.

<details><summary>Brief (verbatim)</summary>

- Compute the GCD of the numerator and denominator, using the version of gcd-terms from exercise 2.96 .

</details>

<details><summary>Full source</summary>

[[Compute]] the [[GCD]] of the numerator [[and]] denominator, [[using]]
the version of [[gcd-terms]] from exercise 2.96 .

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p77 -->

## 2.5.3 · When you obtain

> [!summary] Takeaway
> When you obtain the GCD, multiply both numerator and denominator by the same integerizing factor before dividing through by the GCD, so that division by the GCD will not introduce any noninteger coefficients.

**Key:** When you obtain the GCD, multiply both numerator and denominator by the same integerizing factor before dividing through by the GCD, so that division by the GCD will not introduce any noninteger coefficients. As the factor you can use the leading coefficient of the GCD raised to the power 1 + O 1 - O 2 , where O 2 is the order of the GCD and O 1 is the maximum of the orders of the numerator and denominator.

<details><summary>Brief (verbatim)</summary>

- When you obtain the GCD, multiply both numerator and denominator by the same integerizing factor before dividing through by the GCD, so that division by the GCD will not introduce any noninteger coefficients.
- As the factor you can use the leading coefficient of the GCD raised to the power 1 + O 1 - O 2 , where O 2 is the order of the GCD and O 1 is the maximum of the orders of the numerator and denominator.

</details>

<details><summary>Full source</summary>

When [[you]] obtain the [[GCD]], multiply [[both]] numerator [[and]]
denominator by the same integerizing factor [[before]] dividing through by
the [[GCD]], so that [[division]] by the [[GCD]] will not introduce [[any]] noninteger
coefficients.  As the factor [[you]] can [[use]] the leading coefficient of
the [[GCD]] raised to the power 1 + O 1 - O 2 , where O 2 is the order
of the [[GCD]] [[and]] O 1 is the maximum of the orders of the numerator
[[and]] denominator.  This will ensure that dividing the numerator [[and]]
denominator by the [[GCD]] will not introduce [[any]] fractions.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p78 -->

## 2.5.3 · The result of

> [!summary] Takeaway
> The result of this operation will be a numerator and denominator with integer coefficients.

**Key:** The result of this operation will be a numerator and denominator with integer coefficients. The coefficients will normally be very large because of all of the integerizing factors, so the last step is to remove the redundant factors by computing the (integer) greatest common divisor of all the coefficients of the numerator and the denominator and dividing through by this factor.

<details><summary>Brief (verbatim)</summary>

- The result of this operation will be a numerator and denominator with integer coefficients.
- The coefficients will normally be very large because of all of the integerizing factors, so the last step is to remove the redundant factors by computing the (integer) greatest common divisor of all the coefficients of the numerator and the denominator and dividing through by this factor.

</details>

<details><summary>Full source</summary>

The result of this operation will be a numerator [[and]] denominator
with integer coefficients.  The coefficients will normally be very
large because of all of the integerizing factors, so the last step is
to remove the redundant factors by [[computing]] the (integer) greatest
common divisor of all the coefficients of the numerator [[and]] the
denominator [[and]] dividing through by this factor.

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p79 -->

## 2.5.3 · Exercise 2.97

> [!summary] Takeaway
> Exercise 2.97. a.

**Key:** Exercise 2.97. a. Implement this algorithm as a procedure reduce-terms that takes two term lists n and d as arguments and returns a list nn , dd , which are n and d reduced to lowest terms via the algorithm given above.

<details><summary>Brief (verbatim)</summary>

- Exercise 2.97. a.
- Implement this algorithm as a procedure reduce-terms that takes two term lists n and d as arguments and returns a list nn , dd , which are n and d reduced to lowest terms via the algorithm given above.

</details>

<details><summary>Full source</summary>

Exercise 2.97. a. [[Implement]] this [[algorithm]] as a procedure [[reduce-terms]] that takes [[two]]
term lists n [[and]] d as arguments [[and]] returns a [[list]] nn , dd , which [[are]] n [[and]] d reduced to lowest [[terms]]
via the [[algorithm]] [[given]] above.
Also [[write]] a procedure reduce-poly , analogous to [[add-poly]] ,
that checks to [[see]] if the [[two]] polys have
the same variable.  If so, reduce-poly strips off the variable [[and]]
passes the problem to [[reduce-terms]] , then reattaches the variable
to the [[two]] term lists supplied by [[reduce-terms]] .

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p80 -->

## 2.5.3 · Define a procedure

> [!summary] Takeaway
> Define a procedure analogous to reduce-terms that does what the original make-rat did for integers:

**Key:** Define a procedure analogous to reduce-terms that does what the original make-rat did for integers: The source illustrates define a procedure.

<details><summary>Brief (verbatim)</summary>

- Define a procedure analogous to reduce-terms that does what the original make-rat did for integers:

</details>

<details><summary>Full source</summary>

b. Define a procedure analogous to [[reduce-terms]] that [[does]] what the original [[make-rat]] did for integers:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p81 -->

## 2.5.3 · define (reduce-integers n

> [!summary] Takeaway
> (define (reduce-integers n d) (let ((g (gcd n d))) (list (/ n g) (/ d g))))

**Key:** (define (reduce-integers n d) (let ((g (gcd n d))) (list (/ n g) (/ d g)))) The source illustrates define (reduce-integers n.

<details><summary>Brief (verbatim)</summary>

- (define (reduce-integers n d) (let ((g (gcd n d))) (list (/ n g) (/ d g))))

</details>

<details><summary>Full source</summary>

(define (reduce-integers n d)

  ([[let]] ((g ([[gcd]] n d)))

    ([[list]] (/ n g) (/ d g))))

</details>

```scheme
(define (reduce-integers n d)

  (let ((g (gcd n d)))

    (list (/ n g) (/ d g))))
```

<!-- uri: book://sicp/ch2/sec2.5.3/p82 -->

## 2.5.3 · and define reduce

> [!summary] Takeaway
> and define reduce as a generic operation that calls apply-generic to dispatch to either reduce-poly (for polynomial arguments) or reduce-integers (for scheme-number arguments).

**Key:** and define reduce as a generic operation that calls apply-generic to dispatch to either reduce-poly (for polynomial arguments) or reduce-integers (for scheme-number arguments). You can now easily make the rational-arithmetic package reduce fractions to lowest terms by having make-rat call reduce before combining the given numerator and denominator to form a rational number.

<details><summary>Brief (verbatim)</summary>

- and define reduce as a generic operation that calls apply-generic to dispatch to either reduce-poly (for polynomial arguments) or reduce-integers (for scheme-number arguments).
- You can now easily make the rational-arithmetic package reduce fractions to lowest terms by having make-rat call reduce before combining the given numerator and denominator to form a rational number.

</details>

<details><summary>Full source</summary>

[[and]] define reduce as a generic operation that [[calls]] [[apply-generic]] to
dispatch to [[either]] reduce-poly (for [[polynomial]] arguments)
or reduce-integers (for [[scheme-number]] arguments).
[[You]] can now easily [[make]] the
rational-arithmetic package reduce fractions to lowest [[terms]] by
[[having]] [[make-rat]] [[call]] reduce [[before]] [[combining]] the [[given]]
numerator [[and]] denominator to form a rational number.
The system now
handles rational expressions in [[either]] integers or [[polynomials]].
To [[test]] [[your]] program, [[try]] the example at the beginning of this
extended exercise:

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p83 -->

## 2.5.3 · define p1 (make-polynomial

> [!summary] Takeaway
> (define p1 (make-polynomial 'x '((1 1)(0 1)))) (define p2 (make-polynomial 'x '((3 1)(0 -1)))) (define p3 (make-polynomial 'x '((1 1)))) (define p4 (make-polynomial 'x '((2 1)(0 -1)))) (define rf1 (make-rational p1 p2)) (define rf2 (make-rational p3 p4)) (add rf1 rf2)

**Key:** (define p1 (make-polynomial 'x '((1 1)(0 1)))) (define p2 (make-polynomial 'x '((3 1)(0 -1)))) (define p3 (make-polynomial 'x '((1 1)))) (define p4 (make-polynomial 'x '((2 1)(0 -1)))) (define rf1 (make-rational p1 p2)) (define rf2 (make-rational p3 p4)) (add rf1 rf2) The source illustrates define p1 (make-polynomial.

<details><summary>Brief (verbatim)</summary>

- (define p1 (make-polynomial 'x '((1 1)(0 1)))) (define p2 (make-polynomial 'x '((3 1)(0 -1)))) (define p3 (make-polynomial 'x '((1 1)))) (define p4 (make-polynomial 'x '((2 1)(0 -1)))) (define rf1 (make-rational p1 p2)) (define rf2 (make-rational p3 p4)) (add rf1 rf2)

</details>

<details><summary>Full source</summary>

(define p1 ([[make-polynomial]] 'x '((1 1)(0 1))))

(define p2 ([[make-polynomial]] 'x '((3 1)(0 -1))))

(define p3 ([[make-polynomial]] 'x '((1 1))))

(define p4 ([[make-polynomial]] 'x '((2 1)(0 -1))))


(define rf1 ([[make-rational]] p1 p2))

(define rf2 ([[make-rational]] p3 p4))


([[add]] rf1 rf2)

</details>

```scheme
(define p1 (make-polynomial 'x '((1 1)(0 1))))

(define p2 (make-polynomial 'x '((3 1)(0 -1))))

(define p3 (make-polynomial 'x '((1 1))))

(define p4 (make-polynomial 'x '((2 1)(0 -1))))


(define rf1 (make-rational p1 p2))

(define rf2 (make-rational p3 p4))


(add rf1 rf2)
```

<!-- uri: book://sicp/ch2/sec2.5.3/p84 -->

## 2.5.3 · See if you

> [!summary] Takeaway
> See if you get the correct answer, correctly reduced to lowest terms.

**Key:** See if you get the correct answer, correctly reduced to lowest terms. The source illustrates see if you.

<details><summary>Brief (verbatim)</summary>

- See if you get the correct answer, correctly reduced to lowest terms.

</details>

<details><summary>Full source</summary>

[[See]] if [[you]] [[get]] the correct answer, correctly reduced to lowest [[terms]].

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p85 -->

## 2.5.3 · The GCD computation

> [!summary] Takeaway
> The GCD computation is at the heart of any system that does operations on rational functions.

**Key:** The GCD computation is at the heart of any system that does operations on rational functions. The algorithm used above, although mathematically straightforward, is extremely slow.

<details><summary>Brief (verbatim)</summary>

- The GCD computation is at the heart of any system that does operations on rational functions.
- The algorithm used above, although mathematically straightforward, is extremely slow.

</details>

<details><summary>Full source</summary>

The [[GCD]] [[computation]] is at the heart of [[any]] system that [[does]] operations
on rational functions.  The [[algorithm]] used above, [[although]]
mathematically straightforward, is extremely slow.  The slowness is
due partly to the large number of [[division]] operations [[and]] partly to
the enormous size of the intermediate coefficients generated by the
pseudodivisions.  [[One]] of the active areas in the development of
[[algebraic-manipulation]] systems is the [[design]] of [[better]] [[algorithms]] for
[[computing]] [[polynomial]] [[GCDs]]. 62

</details>

<!-- uri: book://sicp/ch2/sec2.5.3/p86 -->

## 2.5.3 · 49 We also

> [!summary] Takeaway
> 49 We also have to supply an almost identical procedure to handle the types (scheme-number complex) .

**Key:** 49 We also have to supply an almost identical procedure to handle the types (scheme-number complex) . 50 See exercise 2.82 for generalizations.

<details><summary>Brief (verbatim)</summary>

- 49 We also have to supply an almost identical procedure to handle the types (scheme-number complex) .
- 50 See exercise 2.82 for generalizations.

</details>

<details><summary>Full source</summary>

49 We also have to supply an [[almost]] identical
procedure to handle the types ([[scheme-number]] complex) . 50 [[See]]
exercise 2.82 for generalizations. 51 If we [[are]]
clever, we can [[usually]] [[get]] by with fewer than n 2 coercion
[[procedures]].  For instance, if we know [[how]] to convert from [[type]] 1 to
[[type]] 2 [[and]] from [[type]] 2 to [[type]] 3, then we can [[use]] this knowledge to
convert from [[type]] 1 to [[type]] 3.  This can greatly decrease the number
of coercion [[procedures]] we need to supply explicitly when we [[add]] a new
[[type]] to the system.  If we [[are]] willing to [[build]] the required [[amount]] of
sophistication into [[our]] system, we can have it search the “graph” of
relations [[among]] types [[and]] automatically generate those coercion
[[procedures]] that can be inferred from the ones that [[are]] supplied
explicitly. 52 This statement, which also appears in the first edition of this [[book]],
is [[just]] as true now as it was when we wrote it twelve years ago.
Developing a useful, general framework for expressing the relations
[[among]] different types of entities (what philosophers [[call]]
“ontology”) seems intractably difficult.  The main difference
between the confusion that existed ten years ago [[and]] the confusion
that exists now is that now a variety of inadequate ontological
theories have been embodied in a plethora of [[correspondingly]]
inadequate programming languages.  For example, much of the complexity
of object-oriented programming languages – [[and]] the subtle [[and]]
confusing differences [[among]] [[contemporary]] object-oriented
languages – centers on the treatment of generic operations on
interrelated types.  [[Our]] own discussion of [[computational]] [[objects]] in
chapter 3 avoids these issues entirely.  Readers familiar with
object-oriented programming will notice that we have much to say in
chapter 3 about local state, [[but]] we do not [[even]] mention “classes” or
“inheritance.”  In fact, we suspect that these problems cannot be
adequately addressed in [[terms]] of [[computer]]-language [[design]] alone,
without also drawing on work in knowledge representation [[and]] automated
reasoning. 53 A real number can be projected to an integer
[[using]] the round primitive, which returns the closest integer
to [[its]] [[argument]]. 54 On the other hand, we will allow
[[polynomials]] whose coefficients [[are]] themselves [[polynomials]] in other
variables.  This will [[give]] us essentially the same representational
power as a full multivariate system, [[although]] it [[does]] lead to coercion
problems, as discussed below. 55 For univariate [[polynomials]], giving
the value of a [[polynomial]] at a [[given]] set of points can be a
particularly good representation.  This makes [[polynomial]] arithmetic
extremely simple.  To obtain, for example, the sum of [[two]] [[polynomials]]
represented in this way, we need only [[add]] the values of the
[[polynomials]] at corresponding points.  To transform back to a more
familiar representation, we can [[use]] the Lagrange interpolation
formula, which shows [[how]] to recover the coefficients of a [[polynomial]]
of degree n [[given]] the values of the [[polynomial]] at n + 1 points. 56 This operation is very much [[like]] the [[ordered]] [[union-set]] operation we developed in exercise 2.62 .
In fact, if we [[think]] of the [[terms]] of the [[polynomial]] as a set [[ordered]]
[[according]] to the power of the indeterminate, then the program that
produces the term [[list]] for a sum is [[almost]] identical to [[union-set]] . 57 To [[make]]
this work completely smoothly, we should also [[add]] to [[our]] generic
arithmetic system the ability to coerce a “number” to a [[polynomial]]
by regarding it as a [[polynomial]] of degree zero whose coefficient is
the number.  This is necessary if we [[are]] going to perform operations
such as [ x 2 + ( y + 1) x + 5] + [ x 2 + 2 x + 1] which requires adding the coefficient y + 1 to the coefficient 2. 58 In these [[polynomial]] examples,
we assume that we have implemented the generic arithmetic system [[using]]
the [[type]] mechanism suggested in exercise 2.78 .
Thus, coefficients that [[are]] ordinary [[numbers]] will be represented as
the [[numbers]] themselves [[rather]] than as [[pairs]] whose car is the
symbol [[scheme-number]] . 59 [[Although]]
we [[are]] assuming that term
lists [[are]] [[ordered]], we have implemented [[adjoin-term]] to simply [[cons]] the new term onto the existing term [[list]].  We can [[get]] away
with this so long as we guarantee that the [[procedures]] (such as [[add-terms]] ) that [[use]] [[adjoin-term]] always [[call]] it with a [[higher-order]]
term than appears in the [[list]].  If we did not want to [[make]] such a
guarantee, we could have implemented [[adjoin-term]] to be similar
to the [[adjoin-set]] constructor for the [[ordered-list]]
representation of sets (exercise 2.61 ). 60 The fact
that [[Euclid]]'s [[Algorithm]] works for [[polynomials]] is formalized in algebra
by saying that [[polynomials]] form a kind of [[algebraic]] domain called a Euclidean ring .  A Euclidean ring is a domain that admits
[[addition]], subtraction, [[and]] commutative multiplication, together with a
way of assigning to each element x of the ring a positive integer
“measure” m ( x ) with the properties that m ( x y ) > m ( x ) for
[[any]] nonzero x [[and]] y [[and]] that, [[given]] [[any]] x [[and]] y , there exists
a q such that y = q x + r [[and]] [[either]] r = 0 or m ( r )< m ( x ).  From an
[[abstract]] point of view, this is what is needed to prove that [[Euclid]]'s
[[Algorithm]] works.  For the domain of integers, the measure m of an
integer is the absolute value of the integer itself.  For the domain
of [[polynomials]], the measure of a [[polynomial]] is [[its]] degree. 61 In an implementation [[like]] [[MIT]] [[Scheme]], this produces a [[polynomial]]
that is [[indeed]] a divisor of Q 1 [[and]] Q 2 , [[but]] with rational coefficients.
In many other [[Scheme]] systems, in which [[division]] of integers can [[produce]]
limited-precision decimal [[numbers]], we may fail to [[get]] a valid divisor. 62 [[One]] extremely efficient [[and]]
elegant method for [[computing]] [[polynomial]] [[GCDs]] was discovered by [[Richard]]
Zippel (1979).  The method is a probabilistic [[algorithm]], as is the
fast [[test]] for primality that we discussed in chapter 1.  Zippel's [[book]]
(1993) describes this method, together with other ways to [[compute]]
[[polynomial]] [[GCDs]].

</details>
